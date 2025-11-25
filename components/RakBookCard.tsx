import React from 'react';
import { Book, User } from '../types';
import { BagIcon, DownloadIcon, TrashIcon } from './icons';

interface RakBookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onAddToBag: (book: Book) => void;
  onDownload: (book: Book) => void;
  currentUser: User | null;
  onDeleteBook: (bookId: string) => void;
}

const RakBookCard: React.FC<RakBookCardProps> = ({ book, onSelect, onAddToBag, onDownload, currentUser, onDeleteBook }) => {
  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
  };

  // Helper to determine category color for visual distinction with higher contrast (Solid badges)
  const getCategoryColor = (field?: string) => {
    switch(field) {
        case 'Citra': return 'bg-purple-600 text-white border-purple-700';
        case 'Jaringan': return 'bg-blue-600 text-white border-blue-700';
        case 'Tertanam': return 'bg-emerald-600 text-white border-emerald-700';
        default: return 'bg-gray-600 text-white border-gray-700';
    }
  };

  return (
    <div 
      className="flex-shrink-0 w-40 sm:w-48 space-y-3 cursor-pointer group flex flex-col p-2 perspective-1000"
      onClick={() => onSelect(book)}
    >
      <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300 ease-out border border-gray-100 dark:border-gray-700">
        <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
          <div className="flex w-full justify-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
            {currentUser?.isAdmin ? (
                 <button 
                    onClick={(e) => handleActionClick(e, () => onDeleteBook(book.id))}
                    className="bg-white text-red-600 p-2.5 rounded-full shadow-lg hover:bg-red-50 hover:scale-110 transition-all duration-200"
                    title={`Hapus ${book.title}`}
                 >
                    <TrashIcon className="w-5 h-5" />
                </button>
            ) : (
                <>
                    <button 
                        onClick={(e) => handleActionClick(e, () => onAddToBag(book))}
                        className="bg-white text-primary-600 p-2.5 rounded-full shadow-lg hover:bg-primary-50 hover:scale-110 transition-all duration-200"
                        title="Tambah ke Tas"
                    >
                        <BagIcon className="w-5 h-5" />
                    </button>
                    <button 
                        onClick={(e) => handleActionClick(e, () => onDownload(book))}
                        className="bg-white text-green-600 p-2.5 rounded-full shadow-lg hover:bg-green-50 hover:scale-110 transition-all duration-200"
                        title="Unduh"
                    >
                        <DownloadIcon className="w-5 h-5" />
                    </button>
                </>
            )}
          </div>
        </div>
      </div>
      
      <div className="px-1 flex flex-col gap-1.5">
        <h3 className="font-bold text-base text-gray-900 dark:text-gray-100 leading-snug line-clamp-2 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
          {book.title}
        </h3>
        
        {/* Label Genre/Kategori with high contrast */}
        {book.field && (
            <div className="flex items-start">
                <span className={`inline-block px-2 py-0.5 rounded shadow-sm text-[10px] uppercase tracking-wider font-bold border ${getCategoryColor(book.field)}`}>
                    {book.field}
                </span>
            </div>
        )}

        <div className="flex justify-between items-center mt-1">
             <p className="text-xs text-gray-700 dark:text-gray-300 truncate font-semibold max-w-[60%]">{book.author}</p>
             {book.year && <p className="text-xs text-gray-600 dark:text-gray-400 font-bold bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">{book.year}</p>}
        </div>
      </div>
    </div>
  );
};

export default RakBookCard;