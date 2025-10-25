/**
 * Help panel with testing tasks
 */

'use client';

import { X, CheckSquare } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface HelpSheetProps {
  onClose: () => void;
}

const testingTasks = [
  'Set a daily 7:00 AM alarm (Baseline)',
  'Set a one-time alarm for next Tuesday at 6:30 AM (Calendar/Hybrid)',
  'Let an alarm ring and verify auto-disable feedback (Smart/Hybrid)',
];

export function HelpSheet({ onClose }: HelpSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Focus the close button when sheet opens
    const closeButton = sheetRef.current?.querySelector('button');
    closeButton?.focus();

    // Close on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-title"
    >
      <div
        ref={sheetRef}
        className="bg-white dark:bg-gray-900 rounded-t-2xl sm:rounded-2xl shadow-2xl p-6 w-full sm:max-w-md sm:mr-4 animate-in slide-in-from-bottom sm:slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <h2
            id="help-title"
            className="text-xl font-bold text-gray-900 dark:text-gray-100"
          >
            Testing Tasks
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close help panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Try these tasks to test the alarm variants:
          </p>

          <ul className="space-y-3">
            {testingTasks.map((task, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckSquare className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {task}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Demo Tips:
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>• Click &ldquo;Seed Demo Data&rdquo; to load example alarms</li>
              <li>• Use Time Speed 60x to see alarms ring quickly</li>
              <li>• Toggle alarms on/off with the large switch</li>
              <li>• Smart/Hybrid alarms auto-disable after ringing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
