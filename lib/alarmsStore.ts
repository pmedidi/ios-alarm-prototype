/**
 * Client-side localStorage-backed alarm persistence
 */

import { useState, useEffect } from 'react';
import type { Alarm } from './types';

const STORAGE_KEY = 'alarms_v1';

/**
 * Custom hook for managing alarms in localStorage
 */
export function useAlarmsStore() {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load alarms from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setAlarms(Array.isArray(parsed) ? parsed : []);
      }
      setLoaded(true);
    } catch (error) {
      console.error('Failed to load alarms from localStorage:', error);
      setLoaded(true);
    }
  }, []);

  // Save alarms to localStorage whenever they change
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms));
      } catch (error) {
        console.error('Failed to save alarms to localStorage:', error);
      }
    }
  }, [alarms, loaded]);

  const addAlarm = (alarm: Alarm) => {
    setAlarms((prev) => [...prev, alarm]);
  };

  const updateAlarm = (id: string, updates: Partial<Alarm>) => {
    setAlarms((prev) =>
      prev.map((alarm) =>
        alarm.id === id ? { ...alarm, ...updates } : alarm
      )
    );
  };

  const deleteAlarm = (id: string) => {
    setAlarms((prev) => prev.filter((alarm) => alarm.id !== id));
  };

  const toggleAlarm = (id: string) => {
    setAlarms((prev) =>
      prev.map((alarm) =>
        alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
      )
    );
  };

  const clearAll = () => {
    setAlarms([]);
  };

  return {
    alarms,
    loaded,
    addAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
    clearAll,
  };
}
