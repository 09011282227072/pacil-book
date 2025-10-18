import React, { useState, useMemo } from 'react';
import { Book, Folder } from '../types';
import BagBookCard from './BagBookCard';
import { ArrowLeftIcon, EditIcon, PlusIcon, CloseIcon, SearchIcon } from './icons';
import { useLocalization } from '../contexts/LocalizationContext';
import RenameFolderModal from './RenameFolderModal';

interface FolderDetailViewProps {
  folder: Folder;
  onBack: () => void;
  onSelectBook: (book: Book) => void;
  onDeleteBookFromFolder: (bookId: string, folderId: string) => void;
  onRenameFolder: (folderId: string, newName: string) => void;
  allBooks: Book[];
  onAddBookToFolder: (book: Book, folderId: string) => void;
}

const FolderDetailView: React.FC<FolderDetailViewProps> = ({ 
    folder, 
    onBack, 
    onSelectBook, 
    onDeleteBookFromFolder,
    onRenameFolder,
    allBooks,
    onAddBookToFolder
}) => {
    const { t } = useLocalization();
    const [isRenameModalOpen, setRenameModalOpen] = useState(false);
    const [isAddBookModalOpen, setAddBookModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const handleRename = (newName: string) => {
        onRenameFolder(folder.id, newName);
    };

    const booksToAdd = useMemo(() => {
        const bookIdsInFolder = new Set(folder.books.map(b => b.id));
        return allBooks
            .filter(book => !bookIdsInFolder.has(book.id))
            .filter(book => book.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [allBooks, folder.books, searchTerm]);

    return (
    <>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button 
                onClick={onBack} 
                className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 font-semibold"
            >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                {t('bag_back_to_all_folders')}
            </button>

            <div className="flex justify-between items-start mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{folder.name}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        {folder.books.length} {folder.books.length === 1 ? t('bag_item_singular') : t('bag_item_plural')}
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <button 
                        onClick={() => setAddBookModalOpen(true)}
                        className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Tambah buku ke folder">
                        <PlusIcon className="w-5 h-5"/>
                    </button>
                    <button 
                        onClick={() => setRenameModalOpen(true)}
                        className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Ganti nama folder">
                        <EditIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>

            {folder.books.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
                {folder.books.map(book => (
                    <BagBookCard 
                        key={book.id} 
                        book={book} 
                        onSelect={onSelectBook}
                        onDelete={(bookId) => onDeleteBookFromFolder(bookId, folder.id)}
                    />
                ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-gray-500 dark:text-gray-400">{t('bag_folder_empty')}</p>
                </div>
            )}
        </div>
        
        {isAddBookModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
                <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
                    <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Tambah Buku ke "{folder.name}"</h3>
                        <button onClick={() => setAddBookModalOpen(false)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                            <CloseIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                        </button>
                    </div>
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <div className="relative">
                           <input
                                type="text"
                                placeholder="Cari buku untuk ditambahkan..."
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
                        {booksToAdd.length > 0 ? (
                             <ul className="space-y-3">
                                {booksToAdd.map(book => (
                                    <li key={book.id} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50">
                                        <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded flex-shrink-0" />
                                        <div className="flex-grow overflow-hidden">
                                            <p className="font-semibold text-gray-800 dark:text-gray-200 truncate">{book.title}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{book.author}</p>
                                        </div>
                                        <button 
                                            onClick={() => onAddBookToFolder(book, folder.id)}
                                            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex-shrink-0"
                                            aria-label={`Tambah ${book.title}`}
                                        >
                                            <PlusIcon className="w-5 h-5" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                             <p className="text-center text-gray-500 dark:text-gray-400 py-8">Semua buku sudah ada di folder ini atau tidak ada yang cocok dengan pencarian.</p>
                        )}
                    </div>
                </div>
            </div>
        )}

        {isRenameModalOpen && (
            <RenameFolderModal
                currentName={folder.name}
                onClose={() => setRenameModalOpen(false)}
                onRename={handleRename}
            />
        )}
    </>
    );
};

export default FolderDetailView;