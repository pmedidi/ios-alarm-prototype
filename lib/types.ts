/**
 * Core alarm type definitions for the iOS Clock alarm prototype
 */

export type AlarmVariant = 'baseline' | 'calendar' | 'smart' | 'hybrid';

export type Alarm = {
  id: string;
  label: string;
  dateISO?: string; // for one-time date alarms (YYYY-MM-DD)
  time: string;     // "HH:MM" 24h format
  repeat: 'once' | 'daily';
  autoDisable?: boolean;
  enabled: boolean;
  hasRung?: boolean;
  variant: AlarmVariant;
};

export type TimeMultiplier = 1 | 10 | 60;
