import { SearchContext } from '@/components/search-provider';
import { useContext } from 'react';

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
