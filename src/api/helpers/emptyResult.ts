import { RickAndMortyInfo } from '@/src/types/ricnAndMortyApi';

// Helper to return an empty result set for Rick and Morty API responses because of 404 error on no results.
export const emptyResults = <T>(): RickAndMortyInfo<T[]> => ({
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
});
