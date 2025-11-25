import React from 'react';
import { Folder } from '../types';
import { FolderIcon, PlusIcon, TrashIcon } from './icons';
import { useLocalization } from '../contexts/LocalizationContext';

interface BagViewProps {
  folders: Folder[];
  onSelectFolder: (folder: Folder) => void;
  onCreateFolder: () => void;
  onDeleteFolder: (folderId: string) => void;
}

const BagView: React.FC<BagViewProps> = ({ folders, onSelectFolder, onCreateFolder, onDeleteFolder }) => {
  const { t } = useLocalization();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex justify-between items-end">
        <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('menu_bag')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{t('bag_subtitle')}</p>
        </div>
        
        {folders.length > 0 && (
            <button
                onClick={onCreateFolder}
                className="flex items-center px-6 py-2.5 bg-secondary-500 text-white font-bold rounded-full shadow-lg hover:bg-secondary-600 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 ring-2 ring-white dark:ring-gray-800"
            >
                <PlusIcon className="w-5 h-5 mr-2" />
                {t('bag_create_folder')}
            </button>
        )}
      </div>
      
      {folders.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {folders.map((folder) => (
                <div key={folder.id} className="relative group">
                    <button
                        onClick={() => onSelectFolder(folder)}
                        className="w-full h-full bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 text-left border border-transparent hover:border-primary-200 dark:hover:border-primary-800"
                    >
                        <div className="flex items-center">
                        <FolderIcon className="w-12 h-12 text-secondary-500 group-hover:text-secondary-600 transition-colors" />
                        <div className="ml-4 overflow-hidden">
                            <h3 className="font-bold text-lg text-gray-900 dark:text-gray-200 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{folder.name}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {folder.books.length} {folder.books.length === 1 ? t('bag_item_singular') : t('bag_item_plural')}
                            </p>
                        </div>
                        </div>
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onDeleteFolder(folder.id); }}
                        className="absolute top-2 right-2 p-1.5 rounded-full text-red-600 dark:text-red-400 bg-white/80 dark:bg-gray-900/80 hover:bg-red-100 dark:hover:bg-red-900/40 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                        aria-label={`Hapus folder ${folder.name}`}
                    >
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            ))}
            
            {/* Additional "Create Folder" card for easy access */}
            <button
                onClick={onCreateFolder}
                className="flex flex-col items-center justify-center p-5 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-secondary-500 dark:hover:border-secondary-500 hover:bg-secondary-50 dark:hover:bg-secondary-900/20 transition-all duration-200 group h-full min-h-[100px]"
            >
                <PlusIcon className="w-8 h-8 text-gray-400 group-hover:text-secondary-500 transition-colors" />
                <span className="mt-2 text-sm font-bold text-gray-500 group-hover:text-secondary-600 dark:text-gray-400 dark:group-hover:text-secondary-400 transition-colors">{t('bag_create_new_folder')}</span>
            </button>
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
            <FolderIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-200">{t('bag_no_folders_title')}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t('bag_no_folders_desc')}</p>
            <div className="mt-6">
                <button
                onClick={onCreateFolder}
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-secondary-500 hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-500"
                >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                {t('bag_create_folder')}
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default BagView;