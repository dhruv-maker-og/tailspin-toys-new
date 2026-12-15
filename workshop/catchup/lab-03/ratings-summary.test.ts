import { describe, it, expect } from 'vitest';
import { getRatingSummary } from './ratings';

describe('getRatingSummary', () => {
    it('returns "Not yet rated" when rating is null', () => {
        expect(getRatingSummary(null)).toBe('Not yet rated');
    });

    it('returns "Top Rated" for ratings 4.5 and above', () => {
        expect(getRatingSummary(4.5)).toBe('Top Rated');
        expect(getRatingSummary(5)).toBe('Top Rated');
        expect(getRatingSummary(6.2)).toBe('Top Rated');
    });

    it('returns "Recommended" for ratings from 3.5 up to 4.49', () => {
        expect(getRatingSummary(3.5)).toBe('Recommended');
        expect(getRatingSummary(4.49)).toBe('Recommended');
    });

    it('returns "Mixed" for ratings below 3.5', () => {
        expect(getRatingSummary(3.49)).toBe('Mixed');
        expect(getRatingSummary(0)).toBe('Mixed');
        expect(getRatingSummary(-1)).toBe('Mixed');
    });
});
