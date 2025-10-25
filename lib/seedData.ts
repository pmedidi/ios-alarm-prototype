/**
 * Seed data generator for demo purposes
 */

import type { Alarm } from './types';
import { formatDateISO, getNextTuesday, addDays } from './date';

/**
 * Generate demo alarms for testing
 */
export function generateSeedAlarms(): Alarm[] {
  const today = new Date();
  const nextTuesday = getNextTuesday();
  const twoDaysOut = addDays(today, 2);

  return [
    {
      id: 'seed-baseline-1',
      label: 'Gym',
      time: '07:00',
      repeat: 'daily',
      enabled: true,
      variant: 'baseline',
    },
    {
      id: 'seed-calendar-1',
      label: 'Flight',
      dateISO: formatDateISO(nextTuesday),
      time: '06:30',
      repeat: 'once',
      enabled: true,
      variant: 'calendar',
    },
    {
      id: 'seed-smart-1',
      label: 'Exam Reminder',
      time: '08:00',
      repeat: 'once',
      autoDisable: true,
      enabled: true,
      variant: 'smart',
    },
    {
      id: 'seed-hybrid-1',
      label: 'Dentist',
      dateISO: formatDateISO(twoDaysOut),
      time: '09:15',
      repeat: 'once',
      autoDisable: true,
      enabled: true,
      variant: 'hybrid',
    },
  ];
}
