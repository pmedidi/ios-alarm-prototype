/**
 * Modal shown when an alarm rings - iOS-inspired design
 */

'use client';

import { Bell, Clock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface AlarmRingModalProps {
  label: string;
  time: string;
  onDismiss: () => void;
}

export function AlarmRingModal({ label, time, onDismiss }: AlarmRingModalProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Trigger animation
    setShow(true);

    // Focus the dismiss button when modal opens
    setTimeout(() => buttonRef.current?.focus(), 100);

    // Dismiss on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleDismiss = () => {
    setShow(false);
    setTimeout(onDismiss, 200);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
        show ? 'bg-black/70 backdrop-blur-md' : 'bg-black/0'
      }`}
      onClick={handleDismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="alarm-title"
    >
      <div
        className={`relative max-w-sm w-full transition-all duration-500 ease-out ${
          show
            ? 'scale-100 opacity-100 translate-y-0'
            : 'scale-95 opacity-0 translate-y-4'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glowing background effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-[32px] blur-2xl opacity-40 animate-pulse"></div>

        {/* Main card */}
        <div className="relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-[32px] shadow-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
          {/* Header gradient */}
          <div className="h-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500"></div>

          <div className="p-8">
            {/* Icon with pulse animation */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg ring-4 ring-white/20 dark:ring-gray-800/20">
                  <Bell className="w-12 h-12 text-white animate-swing" />
                </div>
              </div>
            </div>

            {/* Alarm info */}
            <div className="text-center space-y-4 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Alarm</span>
              </div>

              <h2
                id="alarm-title"
                className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight"
              >
                {label}
              </h2>

              <div className="flex items-baseline justify-center gap-1">
                <p className="text-6xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 dark:from-orange-400 dark:via-red-400 dark:to-pink-400 bg-clip-text text-transparent">
                  {time}
                </p>
              </div>
            </div>

            {/* Action button */}
            <button
              ref={buttonRef}
              onClick={handleDismiss}
              className="w-full relative group overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-[2px] shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98]"
            >
              <div className="relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-2xl px-8 py-4">
                <span className="relative z-10 text-white text-lg font-semibold">
                  Stop
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
