import { describe, expect, it } from 'vitest';
import { gpa } from './gpa';
describe('gpa', () => {
  it('weights by credits', () => expect(gpa([{ credits: 4, grade: 95 }, { credits: 2, grade: 65 }])).toBeCloseTo((5 * 4 + 3 * 2) / 6));
  it('is 0 without data', () => expect(gpa([])).toBe(0));
});
