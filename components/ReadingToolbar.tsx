import React from 'react';
import { Book } from '../types';
import { BookOpenIcon, SearchIcon, HighlighterIcon, SettingsIcon, DownloadIcon, BagIcon } from './icons';

interface ReadingToolbarProps {
  book: Book;
  onBack: () => void;
  onToggleSearch: () => void;
  onToggleHighlight: () => void;
  onToggleSettings: () => void;
  isDownloaded: boolean;
  onDownload: (book: Book) => void;
  onAddToBag: (book: Book) => void;
}

const ReadingToolbar: React.FC<ReadingToolbarProps> = ({
  book,
  onBack,
  onToggleSearch,
  onToggleHighlight,
  onToggleSettings,
  isDownloaded,
  onDownload,
  onAddToBag,
}) => {
  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md sticky top-0 z-50 flex-shrink-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 overflow-hidden">
            <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 flex-shrink-0" title="Tutup Buku">
              <BookOpenIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>
            <div className="overflow-hidden">
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 truncate">{book.title}</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{book.author}</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <button onClick={onToggleSearch} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Search">
              <SearchIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            <button onClick={onToggleHighlight} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Highlight">
              <HighlighterIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            <button onClick={onToggleSettings} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Settings">
              <SettingsIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            {!isDownloaded && (
              <button onClick={() => onDownload(book)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Download">
                <DownloadIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            )}
            <button onClick={() => onAddToBag(book)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Add to Bag">
              <BagIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingToolbar;