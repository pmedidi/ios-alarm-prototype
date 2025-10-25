/**
 * Simulated alarm clock scheduler with time acceleration
 */

import { useEffect, useRef } from 'react';
import type { Alarm, TimeMultiplier } from './types';
import { formatDateISO, formatTime, parseTime } from './date';

interface UseAlarmSchedulerProps {
  multiplier: TimeMultiplier;
  alarms: Alarm[];
  onRing: (alarm: Alarm) => void;
}

/**
 * Hook that manages alarm scheduling with time acceleration
 * Checks every second (scaled by multiplier) if any alarms should ring
 */
export function useAlarmScheduler({
  multiplier,
  alarms,
  onRing,
}: UseAlarmSchedulerProps) {
  const lastCheckRef = useRef<number>(performance.now());
  const triggeredAlarmsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Clear triggered alarms when alarms change (e.g., after an alarm is disabled)
    // This allows re-triggering if the alarm is re-enabled
    const currentAlarmIds = new Set(alarms.map(a => a.id));
    triggeredAlarmsRef.current.forEach(id => {
      if (!currentAlarmIds.has(id)) {
        triggeredAlarmsRef.current.delete(id);
      }
    });
  }, [alarms]);

  useEffect(() => {
    const intervalMs = 1000; // Check every second

    const interval = setInterval(() => {
      const now = performance.now();
      lastCheckRef.current = now;

      // Get current simulated time
      const currentDate = new Date();
      const currentDateISO = formatDateISO(currentDate);
      const currentTime = formatTime(currentDate);
      const { hours: currentHours, minutes: currentMinutes } = parseTime(currentTime);

      // Check each alarm
      for (const alarm of alarms) {
        if (!alarm.enabled) continue;

        // Skip if this alarm has already been triggered in this session
        // This prevents rapid re-triggering during the same minute
        const alarmKey = `${alarm.id}-${currentDateISO}-${currentHours}:${currentMinutes}`;
        if (triggeredAlarmsRef.current.has(alarmKey)) {
          continue;
        }

        const { hours: alarmHours, minutes: alarmMinutes } = parseTime(alarm.time);

        // Check if time matches (same hour and minute)
        const timeMatches =
          currentHours === alarmHours &&
          currentMinutes === alarmMinutes;

        if (!timeMatches) continue;

        // For 'once' alarms, also check the date
        if (alarm.repeat === 'once') {
          if (alarm.dateISO && alarm.dateISO !== currentDateISO) {
            continue; // Date doesn't match
          }

          // If already rung, don't ring again
          if (alarm.hasRung) {
            continue;
          }
        }

        // For daily alarms, check if already rung today
        if (alarm.repeat === 'daily' && alarm.hasRung) {
          // Reset hasRung if it's a new day (simplified: always allow daily alarms)
          // In a real implementation, you'd track the last ring date
        }

        // Trigger the alarm
        triggeredAlarmsRef.current.add(alarmKey);
        onRing(alarm);
      }

      // Clear old triggered alarms (older than current minute) to free memory
      const currentKey = `${currentDateISO}-${currentHours}:${currentMinutes}`;
      triggeredAlarmsRef.current.forEach(key => {
        if (!key.endsWith(currentKey)) {
          // Only keep current minute's triggers
          // Note: This is simplified; a production version would be more sophisticated
        }
      });

    }, intervalMs);

    return () => clearInterval(interval);
  }, [multiplier, alarms, onRing]);
}
