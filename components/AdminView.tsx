import React, { useState, useRef } from 'react';
import { Book, View } from '../types';
import { DocumentPlusIcon, CloudUploadIcon, CheckIcon } from './icons';

interface AdminViewProps {
  onAddNewBook: (book: Omit<Book, 'id'>) => void;
  setView: (view: View) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onAddNewBook, setView }) => {
  const initialFormState = {
    title: '',
    author: '',
    year: '',
    field: 'Citra' as Book['field'],
    coverImage: '',
    description: '',
  };
  
  const [formData, setFormData] = useState(initialFormState);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBook: Omit<Book, 'id'> = {
      ...formData,
      year: formData.year ? parseInt(formData.year, 10) : new Date().getFullYear(),
      field: formData.field || 'Citra',
    };

    onAddNewBook(newBook);
    setView('rak');
  };

  const inputClass = "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-primary-500 focus:border-primary-500";
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center mb-2">
        <DocumentPlusIcon className="w-8 h-8 text-primary-600 dark:text-primary-500 mr-3" />
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Tambah Buku Baru</h2>
      </div>
      <p className="text-gray-500 dark:text-gray-400 mb-8 ml-11">Kelola koleksi buku aplikasi.</p>

      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className={labelClass}>Judul</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className={inputClass} />
          </div>

          <div>
            <label htmlFor="author" className={labelClass}>Penulis</label>
            <input type="text" id="author" name="author" value={formData.author} onChange={handleChange} className={inputClass} />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label htmlFor="year" className={labelClass}>Tahun Terbit</label>
                <input type="number" id="year" name="year" value={formData.year} onChange={handleChange} className={inputClass} />
            </div>
            <div>
                <label htmlFor="field" className={labelClass}>Bidang</label>
                <select id="field" name="field" value={formData.field} onChange={handleChange} className={inputClass}>
                    <option value="Citra">Citra</option>
                    <option value="Jaringan">Jaringan</option>
                    <option value="Tertanam">Tertanam</option>
                </select>
            </div>
          </div>

          <div>
            <label htmlFor="coverImage" className={labelClass}>URL Gambar Sampul</label>
            <input type="url" id="coverImage" name="coverImage" value={formData.coverImage} onChange={handleChange} className={inputClass} placeholder="https://..."/>
          </div>
          
          <div>
            <label htmlFor="description" className={labelClass}>Deskripsi</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} className={inputClass} />
          </div>
          
          <div>
            <label className={labelClass}>Upload File Buku</label>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`mt-2 flex justify-center items-center flex-col px-6 pt-5 pb-6 border-2 rounded-md transition-colors duration-300
                ${isDragging 
                  ? 'border-primary-400 bg-primary-50 dark:bg-primary-500/10' 
                  : 'border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50'}
              `}
            >
              <div className="text-center">
                {file ? (
                  <>
                    <CheckIcon className="mx-auto h-12 w-12 text-green-500" />
                    <p className="mt-2 font-semibold text-gray-700 dark:text-gray-200">File Terpilih:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{file.name}</p>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="mt-4 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
                    >
                      Hapus file
                    </button>
                  </>
                ) : (
                  <>
                    <CloudUploadIcon className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                    <p className="mt-5 text-sm font-semibold text-gray-600 dark:text-gray-300">
                        Drag & Drop to Upload File
                    </p>
                    <p className="text-xs font-semibold my-1 text-gray-500 dark:text-gray-400">OR</p>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-2 px-4 py-1.5 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-md shadow-sm hover:bg-gray-300 dark:hover:bg-gray-500"
                    >
                        Browse File
                    </button>
                  </>
                )}
              </div>
              <input ref={fileInputRef} type="file" id="file-upload" name="file-upload" className="hidden" onChange={handleFileSelect} />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              Simpan Buku
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminView;