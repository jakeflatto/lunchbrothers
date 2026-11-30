import { describe, expect, it, vi } from 'vitest';
import { generateCompoundPuns, generateHomophonicPuns, normalizeBandName } from './generatePuns.js';
import { getRhymesForBand } from './rhymeService.js';
import foods from './foods.json';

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

  it('replaces a rhyming word in the middle of a band name', () => {
    const puns = generateHomophonicPuns('The Dear Hunter', { dear: ['beer'] });
    expect(puns).toContain('The Beer Hunter');
  });

  it('extends a final band-name word with a matching food suffix', () => {
    const puns = generateHomophonicPuns('The Story So Far', {});
    expect(puns).toContain('The Story So Farro');
  });

  it('extends a band-name word with a matching food ending', () => {
    const puns = generateHomophonicPuns('Hard Life', {});
    expect(puns).toContain('Chard Life');
  });

  it('returns no compound match for a one-word band', () => {
    expect(generateCompoundPuns('Radiohead')).toEqual([]);
  });

  it('keeps the food database deduplicated and categorized', () => {
    const terms = foods.map(({ term }) => term);
    expect(new Set(terms).size).toBe(terms.length);
    expect(terms.length).toBeGreaterThan(1700);
    expect(foods.every(({ category }) => Boolean(category))).toBe(true);
  });

  it('requests rhyme groups for every word in a band name', async () => {
    const fetchMock = vi.fn(async (url) => ({
      ok: true,
      json: async () => url.includes('dear')
        ? [{ word: 'beer' }]
        : [{ word: 'cheer' }],
    }));
    vi.stubGlobal('fetch', fetchMock);

    const rhymeGroups = await getRhymesForBand('The Dear Hunter');

    expect(rhymeGroups).toHaveProperty('the');
    expect(rhymeGroups).toHaveProperty('dear');
    expect(rhymeGroups.dear).toContain('beer');
    expect(rhymeGroups).toHaveProperty('hunter');
    vi.unstubAllGlobals();
  });
});
