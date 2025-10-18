export interface Highlight {
  id: string;
  start: number; // Character index of the start of the highlight in the full text
  end: number;   // Character index of the end of the highlight in the full text
  text: string;  // The actual selected text
  color: string; // Tailwind CSS background color class e.g., 'bg-yellow-300'
}

export interface Book {
  id:string;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  year: number;
  field?: 'Citra' | 'Jaringan' | 'Tertanam';
  currentPage?: number; // Page number
  highlights?: Highlight[];
}

export interface User {
  name: string;
  email: string;
  password?: string;
  phone: string;
  nim: string;
  profilePicture: string; // URL to the image
  isAdmin?: boolean;
}

export type View = 'rak' | 'punyaku' | 'pengaturan' | 'privasi' | 'bantuan' | 'bag' | 'admin';

export interface FilterOptions {
  from: string;
  to: string;
  fields: {
    citra: boolean;
    jaringan: boolean;
    tertanam: boolean;
  };
}

export interface Notification {
  id: string;
  type: 'success' | 'update' | 'security';
  message: string;
  timestamp: number;
  isRead: boolean;
}

export interface Folder {
    id: string;
    name: string;
    books: Book[];
}

export interface ReadingPreferences {
  fontSize: number;
  fontFamily: 'serif' | 'sans';
}