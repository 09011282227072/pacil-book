import React, { useState, useEffect } from 'react';
import { BagIcon, UserIcon, SettingsIcon, HelpIcon, LogoutIcon, DocumentPlusIcon, BookIcon, BookshelfIcon, ArrowLeftIcon } from './icons';
import { User, View } from '../types';
import { useLocalization } from '../contexts/LocalizationContext';

interface SidebarProps {
  view: View;
  setView: (view: View) => void;
  onLogout: () => void;
  currentUser: User | null;
  isCollapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const MenuItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void; isCollapsed: boolean; }> = ({ icon, label, active, onClick, isCollapsed }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm text-left rounded-lg transition-colors duration-150 ${
      active
        ? 'font-semibold bg-primary-100 text-primary-800 dark:bg-gray-700 dark:text-white'
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
    } ${isCollapsed ? 'justify-center' : ''}`}
    title={isCollapsed ? label : undefined}
  >
    {icon}
    {!isCollapsed && <span className="ml-4 whitespace-nowrap">{label}</span>}
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ view, setView, onLogout, currentUser, isCollapsed, setCollapsed }) => {
  const { t } = useLocalization();
  const [isLargeScreen, setIsLargeScreen] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handler = (e: MediaQueryListEvent) => {
      setIsLargeScreen(e.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // On large screens, the sidebar is never collapsed.
  const effectiveIsCollapsed = !isLargeScreen && isCollapsed;

  return (
    <aside className={`hidden md:flex flex-col flex-shrink-0 ${effectiveIsCollapsed ? 'w-20' : 'w-64'} bg-white dark:bg-gray-800 transition-all duration-300 ease-in-out`}>
      <div className="flex items-center justify-center h-20 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <BookIcon className="h-8 w-8 text-primary-600 dark:text-primary-500" />
        {!effectiveIsCollapsed && (
            <h1 className="text-2xl font-bold ml-2 font-didot text-gray-900 dark:text-white">
                Pacil<span className="text-primary-600 dark:text-primary-500">Book</span>
            </h1>
        )}
      </div>
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-2 scrollbar-hide">
        {/* Main Menu */}
        {!effectiveIsCollapsed && <p className="px-4 pt-4 pb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Menu Utama</p>}
        <MenuItem 
            icon={<BookshelfIcon className="w-5 h-5" />} 
            label={t('menu_shelf')} 
            active={view === 'rak'}
            onClick={() => setView('rak')}
            isCollapsed={effectiveIsCollapsed}
        />
        {currentUser?.isAdmin ? (
            <MenuItem 
                icon={<DocumentPlusIcon className="w-5 h-5" />} 
                label="Tambah Buku"
                active={view === 'admin'}
                onClick={() => setView('admin')}
                isCollapsed={effectiveIsCollapsed}
            />
        ) : (
            <>
                <MenuItem 
                    icon={<BagIcon className="w-5 h-5" />} 
                    label={t('menu_bag')}
                    active={view === 'bag'}
                    onClick={() => setView('bag')}
                    isCollapsed={effectiveIsCollapsed}
                />
                <MenuItem 
                    icon={<UserIcon className="w-5 h-5" />} 
                    label={t('menu_my_books')}
                    active={view === 'punyaku'} 
                    onClick={() => setView('punyaku')}
                    isCollapsed={effectiveIsCollapsed}
                />
            </>
        )}

        {/* Other Menu */}
        {!effectiveIsCollapsed && <p className="px-4 pt-4 pb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Lain-lain</p>}
        <MenuItem 
          icon={<SettingsIcon className="w-5 h-5" />} 
          label={t('menu_settings')}
          active={view === 'pengaturan'}
          onClick={() => setView('pengaturan')}
          isCollapsed={effectiveIsCollapsed}
        />
        <MenuItem 
          icon={<HelpIcon className="w-5 h-5" />} 
          label={t('menu_help')}
          active={view === 'bantuan'}
          onClick={() => setView('bantuan')}
          isCollapsed={effectiveIsCollapsed}
        />
      </div>
      <div className="p-1 border-t border-gray-200 dark:border-gray-700 space-y-1">
        <MenuItem 
            icon={<LogoutIcon className="w-5 h-5" />} 
            label={t('menu_logout')} 
            onClick={onLogout} 
            isCollapsed={effectiveIsCollapsed} 
        />
        {!isLargeScreen && (
            <button
                onClick={() => setCollapsed(!isCollapsed)}
                className="flex items-center justify-center w-full py-1 text-sm rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
                title={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
            >
                <ArrowLeftIcon className={`w-5 h-5 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
            </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;