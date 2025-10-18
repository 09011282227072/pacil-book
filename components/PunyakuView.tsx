import React, { useState, useMemo } from 'react';
import { Book } from '../types';
import BookCard from './BookCard';
import { useLocalization } from '../contexts/LocalizationContext';
import { PlusIcon, DownloadIcon, CloseIcon, SearchIcon } from './icons';

interface PunyakuViewProps {
  books: Book[];
  allBooks: Book[];
  onSelectBook: (book: Book) => void;
  onDeleteBook: (bookId: string) => void;
  onDownloadBook: (book: Book) => void;
}

const PunyakuView: React.FC<PunyakuViewProps> = ({ books, allBooks, onSelectBook, onDeleteBook, onDownloadBook }) => {
  const { t } = useLocalization();
  const [isAddBookModalOpen, setAddBookModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const booksToDownload = useMemo(() => {
    const downloadedBookIds = new Set(books.map(b => b.id));
    return allBooks
      .filter(book => !downloadedBookIds.has(book.id))
      .filter(book => book.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [allBooks, books, searchTerm]);

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('punyaku_title')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{t('punyaku_subtitle')}</p>
          </div>
          <button
            onClick={() => setAddBookModalOpen(true)}
            className="flex items-center justify-center px-4 py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors"
          >
            <DownloadIcon className="w-5 h-5 mr-2" />
            <span>{t('punyaku_download_book')}</span>
          </button>
        </div>

        {books.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
            {books.map(book => (
              <div key={book.id} className="flex flex-col items-center text-center">
                <BookCard book={book} onSelect={onSelectBook} onDelete={onDeleteBook} />
                <h3 className="font-semibold text-gray-800 dark:text-gray-300 mt-3 text-sm">{book.title}</h3>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
            <DownloadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-200">{t('punyaku_empty_title')}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t('punyaku_empty_subtitle')}</p>
            <div className="mt-6">
              <button
                onClick={() => setAddBookModalOpen(true)}
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                {t('punyaku_empty_button')}
              </button>
            </div>
          </div>
        )}
      </div>

      {isAddBookModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
          <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('punyaku_modal_title')}</h3>
              <button onClick={() => { setAddBookModalOpen(false); setSearchTerm(''); }} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <CloseIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('punyaku_modal_search_placeholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-full placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            </div>
            <div className="p-5 overflow-y-auto">
              {booksToDownload.length > 0 ? (
                <ul className="space-y-3">
                  {booksToDownload.map(book => (
                    <li key={book.id} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50">
                      <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded flex-shrink-0" />
                      <div className="flex-grow overflow-hidden">
                        <p className="font-semibold text-gray-800 dark:text-gray-200 truncate">{book.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{book.author}</p>
                      </div>
                      <button 
                        onClick={() => onDownloadBook(book)}
                        className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex-shrink-0"
                        aria-label={`Unduh ${book.title}`}
                      >
                        <DownloadIcon className="w-5 h-5" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  {searchTerm ? t('punyaku_modal_no_results') : t('punyaku_modal_all_downloaded')}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PunyakuView;