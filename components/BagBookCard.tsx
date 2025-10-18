import React from 'react';
import { Book } from '../types';
import { TrashIcon } from './icons';

interface BagBookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onDelete: (bookId: string) => void;
}

const BagBookCard: React.FC<BagBookCardProps> = ({ book, onSelect, onDelete }) => {
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent onSelect from being called
    onDelete(book.id);
  };

  return (
    <div className="flex flex-col">
        <div 
            className="relative w-full aspect-[2/3] cursor-pointer group"
            onClick={() => onSelect(book)}
        >
            <img 
                src={book.coverImage} 
                alt={book.title} 
                className="w-full h-full object-cover rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105" 
            />
            
            <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 rounded-lg"></div>

        </div>
        <div className="mt-2 flex justify-between items-start space-x-2">
             <h3 className="font-semibold text-gray-800 dark:text-gray-300 mt-1 text-sm text-left flex-grow">{book.title}</h3>
            <button 
                onClick={handleDeleteClick}
                className="p-1.5 rounded-full text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors flex-shrink-0" 
                aria-label={`Hapus ${book.title} dari tas`}
            >
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
};

export default BagBookCard;