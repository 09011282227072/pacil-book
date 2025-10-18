import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Book, ReadingPreferences, Highlight } from '../types';
import { bookContentStrings } from '../lib/bookContent';
import ReadingToolbar from './ReadingToolbar';
import SearchPanel from './SearchPanel';
import HighlightTools from './HighlightTools';
import Page from './Page';
import { ArrowLeftIcon, ArrowRightIcon } from './icons';

interface ReadingViewProps {
  book: Book;
  onBack: () => void;
  preferences: ReadingPreferences;
  onPreferencesChange: (prefs: ReadingPreferences) => void;
  onSaveProgress: (bookId: string, page: number) => void;
  onAddHighlight: (bookId: string, highlight: Highlight) => void;
  onUpdateHighlights: (bookId: string, highlights: Highlight[]) => void;
  isDownloaded: boolean;
  onDownload: (book: Book) => void;
  onAddToBag: (book: Book) => void;
}

const ReadingSettingsPanel: React.FC<{
    preferences: ReadingPreferences;
    onPreferencesChange: (prefs: ReadingPreferences) => void;
}> = ({ preferences, onPreferencesChange }) => {
    
    const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onPreferencesChange({ ...preferences, fontSize: parseInt(e.target.value, 10) });
    };

    const handleFontFamilyChange = (family: 'serif' | 'sans') => {
        onPreferencesChange({ ...preferences, fontFamily: family });
    };

    return (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-900 rounded-lg shadow-xl border dark:border-gray-700 p-4 z-10">
            <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-4">Reading Settings</h4>
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Font Size: {preferences.fontSize}px</label>
                    <input
                        type="range"
                        min="12"
                        max="24"
                        step="1"
                        value={preferences.fontSize}
                        onChange={handleFontSizeChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                    />
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Font Family</label>
                    <div className="flex items-center space-x-2 mt-2">
                        <button onClick={() => handleFontFamilyChange('serif')} className={`px-4 py-2 text-sm rounded-md ${preferences.fontFamily === 'serif' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Serif</button>
                        <button onClick={() => handleFontFamilyChange('sans')} className={`px-4 py-2 text-sm rounded-md ${preferences.fontFamily === 'sans' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Sans-serif</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ReadingView: React.FC<ReadingViewProps> = ({
  book,
  onBack,
  preferences,
  onPreferencesChange,
  onSaveProgress,
  onAddHighlight,
  onUpdateHighlights,
  isDownloaded,
  onDownload,
  onAddToBag,
}) => {
  const [currentPage, setCurrentPage] = useState(book.currentPage || 0);
  const [paginatedContent, setPaginatedContent] = useState<string[]>([]);
  const [activePanel, setActivePanel] = useState<'search' | 'highlight' | 'settings' | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>('bg-yellow-300');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'right' | 'left'>('right');
  const pageSizerRef = useRef<HTMLDivElement>(null);
  const fullContent = useMemo(() => bookContentStrings[book.id] || "Content not available for this book.", [book.id]);

  const paginateContent = useCallback((text: string, element: HTMLDivElement | null): string[] => {
    if (!element || !text) return [''];
    
    const containerWidth = element.clientWidth;
    const containerHeight = element.clientHeight;

    if (containerWidth <= 0 || containerHeight <= 0) return [];
    
    const tempElement = document.createElement('div');
    tempElement.style.width = `${containerWidth}px`;
    tempElement.style.height = `${containerHeight}px`;
    tempElement.style.visibility = 'hidden';
    tempElement.style.position = 'absolute';
    tempElement.style.fontFamily = preferences.fontFamily === 'serif' ? 'Cormorant Garamond, serif' : 'Inter, sans-serif';
    tempElement.style.fontSize = `${preferences.fontSize}px`;
    tempElement.style.lineHeight = '1.7';
    document.body.appendChild(tempElement);
    
    const words = text.split(/\s+/);
    const pages = [];
    let currentPageText = '';
    
    for (const word of words) {
        const testText = currentPageText + (currentPageText ? ' ' : '') + word;
        tempElement.innerText = testText;
        if (tempElement.scrollHeight > containerHeight) {
            pages.push(currentPageText);
            currentPageText = word;
        } else {
            currentPageText = testText;
        }
    }
    pages.push(currentPageText);
    
    document.body.removeChild(tempElement);
    
    return pages.length > 0 ? pages : [''];
  }, [preferences.fontSize, preferences.fontFamily]);


  useEffect(() => {
    const calculatePages = () => {
        if (pageSizerRef.current) {
            const pages = paginateContent(fullContent, pageSizerRef.current);
            if (pages.length > 0) {
              setPaginatedContent(pages);
              if (currentPage >= pages.length) {
                setCurrentPage(Math.max(0, pages.length - 1));
              }
            }
        }
    };
    
    calculatePages();
    const resizeObserver = new ResizeObserver(calculatePages);
    if(pageSizerRef.current) {
        resizeObserver.observe(pageSizerRef.current);
    }
    return () => resizeObserver.disconnect();
  }, [fullContent, preferences, paginateContent, currentPage]);


  useEffect(() => {
    const handler = setTimeout(() => {
      onSaveProgress(book.id, currentPage);
    }, 1000);
    return () => clearTimeout(handler);
  }, [currentPage, book.id, onSaveProgress]);

  const handleNextPage = () => {
    if (isFlipping || currentPage >= paginatedContent.length - 1) return;
    setFlipDirection('right');
    setIsFlipping(true);
  };

  const handlePrevPage = () => {
    if (isFlipping || currentPage <= 0) return;
    setFlipDirection('left');
    setIsFlipping(true);
  };

  const onFlipComplete = () => {
    if (flipDirection === 'right') {
        setCurrentPage(prev => Math.min(prev + 1, paginatedContent.length - 1));
    } else {
        setCurrentPage(prev => Math.max(prev - 1, 0));
    }
    setIsFlipping(false);
  };
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
        if (e.key === 'ArrowRight') handleNextPage();
        if (e.key === 'ArrowLeft') handlePrevPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipping, currentPage, paginatedContent.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const currentPageStartIndex = useMemo(() => {
    return paginatedContent.slice(0, currentPage).join(' ').length;
  }, [paginatedContent, currentPage]);

  const handleJumpToPage = (charIndex: number, query: string) => {
    let charCount = 0;
    for (let i = 0; i < paginatedContent.length; i++) {
        charCount += paginatedContent[i].length + 1; // +1 for space
        if (charCount > charIndex) {
            setCurrentPage(i);
            break;
        }
    }
    setSearchQuery(query);
    setActivePanel(null);
  };

  const handleSelection = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    
    const selectedText = selection.toString();
    if (!selectedText.trim()) return;

    // This is a simplified method to find the index. A more robust solution is needed.
    const container = selection.getRangeAt(0).commonAncestorContainer.parentElement;
    const pageContainer = container?.closest('.page-face');
    if (!pageContainer) return;
    
    // Create a temporary range to calculate the start offset relative to the page container
    const pageRange = document.createRange();
    pageRange.selectNodeContents(pageContainer);
    pageRange.setEnd(selection.anchorNode, selection.anchorOffset);
    const selectionStartIndex = pageRange.toString().length;

    const absoluteStartIndex = currentPageStartIndex + selectionStartIndex;
    const selectionEndIndex = absoluteStartIndex + selectedText.length;
    
    if (activeTool === 'erase') {
        const currentHighlights = book.highlights || [];
        const newHighlights: Highlight[] = [];

        currentHighlights.forEach(h => {
            // Check for overlap
            if (h.start < selectionEndIndex && h.end > absoluteStartIndex) {
                // Case 1: Erase is fully contained within the highlight (split)
                if (absoluteStartIndex > h.start && selectionEndIndex < h.end) {
                    newHighlights.push({ ...h, end: absoluteStartIndex, text: fullContent.substring(h.start, absoluteStartIndex) });
                    newHighlights.push({ ...h, start: selectionEndIndex, id: `${h.id}-split`, text: fullContent.substring(selectionEndIndex, h.end) });
                }
                // Case 2: Erase trims the start of the highlight
                else if (absoluteStartIndex <= h.start && selectionEndIndex < h.end) {
                    newHighlights.push({ ...h, start: selectionEndIndex, text: fullContent.substring(selectionEndIndex, h.end) });
                }
                // Case 3: Erase trims the end of the highlight
                else if (absoluteStartIndex > h.start && selectionEndIndex >= h.end) {
                    newHighlights.push({ ...h, end: absoluteStartIndex, text: fullContent.substring(h.start, absoluteStartIndex) });
                }
                // Case 4: Highlight is fully contained within erase (delete) -> do nothing, don't add to newHighlights
            } else {
                // No overlap, keep the highlight
                newHighlights.push(h);
            }
        });
        onUpdateHighlights(book.id, newHighlights);
    } else if (typeof activeTool === 'string' && activeTool.startsWith('bg-')) {
        const newHighlight: Highlight = {
          id: `highlight-${Date.now()}`,
          text: selectedText,
          start: absoluteStartIndex,
          end: selectionEndIndex,
          color: activeTool,
        };
        onAddHighlight(book.id, newHighlight);
    }

    selection.removeAllRanges();
  }, [activeTool, book.id, book.highlights, onAddHighlight, onUpdateHighlights, fullContent, currentPageStartIndex]);

  const handleTogglePanel = (panel: 'search' | 'highlight' | 'settings') => {
    setActivePanel(activePanel === panel ? null : panel);
  };
  
  const handleSelectTool = (tool: string) => {
    setActiveTool(activeTool === tool ? null : tool);
  };

  const commonPageProps = {
    highlights: book.highlights,
    preferences,
    onSelection: handleSelection,
    activeTool,
    onRemoveHighlight: () => {}, // RemoveHighlight is now handled by onUpdateHighlights
    searchQuery,
    pageStartIndex: currentPageStartIndex,
  };

  const totalPages = paginatedContent.length;
  const prevPageContent = paginatedContent[currentPage - 1];
  const currentPageContent = paginatedContent[currentPage];
  const nextPageContent = paginatedContent[currentPage + 1];

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 overflow-hidden">
      <ReadingToolbar
        book={book} onBack={onBack} onToggleSearch={() => handleTogglePanel('search')}
        onToggleHighlight={() => handleTogglePanel('highlight')} onToggleSettings={() => handleTogglePanel('settings')}
        isDownloaded={isDownloaded} onDownload={onDownload} onAddToBag={onAddToBag}
      />
      {activePanel === 'search' && <SearchPanel bookContent={fullContent} onJumpToPage={handleJumpToPage} />}
      
      <div className="flex-grow flex items-center justify-center p-4 relative book-container">
        
        <div ref={pageSizerRef} className="absolute inset-x-1/4 inset-y-8 pointer-events-none opacity-0 -z-10 w-1/2 h-[calc(100%-4rem)] p-8"></div>

        {totalPages > 0 && (
          <div className="relative w-full h-full max-w-2xl">
            {/* The page that will be revealed */}
            <div className="absolute inset-0 z-10 shadow-lg">
                <Page
                    {...commonPageProps}
                    pageText={isFlipping && flipDirection === 'right' ? nextPageContent : (isFlipping && flipDirection === 'left' ? prevPageContent : currentPageContent)}
                />
            </div>

             {/* The page that is currently visible and will flip */}
            {isFlipping && (
                <div className="absolute inset-0 z-20 shadow-lg">
                    <Page
                        {...commonPageProps}
                        pageText={flipDirection === 'right' ? currentPageContent : nextPageContent}
                        isFlipping={isFlipping}
                        flipDirection={flipDirection}
                        onFlipComplete={onFlipComplete}
                    />
                </div>
            )}
          </div>
        )}
        
        {/* Navigation */}
        <button
            onClick={handlePrevPage}
            disabled={isFlipping || currentPage <= 0}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-700/80 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity z-30"
            aria-label="Previous Page"
        >
            <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <button
            onClick={handleNextPage}
            disabled={isFlipping || currentPage >= totalPages - 1}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-700/80 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity z-30"
            aria-label="Next Page"
        >
            <ArrowRightIcon className="w-6 h-6" />
        </button>

        <div className="absolute top-4 right-4 z-30">
            {activePanel === 'highlight' && <HighlightTools onSelectTool={handleSelectTool} activeTool={activeTool} />}
            {activePanel === 'settings' && <ReadingSettingsPanel preferences={preferences} onPreferencesChange={onPreferencesChange} />}
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-3 py-1 rounded-full z-30">
          Page {currentPage + 1} of {totalPages}
        </div>
      </div>
    </div>
  );
};

export default ReadingView;