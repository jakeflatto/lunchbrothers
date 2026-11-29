const DATAMUSE_URL = 'https://api.datamuse.com/words';

import { singularize } from 'inflection';

export const getRhymeWords = async (word) => {
  const singular = singularize(normalizeWord(word));
  const url = `${DATAMUSE_URL}?max=1000&rel_rhy=${encodeURIComponent(singular)}`;
  const response = await fetch(url);

  if (!response.ok) throw new Error(`Datamuse returned ${response.status}`);

  const entries = await response.json();
  if (!Array.isArray(entries)) throw new Error('Datamuse returned an invalid response');

  return entries
    .filter((entry) => entry && typeof entry.word === 'string')
    .map((entry) => entry.word.toLowerCase())
    .filter(Boolean);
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
