import React, { useState, useMemo } from 'react';
import { useLocalization } from '../contexts/LocalizationContext';
import { ArrowLeftIcon, ChevronRightIcon, ChatBubbleLeftRightIcon, HelpIcon, SearchIcon, ChevronDownIcon } from './icons';
import KritikSaranView from './KritikSaranView';
import PusatBantuanView from './PusatBantuanView';

interface BantuanViewProps {
  onBack: () => void;
}

type HelpSubView = 'main' | 'feedback' | 'faq';

const BantuanView: React.FC<BantuanViewProps> = ({ onBack }) => {
  const { t } = useLocalization();
  const [subView, setSubView] = useState<HelpSubView>('main');
  const [searchQuery, setSearchQuery] = useState('');
  const [openSearchResult, setOpenSearchResult] = useState<number | null>(null);

  // Data FAQ diduplikasi di sini agar bisa dicari dari halaman utama
  const faqData = [
    { id: 1, q: 'faq_q1', a: 'faq_a1' },
    { id: 2, q: 'faq_q2', a: 'faq_a2' },
    { id: 3, q: 'faq_q3', a: 'faq_a3' },
    { id: 4, q: 'faq_q4', a: 'faq_a4' },
  ];

  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    return faqData.filter(item => 
      t(item.q).toLowerCase().includes(query) || 
      t(item.a).toLowerCase().includes(query)
    );
  }, [searchQuery, t]);

  const toggleSearchResult = (id: number) => {
    setOpenSearchResult(openSearchResult === id ? null : id);
  };

  const renderContent = () => {
    switch (subView) {
      case 'feedback':
        return <KritikSaranView onBack={() => setSubView('main')} />;
      case 'faq':
        return <PusatBantuanView onBack={() => setSubView('main')} />;
      case 'main':
      default:
        return (
          <>
            <button 
              onClick={onBack} 
              className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 font-semibold"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              {t('menu_my_books')}
            </button>
            
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">{t('help_title')}</h2>
            
            {/* Search Bar */}
            <div className="relative mb-8">
              <input
                type="text"
                placeholder="Cari topik bantuan (misal: unduh, password)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>

            {searchQuery ? (
              /* Search Results */
              <div className="space-y-4 animate-fade-in-down">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Hasil Pencarian
                </h3>
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                      <button
                        onClick={() => toggleSearchResult(item.id)}
                        className="w-full flex justify-between items-center text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <span className="font-semibold text-gray-800 dark:text-gray-200">{t(item.q)}</span>
                        <ChevronDownIcon 
                          className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${openSearchResult === item.id ? 'transform rotate-180' : ''}`}
                        />
                      </button>
                      {openSearchResult === item.id && (
                        <div className="px-4 pb-4 pt-0 text-gray-600 dark:text-gray-300 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800 mt-2 p-4">
                          {t(item.a)}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    Tidak ada hasil yang ditemukan untuk "{searchQuery}".
                  </div>
                )}
              </div>
            ) : (
              /* Standard Menu */
              <div className="space-y-4">
                <MenuItem
                  icon={<ChatBubbleLeftRightIcon className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />}
                  title={t('help_feedback_title')}
                  description={t('help_feedback_desc')}
                  onClick={() => setSubView('feedback')}
                />
                <MenuItem
                  icon={<HelpIcon className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />}
                  title={t('help_center_title')}
                  description={t('help_center_desc')}
                  onClick={() => setSubView('faq')}
                />
              </div>
            )}
          </>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {renderContent()}
    </div>
  );
};

interface MenuItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, description, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center text-left p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200 group"
    >
      <div className="flex-shrink-0 bg-secondary-100 dark:bg-secondary-500/20 p-3 rounded-full group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="ml-4 flex-grow">
        <p className="font-bold text-lg text-gray-900 dark:text-gray-200">{title}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      <ChevronRightIcon className="w-6 h-6 text-gray-400" />
    </button>
  );
};

export default BantuanView;