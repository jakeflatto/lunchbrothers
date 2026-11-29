import { describe, expect, it } from 'vitest';
import { generateCompoundPuns, generateHomophonicPuns, normalizeBandName } from './generatePuns.js';

describe('pun generator', () => {
  it('normalizes band names', () => {
    expect(normalizeBandName('  The  Arcade   FIRE! ')).toBe('the arcade fire');
  });

  it('generates compound puns for a matching final word', () => {
    expect(generateCompoundPuns('Arcade Fire')).toContain('Arcade Fire Roasted Salsa');
  });

  it('generates compound puns for a matching first word', () => {
    expect(generateCompoundPuns('Cheese Brothers')).toContain('Mac And Cheese Brothers');
  });

  it('deduplicates homophonic results and preserves title case', () => {
    const puns = generateHomophonicPuns('Punch Brothers', { punch: ['lunch', 'lunch'] });
    expect(puns).toContain('Lunch Brothers');
    expect(puns).toHaveLength(1);
  });

  it('returns no compound match for a one-word band', () => {
    expect(generateCompoundPuns('Radiohead')).toEqual([]);
  });
});
