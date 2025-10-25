/**
 * Notification banner / toast component
 */

'use client';

import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import clsx from 'clsx';

interface BannerProps {
  message: string;
  type?: 'info' | 'success' | 'warning';
  duration?: number;
  onClose: () => void;
}

export function Banner({
  message,
  type = 'info',
  duration = 5000,
  onClose,
}: BannerProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300); // Wait for fade out animation
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(
        'fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4',
        'transform transition-all duration-300',
        visible ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
      )}
    >
      <div
        className={clsx(
          'rounded-lg shadow-lg p-4 flex items-start gap-3',
          'border backdrop-blur-sm',
          {
            'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800':
              type === 'info',
            'bg-green-50 dark:bg-green-950/50 border-green-200 dark:border-green-800':
              type === 'success',
            'bg-orange-50 dark:bg-orange-950/50 border-orange-200 dark:border-orange-800':
              type === 'warning',
          }
        )}
      >
        <p
          className={clsx('flex-1 text-sm font-medium', {
            'text-blue-900 dark:text-blue-100': type === 'info',
            'text-green-900 dark:text-green-100': type === 'success',
            'text-orange-900 dark:text-orange-100': type === 'warning',
          })}
        >
          {message}
        </p>
        <button
          onClick={handleClose}
          className={clsx(
            'flex-shrink-0 rounded p-1 transition-colors',
            'hover:bg-black/5 dark:hover:bg-white/5',
            {
              'text-blue-600 dark:text-blue-400': type === 'info',
              'text-green-600 dark:text-green-400': type === 'success',
              'text-orange-600 dark:text-orange-400': type === 'warning',
            }
          )}
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
