import { createContext, useState, useCallback } from 'react';

interface SearchResult {
  title: string;
  description: string;
  path: string;
  section: string;
}

interface SearchContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: SearchResult[];
  search: (query: string) => SearchResult[];
}

export const SearchContext = createContext<SearchContextType | undefined>(
  undefined
);

const mockData: SearchResult[] = [
  {
    title: 'CreativeText Component',
    description: 'Main component for creating stylized text with SVG',
    path: '/api-reference',
    section: 'Components',
  },
  {
    title: 'fontFamily Prop',
    description: 'Set the Google font family for your text',
    path: '/api-reference',
    section: 'Props',
  },
  {
    title: 'strokeWidth Prop',
    description: 'Configure the stroke width around text',
    path: '/api-reference',
    section: 'Props',
  },
  {
    title: 'Installation',
    description: 'How to install react-creative-text in your project',
    path: '/getting-started',
    section: 'Setup',
  },
  {
    title: 'Basic Usage',
    description: 'Simple example of using the CreativeText component',
    path: '/examples',
    section: 'Examples',
  },
  {
    title: 'Google Fonts Integration',
    description: 'How to use different Google Fonts with your text',
    path: '/examples',
    section: 'Examples',
  },
];

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const search = useCallback((query: string): SearchResult[] => {
    if (!query.trim()) return [];

    return mockData.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
    );
  }, []);

  const searchResults = search(searchQuery);

  return (
    <SearchContext.Provider
      value={{
        isOpen,
        setIsOpen,
        searchQuery,
        setSearchQuery,
        searchResults,
        search,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}
