export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  color: string;
  category: string;
}

export interface CalendarProvider {
  id: string;
  name: string;
  icon: string;
  connected: boolean;
  email?: string;
}

export interface NotificationPreferences {
  enabled: boolean;
  reminderTime: number; // minutes before event
  sound: boolean;
  vibration: boolean;
}

export interface CalendarDisplayPreferences {
  viewType: 'month' | 'week' | 'day';
  showWeekends: boolean;
  startDay: number; // 0 = Sunday, 1 = Monday
  eventColors: boolean;
  compactView: boolean;
}

export interface SyncSettings {
  autoSync: boolean;
  syncInterval: number; // minutes
  lastSyncTime: Date | null;
}
