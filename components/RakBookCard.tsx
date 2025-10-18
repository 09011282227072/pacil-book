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

  return (
    <div 
      className="flex-shrink-0 w-40 sm:w-48 space-y-3 cursor-pointer group"
      onClick={() => onSelect(book)}
    >
      <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform duration-300">
        <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-end p-2">
          <div className="flex w-full justify-around items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {currentUser?.isAdmin ? (
                 <button 
                    onClick={(e) => handleActionClick(e, () => onDeleteBook(book.id))}
                    className="bg-white/80 dark:bg-gray-800/80 p-2.5 rounded-full shadow-lg hover:bg-red-100 dark:hover:bg-red-500/30 transition-colors duration-200"
                    title={`Hapus ${book.title}`}
                 >
                    <TrashIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
                </button>
            ) : (
                <>
                    <button 
                        onClick={(e) => handleActionClick(e, () => onAddToBag(book))}
                        className="bg-white/80 dark:bg-gray-800/80 p-2.5 rounded-full shadow-lg hover:bg-primary-100 dark:hover:bg-primary-500/30 transition-colors duration-200"
                        title="Tambah ke Tas"
                    >
                        <BagIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </button>
                    <button 
                        onClick={(e) => handleActionClick(e, () => onDownload(book))}
                        className="bg-white/80 dark:bg-gray-800/80 p-2.5 rounded-full shadow-lg hover:bg-green-100 dark:hover:bg-green-500/30 transition-colors duration-200"
                        title="Punyaku"
                    >
                        <DownloadIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </button>
                </>
            )}
          </div>
        </div>
      </div>
      
      <div className="px-1">
        <h3 className="font-bold text-md text-gray-800 dark:text-gray-200 truncate group-hover:text-primary-600 transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{book.author}</p>
      </div>
    </div>
  );
};

export default RakBookCard;