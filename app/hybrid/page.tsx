/**
 * Hybrid alarm variant page - combines date-specific and auto-disable features
 */

'use client';

import { useState } from 'react';
import { AlarmList } from '@/components/AlarmList';
import { AlarmForm } from '@/components/AlarmForm';
import { useAlarms } from '../AppProvider';
import type { Alarm } from '@/lib/types';

export default function HybridPage() {
  const alarmsStore = useAlarms();
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <AlarmList
        alarms={alarmsStore.alarms}
        variant="hybrid"
        onToggle={alarmsStore.toggleAlarm}
        onEdit={(alarm) => {
          setEditingAlarm(alarm);
          setShowForm(true);
        }}
        onDelete={(id) => {
          if (confirm('Delete this alarm?')) {
            alarmsStore.deleteAlarm(id);
          }
        }}
        onAdd={() => {
          setEditingAlarm(null);
          setShowForm(true);
        }}
      />

      {showForm && (
        <AlarmForm
          alarm={editingAlarm || undefined}
          variant="hybrid"
          onSave={(alarm) => {
            if (editingAlarm) {
              alarmsStore.updateAlarm(alarm.id, alarm);
            } else {
              alarmsStore.addAlarm(alarm);
            }
            setShowForm(false);
            setEditingAlarm(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingAlarm(null);
          }}
        />
      )}
    </>
  );
}
