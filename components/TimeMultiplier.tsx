/**
 * Time multiplier control for demo acceleration
 */

'use client';

import { Clock } from 'lucide-react';
import type { TimeMultiplier } from '@/lib/types';

interface TimeMultiplierProps {
  value: TimeMultiplier;
  onChange: (value: TimeMultiplier) => void;
}

const multipliers: TimeMultiplier[] = [1, 10, 60];

export function TimeMultiplierControl({ value, onChange }: TimeMultiplierProps) {
  return (
    <div className="flex items-center gap-2">
      <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      <label htmlFor="time-multiplier" className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Speed:
      </label>
      <select
        id="time-multiplier"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as TimeMultiplier)}
        className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        {multipliers.map((m) => (
          <option key={m} value={m}>
            {m}x
          </option>
        ))}
      </select>
    </div>
  );
}
