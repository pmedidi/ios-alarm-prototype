/**
 * Alarm list component with toggle, edit, and delete actions
 */

'use client';

import { Plus, Edit, Trash2, Calendar } from 'lucide-react';
import type { Alarm, AlarmVariant } from '@/lib/types';
import { formatTime12h, formatDateChip } from '@/lib/date';
import clsx from 'clsx';

interface AlarmListProps {
  alarms: Alarm[];
  variant: AlarmVariant;
  onToggle: (id: string) => void;
  onEdit: (alarm: Alarm) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function AlarmList({
  alarms,
  variant,
  onToggle,
  onEdit,
  onDelete,
  onAdd,
}: AlarmListProps) {
  const filteredAlarms = alarms.filter((a) => a.variant === variant);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            {getVariantTitle(variant)}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {getVariantDescription(variant)}
          </p>
        </div>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Add new alarm"
        >
          <Plus className="w-5 h-5" />
          <span>Add</span>
        </button>
      </div>

      {/* Alarms */}
      {filteredAlarms.length === 0 ? (
        <div className="text-center py-16 px-4">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <Plus className="w-10 h-10 text-gray-400 dark:text-gray-600" />
          </div>
          <p className="text-gray-500 dark:text-gray-400 mb-4 text-lg font-medium">
            No alarms yet
          </p>
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add your first alarm
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAlarms.map((alarm) => (
            <AlarmCard
              key={alarm.id}
              alarm={alarm}
              onToggle={() => onToggle(alarm.id)}
              onEdit={() => onEdit(alarm)}
              onDelete={() => onDelete(alarm.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface AlarmCardProps {
  alarm: Alarm;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function AlarmCard({ alarm, onToggle, onEdit, onDelete }: AlarmCardProps) {
  return (
    <div
      className={clsx(
        'group relative rounded-2xl border transition-all duration-300 overflow-hidden',
        alarm.enabled
          ? 'bg-white dark:bg-gray-800 border-gray-200/60 dark:border-gray-700/60 shadow-sm hover:shadow-md'
          : 'bg-gray-50/50 dark:bg-gray-900/50 border-gray-200/40 dark:border-gray-800/40 opacity-60'
      )}
    >
      {/* Subtle gradient background */}
      {alarm.enabled && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 dark:from-blue-950/10 dark:via-transparent dark:to-purple-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      )}

      <div className="relative p-5">
        <div className="flex items-start gap-4">
          {/* iOS-style Toggle Switch */}
          <button
            onClick={onToggle}
            role="switch"
            aria-checked={alarm.enabled}
            aria-label={`Toggle ${alarm.label} alarm`}
            className={clsx(
              'relative flex-shrink-0 w-[52px] h-[31px] rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 active:scale-95',
              alarm.enabled
                ? 'bg-green-500 dark:bg-green-600 focus:ring-green-500'
                : 'bg-gray-300 dark:bg-gray-600 focus:ring-gray-400'
            )}
          >
            <span
              className={clsx(
                'absolute top-[2px] w-[27px] h-[27px] rounded-full bg-white shadow-lg transition-all duration-300 ease-in-out',
                alarm.enabled ? 'left-[23px]' : 'left-[2px]'
              )}
            />
          </button>

          {/* Alarm Info */}
          <div className="flex-1 min-w-0">
            {/* Label and badges */}
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
                {alarm.label}
              </h3>
              {alarm.autoDisable && (
                <span className="inline-flex items-center text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/40 px-2 py-1 rounded-full">
                  Auto
                </span>
              )}
            </div>

            {/* Time display */}
            <div className="mb-3">
              <p className={clsx(
                "text-4xl font-bold tracking-tight transition-colors",
                alarm.enabled
                  ? "text-gray-900 dark:text-white"
                  : "text-gray-400 dark:text-gray-600"
              )}>
                {formatTime12h(alarm.time)}
              </p>
            </div>

            {/* Metadata badges */}
            <div className="flex items-center gap-2 flex-wrap">
              {alarm.dateISO && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/60 px-2.5 py-1.5 rounded-full">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDateChip(alarm.dateISO)}
                </span>
              )}
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/60 px-2.5 py-1.5 rounded-full">
                {alarm.repeat === 'daily' ? 'Daily' : 'Once'}
              </span>
              {alarm.hasRung && !alarm.enabled && (
                <span className="inline-flex items-center text-xs font-semibold text-orange-700 dark:text-orange-300 bg-orange-100 dark:bg-orange-900/40 px-2.5 py-1.5 rounded-full animate-pulse">
                  Just Rang
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-start gap-1">
            <button
              onClick={onEdit}
              className="p-2.5 rounded-xl text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 active:scale-95"
              aria-label={`Edit ${alarm.label} alarm`}
            >
              <Edit className="w-5 h-5" />
            </button>
            <button
              onClick={onDelete}
              className="p-2.5 rounded-xl text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 active:scale-95"
              aria-label={`Delete ${alarm.label} alarm`}
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function getVariantTitle(variant: AlarmVariant): string {
  switch (variant) {
    case 'baseline':
      return 'Baseline';
    case 'calendar':
      return 'Calendar Picker';
    case 'smart':
      return 'Smart Toggle';
    case 'hybrid':
      return 'Hybrid';
  }
}

function getVariantDescription(variant: AlarmVariant): string {
  switch (variant) {
    case 'baseline':
      return 'Traditional daily recurring alarms, like current iOS. Alarms stay enabled after ringing.';
    case 'calendar':
      return 'One-time, date-specific alarms. Select a specific date for your alarm.';
    case 'smart':
      return 'Alarms with optional auto-disable. Choose to automatically turn off after ringing.';
    case 'hybrid':
      return 'Combines date-specific and auto-disable features for maximum flexibility.';
  }
}
