import { singularize } from 'inflection';

export const getRhymeWords = async (word) => {
  const singular = singularize(normalizeWord(word));

  const proxyUrl = `/api/rhyme?word=${encodeURIComponent(singular)}`;
  const proxyResponse = await fetch(proxyUrl);

  if (proxyResponse.ok) {
    const entries = await proxyResponse.json();
    if (Array.isArray(entries)) return entries;
  }

  throw new Error('Rhyme proxy is unavailable');
};

const normalizeWord = (word) => word.toLowerCase().replace(/[^a-z]/g, '');

export const getRhymesForBand = async (bandName) => {
  const normalized = bandName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized) return {};

  const words = [...new Set(normalized.split(' ').map(normalizeWord).filter(Boolean))];
  const singularWords = [...new Set(words.map((word) => singularize(word)))];
  const entries = await Promise.allSettled(singularWords.map(async (singular) => {
    const rhymes = await getRhymeWords(singular);
    return [singular, rhymes];
  }));

  const groups = {};
  entries.forEach((entry) => {
    if (entry.status === 'fulfilled') {
      const [word, rhymes] = entry.value;
      groups[word] = rhymes;
    }
  });

  return groups;
};
