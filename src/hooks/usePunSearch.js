import { generateCompoundPuns, generateHomophonicPuns, normalizeBandName } from '../puns/generatePuns.js';
import { getRhymesForBand } from '../puns/rhymeService.js';

export default async function usePunSearch(bandName) {
  const normalized = normalizeBandName(bandName);

  if (!normalized) {
    return {
      homophonicPuns: [],
      compoundPuns: [],
      rhymeError: 'Enter a band name to get started.',
    };
  }

  const compoundPuns = generateCompoundPuns(normalized);

  try {
    const rhymeGroups = await getRhymesForBand(normalized);

    return {
      homophonicPuns: generateHomophonicPuns(normalized, rhymeGroups),
      compoundPuns,
      rhymeError: Object.keys(rhymeGroups).length === 0
        ? 'Rhyme results are unavailable right now. Your compound puns are still ready.'
        : '',
    };
  } catch {
    return {
      homophonicPuns: [],
      compoundPuns,
      rhymeError: 'Could not reach the rhyme service. Your compound puns are still ready.',
    };
  }
}
