/**
 * Alarm creation and editing form
 */

'use client';

import { useEffect, useRef, useState } from 'react';
import type { Alarm, AlarmVariant } from '@/lib/types';
import { getCurrentDate, getCurrentTime } from '@/lib/date';
import clsx from 'clsx';

interface AlarmFormProps {
  alarm?: Alarm;
  variant: AlarmVariant;
  onSave: (alarm: Alarm) => void;
  onCancel: () => void;
}

export function AlarmForm({ alarm, variant, onSave, onCancel }: AlarmFormProps) {
  const [label, setLabel] = useState(alarm?.label || '');
  const [time, setTime] = useState(alarm?.time || getCurrentTime());
  const [dateISO, setDateISO] = useState(alarm?.dateISO || getCurrentDate());
  const [repeat, setRepeat] = useState<'once' | 'daily'>(alarm?.repeat || getDefaultRepeat(variant));
  const [autoDisable, setAutoDisable] = useState(alarm?.autoDisable || false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const labelInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus label input when form opens
    labelInputRef.current?.focus();

    // Close on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onCancel]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!label.trim()) {
      newErrors.label = 'Label is required';
    }

    if (!time) {
      newErrors.time = 'Time is required';
    }

    if (needsDate(variant) && !dateISO) {
      newErrors.dateISO = 'Date is required';
    }

    if (needsDate(variant) && dateISO) {
      const today = getCurrentDate();
      if (dateISO < today) {
        newErrors.dateISO = 'Date must be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const alarmData: Alarm = {
      id: alarm?.id || `alarm-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      label: label.trim(),
      time,
      repeat,
      enabled: alarm?.enabled ?? true,
      variant,
      ...(needsDate(variant) && { dateISO }),
      ...(hasAutoDisable(variant) && { autoDisable }),
    };

    onSave(alarmData);
  };

  const needsDate = (v: AlarmVariant) => v === 'calendar' || v === 'hybrid';
  const hasAutoDisable = (v: AlarmVariant) => v === 'smart' || v === 'hybrid';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-md animate-in slide-in-from-bottom sm:zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2
            id="form-title"
            className="text-lg font-semibold text-gray-900 dark:text-gray-100"
          >
            {alarm ? 'Edit Alarm' : 'Add Alarm'}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="alarm-form"
              className="px-3 py-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              Save
            </button>
          </div>
        </div>

        {/* Form */}
        <form id="alarm-form" onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Label */}
          <div>
            <label
              htmlFor="alarm-label"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Label
            </label>
            <input
              ref={labelInputRef}
              id="alarm-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., Wake up"
              className={clsx(
                'w-full rounded-lg border px-3 py-2 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors',
                errors.label
                  ? 'border-red-300 dark:border-red-600'
                  : 'border-gray-300 dark:border-gray-600'
              )}
              aria-invalid={!!errors.label}
              aria-describedby={errors.label ? 'label-error' : undefined}
            />
            {errors.label && (
              <p id="label-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.label}
              </p>
            )}
          </div>

          {/* Date (Calendar & Hybrid only) */}
          {needsDate(variant) && (
            <div>
              <label
                htmlFor="alarm-date"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Date
              </label>
              <input
                id="alarm-date"
                type="date"
                value={dateISO}
                onChange={(e) => setDateISO(e.target.value)}
                className={clsx(
                  'w-full rounded-lg border px-3 py-2 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors',
                  errors.dateISO
                    ? 'border-red-300 dark:border-red-600'
                    : 'border-gray-300 dark:border-gray-600'
                )}
                aria-invalid={!!errors.dateISO}
                aria-describedby={errors.dateISO ? 'date-error' : undefined}
              />
              {errors.dateISO && (
                <p id="date-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.dateISO}
                </p>
              )}
            </div>
          )}

          {/* Time */}
          <div>
            <label
              htmlFor="alarm-time"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Time
            </label>
            <input
              id="alarm-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={clsx(
                'w-full rounded-lg border px-3 py-2 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors',
                errors.time
                  ? 'border-red-300 dark:border-red-600'
                  : 'border-gray-300 dark:border-gray-600'
              )}
              aria-invalid={!!errors.time}
              aria-describedby={errors.time ? 'time-error' : undefined}
            />
            {errors.time && (
              <p id="time-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.time}
              </p>
            )}
          </div>

          {/* Repeat (Baseline: daily only; Smart: show option; Calendar/Hybrid: once only) */}
          {variant === 'smart' && (
            <div>
              <label
                htmlFor="alarm-repeat"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Repeat
              </label>
              <select
                id="alarm-repeat"
                value={repeat}
                onChange={(e) => setRepeat(e.target.value as 'once' | 'daily')}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                <option value="once">Once</option>
                <option value="daily">Daily</option>
              </select>
            </div>
          )}

          {/* Auto-disable (Smart & Hybrid only) */}
          {hasAutoDisable(variant) && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <input
                id="alarm-auto-disable"
                type="checkbox"
                checked={autoDisable}
                onChange={(e) => setAutoDisable(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex-1">
                <label
                  htmlFor="alarm-auto-disable"
                  className="block text-sm font-medium text-gray-900 dark:text-gray-100 cursor-pointer"
                >
                  Auto-disable after ringing
                </label>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  Turns off automatically after it rings once
                </p>
              </div>
            </div>
          )}

          {/* Info text for Baseline */}
          {variant === 'baseline' && (
            <p className="text-sm text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg">
              Baseline alarms repeat daily and stay enabled after ringing.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

function getDefaultRepeat(variant: AlarmVariant): 'once' | 'daily' {
  return variant === 'baseline' ? 'daily' : 'once';
}
