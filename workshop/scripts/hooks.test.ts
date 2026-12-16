import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import {
    buildVerificationContext,
    resolveChecksForFile,
} from '../../.github/hooks/scripts/verify-on-edit.mjs';

const REPO_ROOT = resolve(import.meta.dirname, '..', '..');
const GUARD_SCRIPT = resolve(REPO_ROOT, '.github', 'hooks', 'scripts', 'guard-secrets.mjs');
const VERIFY_SCRIPT = resolve(REPO_ROOT, '.github', 'hooks', 'scripts', 'verify-on-edit.mjs');

interface PreToolUseOutput {
    permissionDecision: 'allow' | 'deny' | 'ask';
    permissionDecisionReason?: string;
}

interface PostToolUseOutput {
    additionalContext?: string;
}

function runGuardHook(payload: Record<string, unknown>): PreToolUseOutput {
    const stdout = execFileSync(process.execPath, [GUARD_SCRIPT], {
        cwd: REPO_ROOT,
        input: JSON.stringify(payload),
        encoding: 'utf8',
    });
    return JSON.parse(stdout.trim()) as PreToolUseOutput;
}

function runVerifyHook(payload: Record<string, unknown>): PostToolUseOutput {
    const stdout = execFileSync(process.execPath, [VERIFY_SCRIPT], {
        cwd: REPO_ROOT,
        input: JSON.stringify(payload),
        encoding: 'utf8',
    });
    return JSON.parse(stdout.trim()) as PostToolUseOutput;
}

describe('.github/hooks/*.json manifests', () => {
    it.each(['guard-secrets.json', 'verify-on-edit.json'])(
        'declares valid version 1 hook config for %s',
        (fileName: string) => {
            const raw = readFileSync(resolve(REPO_ROOT, '.github', 'hooks', fileName), 'utf8');
            const config = JSON.parse(raw) as { version: number; hooks: Record<string, unknown[]> };
            expect(config.version).toBe(1);
            expect(typeof config.hooks).toBe('object');
            expect(Object.keys(config.hooks).length).toBeGreaterThan(0);
        },
    );
});

describe('guard-secrets preToolUse hook', () => {
    it.each([
        ['view', { path: '.env' }],
        ['view', { path: 'C:\\repo\\.env.local' }],
        ['view', { path: 'C:\\Users\\dev\\.ssh\\id_rsa' }],
        ['edit', { path: 'certs/server.pem' }],
        ['grep', { pattern: 'API_KEY', paths: 'secrets.json' }],
        ['powershell', { command: 'Get-Content .env' }],
        ['powershell', { command: "[System.IO.File]::ReadAllText((Join-Path (Get-Location) '.env'))" }],
        ['powershell', { command: 'Get-ChildItem Env:' }],
        ['bash', { command: 'cat ~/.ssh/id_ed25519' }],
        ['bash', { command: 'echo $GITHUB_TOKEN' }],
    ])('denies sensitive access via %s', (toolName: string, toolArgs: Record<string, unknown>) => {
        const result = runGuardHook({ toolName, toolArgs, cwd: REPO_ROOT });
        expect(result.permissionDecision).toBe('deny');
        expect(result.permissionDecisionReason).toBeTruthy();
    });

    it.each([
        ['view', { path: '.env.example' }],
        ['view', { path: 'src/lib/ratings.ts' }],
        ['edit', { path: 'AGENTS.md' }],
        ['powershell', { command: 'Get-Content .env.example' }],
        ['powershell', { command: 'npm run test:unit' }],
    ])('allows safe access via %s', (toolName: string, toolArgs: Record<string, unknown>) => {
        const result = runGuardHook({ toolName, toolArgs, cwd: REPO_ROOT });
        expect(result.permissionDecision).toBe('allow');
    });
});

describe('verify-on-edit postToolUse hook', () => {
    it('returns empty JSON for non-source files', () => {
        const result = runVerifyHook({
            toolName: 'edit',
            toolArgs: { path: 'README.md' },
            cwd: REPO_ROOT,
        });
        expect(result).toEqual({});
    });

    it('resolves lint and matching sibling tests for app source files', () => {
        const checks = resolveChecksForFile('src/lib/ratings.ts', REPO_ROOT);
        expect(checks.runLint).toBe(true);
        expect(checks.testTargets).toContain('src/lib/ratings.test.ts');
    });

    it('formats failures into additionalContext for same-turn self-correction', () => {
        const ctx = buildVerificationContext('src/lib/ratings.ts', [
            { label: 'ESLint (src/lib/ratings.ts)', ok: false, output: 'no-unused-vars' },
        ]);
        expect(ctx).toContain('Self-verification hook (postToolUse)');
        expect(ctx).toContain('FAIL');
        expect(ctx).toContain('no-unused-vars');
    });

    it.each([0, 1])('records actual check outcomes when Vitest exits %i', (exitCode: number) => {
        const cwd = mkdtempSync(resolve(tmpdir(), 'workshop-hook-'));
        try {
            for (const [path, content] of [
                ['src/lib/ratings.ts', ''],
                ['src/lib/ratings-summary.test.ts', ''],
                ['node_modules/eslint/bin/eslint.js', 'process.exit(0);'],
                ['node_modules/vitest/vitest.mjs', `process.exit(${exitCode});`],
            ]) {
                const target = resolve(cwd, path);
                mkdirSync(dirname(target), { recursive: true });
                writeFileSync(target, content);
            }
            const result = runVerifyHook({
                toolName: 'edit',
                toolArgs: { path: 'src/lib/ratings.ts' },
                sessionId: 'test-session',
                cwd,
            });
            expect(result.additionalContext).toContain('ESLint (src/lib/ratings.ts): PASS');
            expect(result.additionalContext).toContain(`Vitest (src/lib/ratings-summary.test.ts): ${exitCode === 0 ? 'PASS' : 'FAIL'}`);
            const log = JSON.parse(readFileSync(resolve(cwd, '.workshop/verify-on-edit.jsonl'), 'utf8')) as {
                sessionId: string;
                checks: { status: string }[];
            };
            expect(log.sessionId).toBe('test-session');
            expect(log.checks.map((check) => check.status)).toEqual(['PASS', exitCode === 0 ? 'PASS' : 'FAIL']);
        } finally {
            rmSync(cwd, { recursive: true, force: true });
        }
    });

    it('reports missing dependencies as failures instead of passes', () => {
        const cwd = mkdtempSync(resolve(tmpdir(), 'workshop-hook-'));
        try {
            const result = runVerifyHook({ toolName: 'edit', toolArgs: { path: 'src/lib/ratings.ts' }, cwd });
            expect(result.additionalContext).toContain('Missing node_modules/eslint/bin/eslint.js');
            expect(result.additionalContext).toContain('FAIL');
        } finally {
            rmSync(cwd, { recursive: true, force: true });
        }
    });
});
