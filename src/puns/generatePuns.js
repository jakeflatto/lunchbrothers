import { pluralize, singularize } from 'inflection';
import foods from './foods.json';

const foodTerms = new Set(foods.map(({ term }) => term));

export const normalizeBandName = (value) => value
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

export const titleCase = (value) => value
  .split(/\s+/)
  .filter(Boolean)
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
  .join(' ');

const unique = (items) => [...new Set(items)].filter(Boolean);

export const generateCompoundPuns = (bandName) => {
  const normalized = normalizeBandName(bandName);
  if (!normalized) return [];

  const bandWords = normalized.split(' ');
  const compoundPuns = [];

  for (const term of foodTerms) {
    const foodWords = term.split(' ');
    if (foodWords.length < 2) continue;

    if (foodWords[0] === bandWords.at(-1)) {
      compoundPuns.push(titleCase(`${bandWords.join(' ')} ${foodWords.slice(1).join(' ')}`));
    }

    if (foodWords.at(-1) === bandWords[0]) {
      compoundPuns.push(titleCase(`${foodWords.join(' ')} ${bandWords.slice(1).join(' ')}`));
    }
  }

  return unique(compoundPuns);
};

export const generateHomophonicPuns = (bandName, rhymeGroups) => {
  const normalized = normalizeBandName(bandName);
  if (!normalized) return [];

  const originalWords = normalized.split(' ');
  const homophonicPuns = [];

  originalWords.forEach((originalWord, index) => {
    const singular = singularize(originalWord);
    const isPlural = singular !== originalWord;
    const rhymes = rhymeGroups[singular] || [];

    if (singular.length >= 3) {
      for (const foodTerm of foodTerms) {
        const matchesStartsWith = foodTerm.startsWith(singular);
        const matchesEndsWith = foodTerm.endsWith(singular);

        if (
          !foodTerm.includes(' ') &&
          foodTerm !== singular &&
          (matchesStartsWith || matchesEndsWith)
        ) {
          const words = [...originalWords];
          words[index] = isPlural ? pluralize(foodTerm) : foodTerm;
          homophonicPuns.push(titleCase(words.join(' ')));
        }
      }
    }

    for (const rhyme of rhymes) {
      if (!foodTerms.has(rhyme.toLowerCase())) continue;

      const words = [...originalWords];
      const rhymeWord = isPlural ? pluralize(rhyme) : rhyme;
      words[index] = rhymeWord;
      homophonicPuns.push(titleCase(words.join(' ')));
    }
  });

  return unique(homophonicPuns);
};

export const generatePuns = (bandName, rhymeGroups = {}) => ({
  homophonic: generateHomophonicPuns(bandName, rhymeGroups),
  compound: generateCompoundPuns(bandName),
});
