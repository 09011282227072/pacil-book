import React, { useState, useMemo } from 'react';
import { SearchIcon } from './icons';

interface SearchPanelProps {
  bookContent: string;
  onJumpToPage: (pageIndex: number, query: string) => void;
}

interface SearchResult {
  pageIndex: number;
  snippet: string;
}

const SearchPanel: React.FC<SearchPanelProps> = ({ bookContent, onJumpToPage }) => {
  const [query, setQuery] = useState('');

  const searchResults = useMemo<SearchResult[]>(() => {
    if (!query || query.length < 3) {
      return [];
    }

    const results: SearchResult[] = [];
    const lowerCaseQuery = query.toLowerCase();
    // This is a simplified search that doesn't respect pagination yet.
    // A more robust solution would search through pre-paginated content.
    // For now, we'll find the index in the full text and estimate the page.
    const charsPerPage = 2500 / (16 / 16); // Assuming base font size
    
    let lastIndex = -1;
    while ((lastIndex = bookContent.toLowerCase().indexOf(lowerCaseQuery, lastIndex + 1)) !== -1) {
      const pageIndex = Math.floor(lastIndex / charsPerPage);
      const snippetStart = Math.max(0, lastIndex - 30);
      const snippetEnd = Math.min(bookContent.length, lastIndex + query.length + 30);
      const snippet = `...${bookContent.substring(snippetStart, snippetEnd)}...`;
      
      // Avoid adding duplicate snippets for the same page
      if (!results.some(r => r.pageIndex === pageIndex)) {
        results.push({ pageIndex, snippet });
      }

      if(results.length >= 20) break; // Limit results for performance
    }

    return results;
  }, [query, bookContent]);
  
  const handleResultClick = (result: SearchResult) => {
    onJumpToPage(result.pageIndex, query);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 shadow-lg border-b dark:border-gray-700">
      <div className="relative max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Cari kata dalam buku..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full h-10 pl-10 pr-4 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-full placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon className="h-5 w-5 text-gray-400" />
        </div>
      </div>
      {query.length >= 3 && (
        <div className="max-w-2xl mx-auto mt-2 max-h-48 overflow-y-auto bg-gray-50 dark:bg-gray-700/50 rounded-md">
          {searchResults.length > 0 ? (
            <ul>
              {searchResults.map((result, index) => (
                <li key={index}
                  onClick={() => handleResultClick(result)}
                  className="p-2 border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer"
                >
                  <p className="text-sm text-gray-700 dark:text-gray-300 truncate" dangerouslySetInnerHTML={{
                      __html: result.snippet.replace(new RegExp(query, 'gi'), (match) => `<strong class="text-primary-600 dark:text-primary-400">${match}</strong>`)
                  }}/>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Halaman ~{result.pageIndex + 1}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 p-4">Tidak ada hasil ditemukan.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPanel;