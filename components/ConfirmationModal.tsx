import React from 'react';
import { CloseIcon, QuestionMarkCircleIcon, CheckIcon } from './icons';
import { useLocalization } from '../contexts/LocalizationContext';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isAlert?: boolean;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText,
  isAlert = false,
}) => {
  const { t } = useLocalization();
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
      aria-labelledby="confirmation-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md animate-fade-in-down">
        <div className="flex items-start p-6">
          <div className={`flex-shrink-0 p-3 rounded-full mr-4 ${isAlert ? 'bg-green-100 dark:bg-green-500/20' : 'bg-secondary-100 dark:bg-secondary-500/20'}`}>
            {isAlert ? (
                 <CheckIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
            ) : (
                 <QuestionMarkCircleIcon className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
            )}
          </div>
          <div className="flex-grow">
            <h3 id="confirmation-modal-title" className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {title}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {message}
            </p>
          </div>
          <button onClick={onClose} className="ml-4 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <CloseIcon className="w-5 h-5 text-gray-500 dark:text-gray-300" />
          </button>
        </div>
        <div className="flex justify-end space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-b-lg">
          {!isAlert && (
              <button
                onClick={onClose}
                type="button"
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                {cancelText || t('dialog_cancel')}
              </button>
          )}
          <button
            onClick={handleConfirm}
            type="button"
            className="px-4 py-2 text-sm font-bold text-white bg-primary-600 border border-transparent rounded-md shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            {confirmText || t('dialog_confirm')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;