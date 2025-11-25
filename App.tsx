
import React, { useState, useEffect, useMemo } from 'react';

// Types
import { Book, User, View, FilterOptions, Notification, Folder, ReadingPreferences, Highlight } from './types';

// Contexts
import { LocalizationProvider, useLocalization } from './contexts/LocalizationContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginView from './components/LoginView';
import SignUpView from './components/SignUpView';
import RakView from './components/RakView';
import PunyakuView from './components/PunyakuView';
import PengaturanView from './components/PengaturanView';
import PrivacyPolicyView from './components/PrivacyPolicyView';
import BantuanView from './components/BantuanView';
import BookDetailView from './components/BookDetailView';
import FilterResultsView from './components/FilterResultsView';
import AdminView from './components/AdminView';
import BagView from './components/BagView';
import FolderDetailView from './components/FolderDetailView';
import ReadingView from './components/ReadingView';
import AddToBagModal from './components/AddToBagModal';
import ConfirmationModal from './components/ConfirmationModal';
import CreateFolderModal from './components/CreateFolderModal';


// Mock Data
const MOCK_BOOKS: Book[] = [
  { id: '1', title: 'Pengolahan Citra Digital', author: 'Dr. Anita S.', coverImage: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Teknik dan algoritma fundamental untuk analisis dan manipulasi gambar digital.', year: 2022, field: 'Citra', currentPage: 0, highlights: [] },
  { id: '2', title: 'Visi Komputer Tingkat Lanjut', author: 'Prof. Budi R.', coverImage: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Membahas topik-topik canggih dalam visi komputer, termasuk deep learning.', year: 2022, field: 'Citra', currentPage: 0, highlights: [] },
  { id: '3', title: 'Dasar-Dasar Jaringan Komputer', author: 'Dr. Eko Prasetyo', coverImage: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Pengenalan komprehensif tentang konsep jaringan, protokol, dan arsitektur.', year: 2021, field: 'Jaringan', currentPage: 0, highlights: [] },
  { id: '4', title: 'Keamanan Jaringan Modern', author: 'Prof. Santoso', coverImage: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Menjelajahi ancaman siber terkini dan strategi pertahanan jaringan yang efektif.', year: 2023, field: 'Jaringan', currentPage: 0, highlights: [] },
  { id: '5', title: 'Pemrograman Sistem Tertanam', author: 'Dr. Bayu Perkasa', coverImage: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Panduan praktis untuk mengembangkan perangkat lunak pada sistem mikrokontroler.', year: 2020, field: 'Tertanam', currentPage: 0, highlights: [] },
  { id: '6', title: 'Machine Learning untuk Citra Medis', author: 'Dr. Indah P.', coverImage: 'https://images.pexels.com/photos/7948011/pexels-photo-7948011.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Aplikasi machine learning untuk diagnosis dan analisis citra medis.', year: 2024, field: 'Citra', currentPage: 0, highlights: [] },
  { id: '7', title: 'Deep Learning untuk Pengenalan Wajah', author: 'Dr. Fajar M.', coverImage: 'https://images.pexels.com/photos/4255420/pexels-photo-4255420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Menerapkan jaringan saraf konvolusional untuk deteksi dan pengenalan wajah.', year: 2024, field: 'Citra', currentPage: 0, highlights: [] },
  { id: '8', title: 'Jaringan Nirkabel & Komputasi Bergerak', author: 'Prof. Anisa L.', coverImage: 'https://images.pexels.com/photos/4009409/pexels-photo-4009409.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Membahas teknologi dan tantangan dalam jaringan nirkabel dan perangkat mobile.', year: 2022, field: 'Jaringan', currentPage: 0, highlights: [] },
  { id: '9', title: 'Sistem Real-Time Tertanam', author: 'Dr. Adi Nugroho', coverImage: 'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Desain dan implementasi sistem yang merespons event dalam batasan waktu yang ketat.', year: 2021, field: 'Tertanam', currentPage: 0, highlights: [] },
  { id: '10', title: 'Augmented Reality (AR) Fundamentals', author: 'Prof. Rina W.', coverImage: 'https://images.pexels.com/photos/5958019/pexels-photo-5958019.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Membangun aplikasi yang menggabungkan dunia digital dengan dunia nyata.', year: 2024, field: 'Citra', currentPage: 0, highlights: [] },
  { id: '11', title: 'Internet of Things (IoT) & Jaringan Sensor', author: 'Dr. Citra D.', coverImage: 'https://images.pexels.com/photos/4218883/pexels-photo-4218883.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Menghubungkan perangkat fisik ke internet dan mengelola data dari sensor.', year: 2023, field: 'Jaringan', currentPage: 0, highlights: [] },
  { id: '12', title: 'Arsitektur Mikrokontroler ARM', author: 'Dr. Budi H.', coverImage: 'https://images.pexels.com/photos/163073/raspberry-pi-computer-linux-163073.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Pemahaman mendalam tentang arsitektur prosesor ARM untuk sistem tertanam.', year: 2022, field: 'Tertanam', currentPage: 0, highlights: [] },
  { id: '13', title: 'Pengenalan Kriptografi', author: 'Dr. Rini S.', coverImage: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Konsep dasar dan algoritma dalam kriptografi modern untuk keamanan data.', year: 2023, field: 'Jaringan', currentPage: 0, highlights: [] },
  { id: '14', title: 'Robotika dan Sistem Cerdas', author: 'Prof. Agus H.', coverImage: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Prinsip desain, kontrol, dan aplikasi robot cerdas dalam industri dan kehidupan sehari-hari.', year: 2022, field: 'Tertanam', currentPage: 0, highlights: [] },
  { id: '15', title: 'Analisis Pola & Pengenalan Objek', author: 'Dr. Maya L.', coverImage: 'https://images.pexels.com/photos/7667733/pexels-photo-7667733.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Teknik statistik dan machine learning untuk mengenali pola dan objek dalam data visual.', year: 2024, field: 'Citra', currentPage: 0, highlights: [] },
  { id: '16', title: 'Jaringan Komputer Lanjutan', author: 'Prof. Hendra K.', coverImage: 'https://images.pexels.com/photos/2089366/pexels-photo-2089366.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Membahas topik lanjutan seperti SDN, NFV, dan jaringan optik.', year: 2023, field: 'Jaringan', currentPage: 0, highlights: [] },
  { id: '17', title: 'Sistem Operasi untuk Embedded Devices', author: 'Dr. Iwan P.', coverImage: 'https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Kustomisasi dan optimisasi sistem operasi untuk perangkat dengan sumber daya terbatas.', year: 2021, field: 'Tertanam', currentPage: 0, highlights: [] },
  { id: '18', title: 'Computer Vision for Autonomous Vehicles', author: 'Dr. Dian A.', coverImage: 'https://images.pexels.com/photos/14145958/pexels-photo-14145958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', description: 'Aplikasi visi komputer untuk navigasi, deteksi objek, dan pemahaman lingkungan pada mobil otonom.', year: 2024, field: 'Citra', currentPage: 0, highlights: [] },
];


const MOCK_USERS: User[] = [
    {
        name: 'Almirah Callysta',
        email: 'user@example.com',
        password: 'password123',
        phone: '081234567890',
        nim: '2206123456',
        profilePicture: 'https://i.pravatar.cc/150?u=user@example.com',
        isAdmin: false,
    },
    {
        name: 'Admin Pacil',
        email: 'admin@example.com',
        password: 'admin123',
        phone: '089876543210',
        nim: '1234567890',
        profilePicture: 'https://i.pravatar.cc/150?u=admin@example.com',
        isAdmin: true,
    },
    {
        name: 'Namica',
        email: 'namica@gmail.com',
        password: 'A',
        phone: '081122334455',
        nim: '123123123',
        profilePicture: 'https://i.pravatar.cc/150?u=namica@gmail.com',
        isAdmin: false,
    }
];

const MainApp: React.FC<{ currentUser: User, setCurrentUser: (u: User | null) => void, users: User[], setUsers: React.Dispatch<React.SetStateAction<User[]>> }> = ({ currentUser, setCurrentUser, users, setUsers }) => {
    // UI State
    const [view, setView] = useState<View>('rak');
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [readingBook, setReadingBook] = useState<Book | null>(null);
    const [selectedFolder, setSelectedFolder] = useState<Folder | null>(null);
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Data State
    const [allBooks, setAllBooks] = useState<Book[]>(MOCK_BOOKS);
    const [userBooks, setUserBooks] = useState<Book[]>([]); // Downloaded books
    const [folders, setFolders] = useState<Folder[]>([]);
    
    // Search & Filter State
    const [searchTerm, setSearchTerm] = useState('');
    const [filterOptions, setFilterOptions] = useState<FilterOptions>({
        from: '',
        to: '',
        fields: { citra: false, jaringan: false, tertanam: false },
    });
    const [activeFilters, setActiveFilters] = useState<FilterOptions | null>(null);

    // Modals & Notifications
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [confirmation, setConfirmation] = useState<{ isOpen: boolean; title: string; message: string; onConfirm: () => void; confirmText?: string; isAlert?: boolean; } | null>(null);
    const [addToBagModalBook, setAddToBagModalBook] = useState<Book | null>(null);
    const [isCreateFolderModalOpen, setCreateFolderModalOpen] = useState(false);

    // Reading Preferences
    const [readingPrefs, setReadingPrefs] = useState<ReadingPreferences>({ fontSize: 16, fontFamily: 'sans' });
    
    const { t } = useLocalization();

    const handleLogout = () => {
        setConfirmation({
            isOpen: true,
            title: 'Konfirmasi Keluar',
            message: 'Anda yakin ingin keluar dari akun Anda?',
            confirmText: 'Keluar',
            onConfirm: () => setCurrentUser(null),
        });
    };
    
    const handleSaveUser = (updatedUser: User) => {
        setUsers(prevUsers => prevUsers.map(u => u.email === currentUser?.email ? updatedUser : u));
        setCurrentUser(updatedUser);
        addNotification('success', 'Profil berhasil diperbarui.');
    };

    const addNotification = (type: Notification['type'], messageKey: string, params: Record<string, string> = {}) => {
        let message = messageKey; // In a real app, use a translation function here
        Object.keys(params).forEach(key => {
            message = message.replace(`{${key}}`, params[key]);
        });
        
        const newNotification: Notification = {
            id: `notif-${Date.now()}`,
            type,
            message,
            timestamp: Date.now(),
            isRead: false
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const handleDownloadBook = (bookToDownload: Book) => {
        if (userBooks.some(b => b.id === bookToDownload.id)) return; // Already downloaded
        setConfirmation({
            isOpen: true,
            title: 'Konfirmasi Unduh',
            message: `Anda yakin ingin mengunduh buku "${bookToDownload.title}"?`,
            confirmText: 'Unduh',
            onConfirm: () => {
                setUserBooks(prev => [...prev, bookToDownload]);
                addNotification('success', `Buku "${bookToDownload.title}" berhasil diunduh.`);
            }
        });
    };

    const handleDeleteBook = (bookId: string) => {
        const book = userBooks.find(b => b.id === bookId);
        const title = book ? book.title : 'ini';
        setConfirmation({
            isOpen: true,
            title: t('punyaku_delete_confirm_title'),
            message: t('punyaku_delete_confirm_message').replace('{title}', title),
            confirmText: t('punyaku_delete_button'),
            onConfirm: () => {
                setUserBooks(prev => prev.filter(b => b.id !== bookId));
            }
        });
    };
    
    const handleSelectBook = (book: Book) => {
        setSelectedBook(book);
    };
    
    const handleBackFromDetail = () => {
        setSelectedBook(null);
    };

    const handleStartReading = (book: Book) => {
        setReadingBook(book);
    };

    const handleStopReading = () => {
        setReadingBook(null);
        setSelectedBook(null); // Go back to shelf
    };

    const handleSaveProgress = (bookId: string, page: number) => {
        setAllBooks(prev => prev.map(b => b.id === bookId ? { ...b, currentPage: page } : b));
        setUserBooks(prev => prev.map(b => b.id === bookId ? { ...b, currentPage: page } : b));
    };

    const handleAddHighlight = (bookId: string, highlight: Highlight) => {
        const updateBook = (b: Book) => b.id === bookId ? { ...b, highlights: [...(b.highlights || []), highlight] } : b;
        setAllBooks(prev => prev.map(updateBook));
        setUserBooks(prev => prev.map(updateBook));
        if (readingBook?.id === bookId) {
            setReadingBook(prev => prev ? updateBook(prev) : null);
        }
    };
    
    const handleUpdateHighlights = (bookId: string, highlights: Highlight[]) => {
        const updateBook = (b: Book) => b.id === bookId ? { ...b, highlights } : b;
        setAllBooks(prev => prev.map(updateBook));
        setUserBooks(prev => prev.map(updateBook));
        if (readingBook?.id === bookId) {
            setReadingBook(prev => prev ? updateBook(prev) : null);
        }
    };


    const handleAddToBag = (book: Book) => {
        setAddToBagModalBook(book);
    };

    const handleCreateFolder = (folderName: string) => {
        const newFolder: Folder = { id: `folder-${Date.now()}`, name: folderName, books: [] };
        setFolders(prev => [...prev, newFolder]);
        setCreateFolderModalOpen(false);
        addNotification('success', `Folder "${folderName}" berhasil dibuat.`);
        
        // Interactive Dialog for feedback
        setConfirmation({
            isOpen: true,
            title: "Berhasil",
            message: "Folder Berhasil Dibuat",
            confirmText: "OK",
            onConfirm: () => {},
            isAlert: true
        });

        if (addToBagModalBook) {
            handleAddToFolder(addToBagModalBook, newFolder.id);
        }
    };
    
    const handleAddToFolder = (book: Book, folderId: string) => {
        let added = false;
        setFolders(prev => prev.map(f => {
            if (f.id === folderId && !f.books.some(b => b.id === book.id)) {
                added = true;
                return { ...f, books: [...f.books, book] };
            }
            return f;
        }));
        setAddToBagModalBook(null);
        const folder = folders.find(f => f.id === folderId);
        if (folder && added) {
            addNotification('success', `Buku "${book.title}" ditambahkan ke folder "${folder.name}".`);
            // Interactive Dialog for feedback
            setConfirmation({
                isOpen: true,
                title: "Berhasil",
                message: "Buku Telah Ditambahkan di Tas",
                confirmText: "OK",
                onConfirm: () => {},
                isAlert: true
            });
        }
    };
    
    const handleDeleteFolder = (folderId: string) => {
        const folder = folders.find(f => f.id === folderId);
        if (!folder) return;

        setConfirmation({
            isOpen: true,
            title: "Hapus Folder",
            message: `Anda yakin ingin menghapus folder "${folder.name}"?`,
            confirmText: 'Hapus',
            onConfirm: () => {
                setFolders(prev => prev.filter(f => f.id !== folderId));
                if (selectedFolder?.id === folderId) {
                    setSelectedFolder(null);
                }
            }
        });
    };
    
    const handleRenameFolder = (folderId: string, newName: string) => {
        setFolders(prev => prev.map(f => f.id === folderId ? { ...f, name: newName } : f));
        if (selectedFolder?.id === folderId) {
            setSelectedFolder(prev => prev ? { ...prev, name: newName } : null);
        }
    };

    const handleDeleteBookFromFolder = (bookId: string, folderId: string) => {
        setFolders(prev => prev.map(f => {
            if (f.id === folderId) {
                return { ...f, books: f.books.filter(b => b.id !== bookId) };
            }
            return f;
        }));
        if(selectedFolder?.id === folderId) {
            setSelectedFolder(prev => prev ? { ...prev, books: prev.books.filter(b => b.id !== bookId) } : null);
        }
    };
    
    const handleAddNewBook = (book: Omit<Book, 'id'>) => {
        const newBook: Book = { ...book, id: `book-${Date.now()}` };
        setAllBooks(prev => [newBook, ...prev]);
        addNotification('update', `Buku baru "${book.title}" telah ditambahkan!`);
    };

    const filteredAndSearchedBooks = useMemo(() => {
        let books = allBooks;
        if (searchTerm) {
            books = books.filter(b => 
                b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                b.author.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        return books;
    }, [allBooks, searchTerm]);
    
    const filteredResults = useMemo(() => {
        if (!activeFilters) return null;
        return allBooks.filter(book => {
            const year = book.year;
            const from = activeFilters.from ? parseInt(activeFilters.from, 10) : -Infinity;
            const to = activeFilters.to ? parseInt(activeFilters.to, 10) : Infinity;
            
            const yearMatch = year >= from && year <= to;
            if (!yearMatch) return false;

            const selectedFields = Object.entries(activeFilters.fields).filter(([,v]) => v).map(([k]) => k);
            if(selectedFields.length === 0) return true;

            const fieldMatch = selectedFields.some(field => book.field?.toLowerCase() === field);
            return fieldMatch;
        });
    }, [allBooks, activeFilters]);
    
    useEffect(() => {
        if (filterOptions.from || filterOptions.to || Object.values(filterOptions.fields).some(v => v)) {
            const timer = setTimeout(() => setActiveFilters(filterOptions), 500); // Debounce
            return () => clearTimeout(timer);
        } else {
            setActiveFilters(null);
        }
    }, [filterOptions]);

    const renderContent = () => {
        if (filteredResults) {
            return <FilterResultsView books={filteredResults} onSelectBook={handleSelectBook} onClearFilter={() => {
              setFilterOptions({ from: '', to: '', fields: { citra: false, jaringan: false, tertanam: false }});
              setActiveFilters(null);
            }} />;
        }
        if (readingBook) {
            return <ReadingView
                book={readingBook}
                onBack={handleStopReading}
                preferences={readingPrefs}
                onPreferencesChange={setReadingPrefs}
                onSaveProgress={handleSaveProgress}
                onAddHighlight={handleAddHighlight}
                onUpdateHighlights={handleUpdateHighlights}
                isDownloaded={userBooks.some(b => b.id === readingBook.id)}
                onDownload={handleDownloadBook}
                onAddToBag={handleAddToBag}
            />;
        }
        if (selectedBook) {
            return <BookDetailView
                book={selectedBook}
                onBack={handleBackFromDetail}
                isDownloaded={userBooks.some(b => b.id === selectedBook.id)}
                onStartReading={handleStartReading}
            />;
        }
        if (view === 'privasi') {
            return <PrivacyPolicyView onBack={() => setView('pengaturan')} />;
        }
        if (view === 'bag' && selectedFolder) {
            return <FolderDetailView
                folder={selectedFolder}
                onBack={() => setSelectedFolder(null)}
                onSelectBook={handleSelectBook}
                onDeleteBookFromFolder={handleDeleteBookFromFolder}
                onRenameFolder={handleRenameFolder}
                allBooks={allBooks}
                onAddBookToFolder={(book, folderId) => {
                    handleAddToFolder(book, folderId);
                    setSelectedFolder(prev => {
                        if (!prev) return null;
                        if (!prev.books.some(b => b.id === book.id)) {
                            return { ...prev, books: [...prev.books, book]};
                        }
                        return prev;
                    });
                }}
            />;
        }
        
        switch (view) {
            case 'rak':
                return <RakView
                    recommendedBooks={filteredAndSearchedBooks.slice(0, 10)}
                    newBooks={filteredAndSearchedBooks.slice(10, 20)}
                    lastReadBooks={filteredAndSearchedBooks.filter(b => b.currentPage && b.currentPage > 0).slice(0, 10)}
                    onSelectBook={handleSelectBook}
                    onAddToBag={handleAddToBag}
                    onDownload={handleDownloadBook}
                    onDeleteBook={(bookId) => {
                        setAllBooks(prev => prev.filter(b => b.id !== bookId));
                    }}
                    currentUser={currentUser}
                />;
            case 'punyaku':
                return <PunyakuView
                    books={userBooks}
                    allBooks={allBooks}
                    onSelectBook={handleSelectBook}
                    onDeleteBook={handleDeleteBook}
                    onDownloadBook={(book) => {
                         setUserBooks(prev => [...prev, book]);
                         addNotification('success', `Buku "${book.title}" berhasil diunduh.`);
                    }}
                />;
            case 'pengaturan':
                return <PengaturanView 
                            user={currentUser!} 
                            onSaveUser={handleSaveUser} 
                            onNavigateToPrivacy={() => setView('privasi')}
                            setConfirmation={setConfirmation}
                        />;
            case 'bantuan':
                return <BantuanView onBack={() => setView('pengaturan')} />;
            case 'admin':
                return <AdminView onAddNewBook={handleAddNewBook} setView={setView} />;
            case 'bag':
                return <BagView
                    folders={folders}
                    onSelectFolder={setSelectedFolder}
                    onCreateFolder={() => setCreateFolderModalOpen(true)}
                    onDeleteFolder={handleDeleteFolder}
                />;
            default:
                return null;
        }
    };

    return (
        <div className="flex h-screen font-sans">
            <Sidebar 
                view={view} 
                setView={setView} 
                onLogout={handleLogout} 
                currentUser={currentUser}
                isCollapsed={isSidebarCollapsed}
                setCollapsed={setSidebarCollapsed}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                {!readingBook && (
                        <Header
                        isMenuOpen={isMenuOpen}
                        setMenuOpen={setMenuOpen}
                        view={view}
                        setView={setView}
                        onLogout={handleLogout}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        filterOptions={filterOptions}
                        setFilterOptions={setFilterOptions}
                        notifications={notifications}
                        onMarkNotificationAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))}
                        onMarkAllNotificationsAsRead={() => setNotifications(prev => prev.map(n => ({...n, isRead: true})))}
                        onClearAllNotifications={() => setNotifications([])}
                        currentUser={currentUser}
                    />
                )}
                <main className="flex-1 overflow-x-hidden overflow-y-auto">
                    {renderContent()}
                </main>
            </div>

            {confirmation?.isOpen && (
                <ConfirmationModal {...confirmation} onClose={() => setConfirmation(null)} />
            )}

            {addToBagModalBook && (
                <AddToBagModal 
                    book={addToBagModalBook}
                    folders={folders}
                    onClose={() => setAddToBagModalBook(null)}
                    onAddToFolder={handleAddToFolder}
                    onCreateFolder={() => {
                        setCreateFolderModalOpen(true);
                    }}
                />
            )}
            
            {isCreateFolderModalOpen && (
                <CreateFolderModal
                    onClose={() => setCreateFolderModalOpen(false)}
                    onCreate={handleCreateFolder}
                />
            )}
        </div>
    );
};

const App: React.FC = () => {
    // Authentication State
    const [users, setUsers] = useState<User[]>(MOCK_USERS);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [authView, setAuthView] = useState<'login' | 'signup'>('login');
    
    const handleLogin = (email: string, password: string): boolean => {
        let user = users.find(u => u.email === email && u.password === password);

        // Special admin login logic
        if (!user && email.endsWith('@admin.sk') && password === 'admin') {
            user = {
                name: 'Admin',
                email: email,
                password: 'admin',
                phone: '',
                nim: '',
                profilePicture: '',
                isAdmin: true,
            };
        }

        if (user) {
            setCurrentUser(user);
            return true;
        }
        return false;
    };

    const handleSignUp = (newUser: Omit<User, 'profilePicture' | 'isAdmin'>): { success: boolean, message?: string } => {
        if (users.some(u => u.email === newUser.email)) {
            return { success: false, message: 'Email sudah terdaftar.' };
        }
        const user: User = { ...newUser, profilePicture: '', isAdmin: false };
        setUsers(prev => [...prev, user]);
        return { success: true };
    };

    if (!currentUser) {
        return (
            <ThemeProvider>
                <LocalizationProvider>
                    {authView === 'login' ? (
                        <LoginView onLogin={handleLogin} onSwitchToSignUp={() => setAuthView('signup')} />
                    ) : (
                        <SignUpView onSignUp={handleSignUp} onSignUpSuccess={() => setAuthView('login')} onSwitchToLogin={() => setAuthView('login')} />
                    )}
                </LocalizationProvider>
            </ThemeProvider>
        );
    }
    
    return (
        <ThemeProvider>
            <LocalizationProvider>
                <MainApp currentUser={currentUser} setCurrentUser={setCurrentUser} users={users} setUsers={setUsers} />
            </LocalizationProvider>
        </ThemeProvider>
    );
};

export default App;
