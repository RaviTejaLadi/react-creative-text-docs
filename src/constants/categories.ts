import { presetExamples } from './preset-examples';

export const CATEGORY_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = {
    All: presetExamples.length,
  };
  for (const item of presetExamples) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }
  return counts;
})();

export const allCategories: string[] = [
  'All',
  ...Object.keys(CATEGORY_COUNTS)
    .filter((k) => k !== 'All')
    .sort((a, b) => (CATEGORY_COUNTS[b] ?? 0) - (CATEGORY_COUNTS[a] ?? 0)),
];

export const categories = allCategories.slice(0, 10);
