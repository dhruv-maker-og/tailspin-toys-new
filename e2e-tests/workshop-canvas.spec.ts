import { test, expect } from '@playwright/test';
import { renderWorkshopHtml } from '../.github/extensions/workshop-guide/renderer.mjs';
import { WORKSHOP_META, WORKSHOP_TABS } from '../.github/extensions/workshop-guide/labs-data.mjs';

test.describe('Workshop guide canvas', () => {
  test('guides one step at a time and shows validation failures', async ({ page }) => {
    const state: {
      activeTab: string;
      completedSteps: Record<string, boolean>;
      validations: Record<string, unknown>;
    } = { activeTab: 'onboarding', completedSteps: {}, validations: {} };

    await page.route('http://workshop.test/**', async (route) => {
      const request = route.request();
      const pathname = new URL(request.url()).pathname;
      if (pathname === '/') {
        await route.fulfill({ contentType: 'text/html', body: renderWorkshopHtml() });
      } else if (pathname === '/api/bootstrap') {
        await route.fulfill({
          json: { workshop: { meta: WORKSHOP_META, tabs: WORKSHOP_TABS }, state, workingDirectory: '/demo/worktree' },
        });
      } else if (pathname === '/api/step') {
        const input = request.postDataJSON() as { stepId: string; completed: boolean };
        state.completedSteps[input.stepId] = input.completed;
        await route.fulfill({ json: state });
      } else if (pathname === '/api/tab') {
        const input = request.postDataJSON() as { tab: string };
        state.activeTab = input.tab;
        await route.fulfill({ json: state });
      } else if (pathname !== '/events') {
        await route.fulfill({ status: 500, json: { error: 'Validation unavailable' } });
      }
    });

    await page.goto('http://workshop.test/');
    await expect(page.getByText('Canvas workspace: /demo/worktree', { exact: false })).toBeVisible();
    await page.getByRole('checkbox', { name: /Step 1 of 4/ }).check();
    await expect(page.getByLabel('Overall workshop progress')).toContainText('1 /');
    await page.getByRole('button', { name: 'Next step' }).click();
    await expect(page.locator('article')).toHaveCount(1);
    await expect(page.getByRole('checkbox', { name: /Step 2 of 4/ })).toBeFocused();

    await page.getByRole('button', { name: '2 · Guard & verify' }).click();
    await expect(page.getByText('Earlier steps in this workspace', { exact: false })).toBeVisible();
    await page.getByRole('button', { name: "Run 'Validate it worked'" }).click();
    await expect(page.getByRole('alert')).toContainText('Validation unavailable');
    await expect(page.getByRole('button', { name: "Run 'Validate it worked'" })).toBeEnabled();
  });
});
