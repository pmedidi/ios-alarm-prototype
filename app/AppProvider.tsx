/**
 * Main app provider with shared state and alarm scheduler
 */

'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import { usePathname } from 'next/navigation';
import { Tabs } from '@/components/Tabs';
import { TimeMultiplierControl } from '@/components/TimeMultiplier';
import { HelpSheet } from '@/components/HelpSheet';
import { Banner } from '@/components/Banner';
import { AlarmRingModal } from '@/components/AlarmRingModal';
import { useAlarmsStore } from '@/lib/alarmsStore';
import { useAlarmScheduler } from '@/lib/clock';
import { generateSeedAlarms } from '@/lib/seedData';
import { formatTime12h } from '@/lib/date';
import type { TimeMultiplier, Alarm } from '@/lib/types';
import { HelpCircle, PlayCircle, RotateCcw } from 'lucide-react';

// Create context for alarm store
const AlarmsContext = createContext<ReturnType<typeof useAlarmsStore> | null>(null);

export function useAlarms() {
  const context = useContext(AlarmsContext);
  if (!context) {
    throw new Error('useAlarms must be used within AppProvider');
  }
  return context;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const alarmsStore = useAlarmsStore();
  const pathname = usePathname();
  const [timeMultiplier, setTimeMultiplier] = useState<TimeMultiplier>(1);
  const [showHelp, setShowHelp] = useState(false);
  const [ringingAlarm, setRingingAlarm] = useState<Alarm | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  // Handle alarm ringing
  const handleAlarmRing = useCallback(
    (alarm: Alarm) => {
      setRingingAlarm(alarm);

      // Mark as rung and handle auto-disable
      const updates: Partial<Alarm> = { hasRung: true };

      if (alarm.autoDisable) {
        updates.enabled = false;
      }

      alarmsStore.updateAlarm(alarm.id, updates);
    },
    [alarmsStore]
  );

  // Handle dismissing the ring modal
  const handleDismissRing = useCallback(() => {
    if (ringingAlarm) {
      setRingingAlarm(null);

      // Show banner if auto-disabled
      if (ringingAlarm.autoDisable) {
        setBannerMessage(
          `"${ringingAlarm.label}" auto-disabled after ringing.`
        );
      }
    }
  }, [ringingAlarm]);

  // Set up alarm scheduler
  useAlarmScheduler({
    multiplier: timeMultiplier,
    alarms: alarmsStore.alarms,
    onRing: handleAlarmRing,
  });

  // Load seed data
  const handleSeedData = () => {
    const seedAlarms = generateSeedAlarms();
    seedAlarms.forEach((alarm) => {
      // Only add if not already present
      const exists = alarmsStore.alarms.some((a) => a.id === alarm.id);
      if (!exists) {
        alarmsStore.addAlarm(alarm);
      }
    });
    setBannerMessage('Demo data loaded! Set Time Speed to 60x to test quickly.');
  };

  // Reset all data
  const handleReset = () => {
    if (confirm('Clear all alarms? This cannot be undone.')) {
      alarmsStore.clearAll();
      setBannerMessage('All alarms cleared.');
    }
  };

  // Don't show layout on root page (it redirects)
  if (pathname === '/') {
    return <AlarmsContext.Provider value={alarmsStore}>{children}</AlarmsContext.Provider>;
  }

  if (!alarmsStore.loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <AlarmsContext.Provider value={alarmsStore}>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black pb-28">
        {/* Header */}
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 sticky top-0 z-40 shadow-sm">
          <div className="max-w-[420px] mx-auto px-5 py-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  Alarm
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  HCI Study Prototype
                </p>
              </div>
              <div className="flex items-center gap-2">
                <TimeMultiplierControl
                  value={timeMultiplier}
                  onChange={setTimeMultiplier}
                />
                <button
                  onClick={() => setShowHelp(true)}
                  className="p-2.5 rounded-xl text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Show help"
                >
                  <HelpCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <Tabs />
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-[420px] mx-auto px-5 py-6">{children}</main>

        {/* Footer Controls */}
        <footer className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50 p-4 z-30 shadow-lg">
          <div className="max-w-[420px] mx-auto flex items-center justify-center gap-3">
            <button
              onClick={handleSeedData}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 dark:from-green-600 dark:to-emerald-700 text-white font-semibold shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              <PlayCircle className="w-4 h-4" />
              <span className="text-sm">Seed Data</span>
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm">Reset</span>
            </button>
          </div>
        </footer>

        {/* Modals & Notifications */}
        {showHelp && <HelpSheet onClose={() => setShowHelp(false)} />}
        {ringingAlarm && (
          <AlarmRingModal
            label={ringingAlarm.label}
            time={formatTime12h(ringingAlarm.time)}
            onDismiss={handleDismissRing}
          />
        )}
        {bannerMessage && (
          <Banner
            message={bannerMessage}
            type="success"
            onClose={() => setBannerMessage(null)}
          />
        )}
      </div>
    </AlarmsContext.Provider>
  );
}
