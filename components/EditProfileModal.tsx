import React, { useState, useRef } from 'react';
import { User } from '../types';
import { UserIcon, CameraIcon, CloseIcon, EyeIcon, EyeSlashIcon } from './icons';
import { useLocalization } from '../contexts/LocalizationContext';

interface EditProfileModalProps {
  user: User;
  onClose: () => void;
  onSave: (updatedUser: User) => void;
  setConfirmation: (confirmation: {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    confirmText?: string;
  } | null) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ user, onClose, onSave, setConfirmation }) => {
  const [formData, setFormData] = useState<User>(user);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useLocalization();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData(prev => ({ ...prev, profilePicture: event.target!.result as string }));
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const handleSave = () => {
    setPasswordError('');
    let userToSave = { ...formData };

    if (newPassword) {
      if (newPassword !== confirmPassword) {
        setPasswordError(t('signup_error_password_mismatch'));
        return;
      }
      userToSave.password = newPassword;
    }

    setConfirmation({
        isOpen: true,
        title: t('dialog_edit_profile_title'),
        message: t('dialog_edit_profile_message'),
        confirmText: t('edit_profile_save'),
        onConfirm: () => {
            onSave(userToSave);
        }
    });
  };

  const inputClass = "block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-primary-500 focus:border-primary-500";
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300";

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-sm flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
          <h2 id="modal-title" className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('edit_profile_title')}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <CloseIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                {formData.profilePicture ? (
                  <img
                    src={formData.profilePicture}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-secondary-100 dark:bg-secondary-500/20 flex items-center justify-center">
                    <UserIcon className="w-12 h-12 text-secondary-500 dark:text-secondary-400" />
                  </div>
                )}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 bg-white dark:bg-gray-700 p-2 rounded-full shadow-md hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  aria-label={t('edit_profile_change_photo_aria')}
                >
                  <CameraIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="name" className={labelClass}>{t('edit_profile_name')}</label>
              <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={`${inputClass} mt-1`} />
            </div>

            <div>
              <label htmlFor="nim" className={labelClass}>{t('edit_profile_nim')}</label>
              <input type="text" name="nim" id="nim" value={formData.nim} onChange={handleChange} className={`${inputClass} mt-1`} />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>{t('edit_profile_email')}</label>
              <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={`${inputClass} mt-1`} />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>{t('edit_profile_phone')}</label>
              <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className={`${inputClass} mt-1`} />
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t('edit_profile_change_password')}</p>
              <div className="space-y-4">
                <div>
                  <label htmlFor="newPassword" className={labelClass}>{t('edit_profile_new_password')}</label>
                  <div className="relative mt-1">
                    <input type={showNewPassword ? 'text' : 'password'} id="newPassword" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputClass} />
                    <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
                      {showNewPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className={labelClass}>{t('edit_profile_confirm_new_password')}</label>
                   <div className="relative mt-1">
                    <input type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
                      {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                    </button>
                  </div>
                  {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer (Actions) */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-600 border border-transparent rounded-md hover:bg-gray-200 dark:hover:bg-gray-500"
          >
            {t('edit_profile_cancel')}
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md shadow-sm hover:bg-primary-700"
          >
            {t('edit_profile_save')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;