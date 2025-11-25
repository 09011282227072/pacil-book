
import React, { useState, useMemo } from 'react';
import { Book } from '../types';
import BookCard from './BookCard';
import { useLocalization } from '../contexts/LocalizationContext';
import { PlusIcon, DownloadIcon, CloseIcon, SearchIcon, ListBulletIcon, Squares2x2Icon, ChevronDownIcon, TrashIcon, BookOpenIcon } from './icons';

interface PunyakuViewProps {
  books: Book[];
  allBooks: Book[];
  onSelectBook: (book: Book) => void;
  onDeleteBook: (bookId: string) => void;
  onDownloadBook: (book: Book) => void;
}

const PunyakuView: React.FC<PunyakuViewProps> = ({ books, allBooks, onSelectBook, onDeleteBook, onDownloadBook }) => {
  const { t } = useLocalization();
  
  // State for View, Sort, Filter
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'recent' | 'title' | 'year' | 'author'>('recent');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [collectionSearch, setCollectionSearch] = useState('');
  
  // State for Add Book Modal
  const [isAddBookModalOpen, setAddBookModalOpen] = useState(false);
  const [downloadSearchTerm, setDownloadSearchTerm] = useState('');

  // Process books (Filter -> Sort)
  const processedBooks = useMemo(() => {
    let result = [...books];

    // 1. Filter by Search
    if (collectionSearch) {
      const q = collectionSearch.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.author.toLowerCase().includes(q)
      );
    }

    // 2. Filter by Category
    if (filterCategory !== 'all') {
      result = result.filter(b => b.field === filterCategory);
    }

    // 3. Sort
    switch (sortBy) {
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'year':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'author':
        result.sort((a, b) => a.author.localeCompare(b.author));
        break;
      case 'recent':
      default:
        // Assuming 'books' array is in order of addition (oldest -> newest). 
        // Reverse to show newest downloads first.
        result.reverse(); 
        break;
    }

    return result;
  }, [books, collectionSearch, filterCategory, sortBy]);

  // Logic for the "Download Book" Modal
  const booksToDownload = useMemo(() => {
    const downloadedBookIds = new Set(books.map(b => b.id));
    return allBooks
      .filter(book => !downloadedBookIds.has(book.id))
      .filter(book => book.title.toLowerCase().includes(downloadSearchTerm.toLowerCase()));
  }, [allBooks, books, downloadSearchTerm]);

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('punyaku_title')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{t('punyaku_subtitle')}</p>
          </div>
          <button
            onClick={() => setAddBookModalOpen(true)}
            className="flex items-center justify-center px-4 py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-md"
          >
            <DownloadIcon className="w-5 h-5 mr-2" />
            <span>{t('punyaku_download_book')}</span>
          </button>
        </div>

        {/* Toolbar: Search, Filter, Sort, View Toggle */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6 flex flex-col lg:flex-row gap-4 justify-between items-center">
          {/* Search */}
          <div className="relative w-full lg:w-1/3">
             <input
                type="text"
                placeholder={t('punyaku_search')}
                value={collectionSearch}
                onChange={(e) => setCollectionSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border-none rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500"
              />
              <SearchIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
             {/* Filter Category */}
             <div className="relative group">
                <select 
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="appearance-none bg-gray-100 dark:bg-gray-700 pl-4 pr-10 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                >
                  <option value="all">{t('punyaku_filter_all')}</option>
                  <option value="Citra">Citra</option>
                  <option value="Jaringan">Jaringan</option>
                  <option value="Tertanam">Tertanam</option>
                </select>
                <ChevronDownIcon className="absolute right-3 top-2.5 w-4 h-4 text-gray-500 pointer-events-none" />
             </div>

             {/* Sort */}
             <div className="relative group">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-gray-100 dark:bg-gray-700 pl-4 pr-10 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                >
                  <option value="recent">{t('punyaku_sort_recent')}</option>
                  <option value="title">{t('punyaku_sort_title')}</option>
                  <option value="year">{t('punyaku_sort_year')}</option>
                  <option value="author">{t('punyaku_sort_author')}</option>
                </select>
                <ChevronDownIcon className="absolute right-3 top-2.5 w-4 h-4 text-gray-500 pointer-events-none" />
             </div>
             
             <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-1 hidden sm:block"></div>

             {/* View Toggle */}
             <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                  title={t('punyaku_view_grid')}
                >
                  <Squares2x2Icon className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                  title={t('punyaku_view_list')}
                >
                  <ListBulletIcon className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>

        {/* Content Area */}
        {books.length > 0 ? (
          processedBooks.length > 0 ? (
            viewMode === 'grid' ? (
              // GRID VIEW
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
                {processedBooks.map(book => (
                  <div key={book.id} className="flex flex-col group">
                    <BookCard book={book} onSelect={onSelectBook} onDelete={onDeleteBook} />
                    <div className="mt-3 px-1">
                      <h3 
                        className="font-bold text-gray-900 dark:text-gray-100 text-sm truncate cursor-pointer hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        onClick={() => onSelectBook(book)}
                        title={book.title}
                      >
                        {book.title}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 truncate">{book.author}</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-500 mt-1 line-clamp-2 leading-relaxed h-8">
                        {book.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // LIST VIEW
              <div className="space-y-4">
                {processedBooks.map(book => (
                  <div key={book.id} className="flex flex-col sm:flex-row bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200">
                    {/* Cover */}
                    <div 
                      className="w-full sm:w-24 h-48 sm:h-36 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg shadow-sm relative group"
                      onClick={() => onSelectBook(book)}
                    >
                      <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>

                    {/* Details */}
                    <div className="mt-4 sm:mt-0 sm:ml-6 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 
                              className="text-lg font-bold text-gray-900 dark:text-gray-100 cursor-pointer hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                              onClick={() => onSelectBook(book)}
                            >
                              {book.title}
                            </h3>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">
                              {book.author} <span className="mx-1">•</span> {book.year}
                            </p>
                          </div>
                          
                          {/* List View Actions */}
                          <div className="flex items-center space-x-2">
                             <button 
                                onClick={() => onSelectBook(book)}
                                className="p-2 text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors"
                                title={t('book_detail_read')}
                             >
                                <BookOpenIcon className="w-5 h-5" />
                             </button>
                             <button 
                                onClick={(e) => { e.stopPropagation(); onDeleteBook(book.id); }}
                                className="p-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                                title={`Hapus ${book.title}`}
                             >
                                <TrashIcon className="w-5 h-5" />
                             </button>
                          </div>
                        </div>

                        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
                          {book.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center">
                         {book.field && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                              {book.field}
                            </span>
                         )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
             // No filtered results
             <div className="text-center py-20">
                <SearchIcon className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-200">{t('punyaku_modal_no_results')}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Coba ubah kata kunci pencarian atau filter Anda.</p>
                <button 
                  onClick={() => { setCollectionSearch(''); setFilterCategory('all'); }}
                  className="mt-4 text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  Reset Filter
                </button>
             </div>
          )
        ) : (
          // Empty State (No books downloaded yet)
          <div className="text-center py-20 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/50">
            <DownloadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-200">{t('punyaku_empty_title')}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t('punyaku_empty_subtitle')}</p>
            <div className="mt-6">
              <button
                onClick={() => setAddBookModalOpen(true)}
                type="button"
                className="inline-flex items-center px-6 py-3 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all transform hover:-translate-y-0.5"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                {t('punyaku_empty_button')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Book Modal */}
      {isAddBookModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 backdrop-blur-sm">
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col animate-fade-in-down">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('punyaku_modal_title')}</h3>
              <button onClick={() => { setAddBookModalOpen(false); setDownloadSearchTerm(''); }} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <CloseIcon className="w-6 h-6 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('punyaku_modal_search_placeholder')}
                  value={downloadSearchTerm}
                  onChange={(e) => setDownloadSearchTerm(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-xl placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
                  autoFocus
                />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            </div>
            
            <div className="p-4 overflow-y-auto flex-grow custom-scrollbar">
              {booksToDownload.length > 0 ? (
                <ul className="grid gap-3">
                  {booksToDownload.map(book => (
                    <li key={book.id} className="flex items-center space-x-4 p-3 rounded-xl bg-white dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700/50 hover:border-primary-200 dark:hover:border-primary-700 hover:shadow-md transition-all">
                      <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded-md flex-shrink-0 shadow-sm" />
                      <div className="flex-grow overflow-hidden">
                        <p className="font-bold text-gray-800 dark:text-gray-200 truncate">{book.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{book.author} • {book.year}</p>
                      </div>
                      <button 
                        onClick={() => onDownloadBook(book)}
                        className="p-2.5 rounded-full text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors flex-shrink-0"
                        aria-label={`Unduh ${book.title}`}
                        title="Unduh ke Punyaku"
                      >
                        <DownloadIcon className="w-5 h-5" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-center px-4">
                   <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-full mb-3">
                      {downloadSearchTerm ? <SearchIcon className="w-8 h-8 text-gray-400" /> : <DownloadIcon className="w-8 h-8 text-green-500" />}
                   </div>
                   <p className="text-gray-900 dark:text-gray-200 font-medium">
                     {downloadSearchTerm ? t('punyaku_modal_no_results') : t('punyaku_modal_all_downloaded')}
                   </p>
                   {downloadSearchTerm && <p className="text-sm text-gray-500 mt-1">Coba kata kunci lain.</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PunyakuView;
