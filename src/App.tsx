import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import CalendarView from './pages/CalendarView';
import CreateEvent from './pages/CreateEvent';
import SyncMenu from './pages/SyncMenu';
import NotificationSettings from './pages/NotificationSettings';
import CalendarSettings from './pages/CalendarSettings';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Event, CalendarProvider } from './types';
import './App.css';

function App() {
  // Initialize with sample events only if localStorage is empty
  const initialEvents: Event[] = [
    {
      id: '1',
      title: 'Team Meeting',
      description: 'Weekly team sync',
      startDate: new Date(2025, 9, 27, 10, 0),
      endDate: new Date(2025, 9, 27, 11, 0),
      color: '#f97316',
      category: 'work',
    },
    {
      id: '2',
      title: 'Lunch Break',
      description: 'Lunch with colleagues',
      startDate: new Date(2025, 9, 28, 12, 0),
      endDate: new Date(2025, 9, 28, 13, 0),
      color: '#fb923c',
      category: 'personal',
    },
    {
      id: '3',
      title: 'Project Review',
      description: 'Q4 project review meeting',
      startDate: new Date(2025, 9, 29, 14, 0),
      endDate: new Date(2025, 9, 29, 15, 30),
      color: '#ea580c',
      category: 'meeting',
    },
  ];

  const [events, setEvents] = useLocalStorage<Event[]>('timebuddy_events', initialEvents);

  const [calendarProviders] = useLocalStorage<CalendarProvider[]>(
    'timebuddy_calendar_providers',
    [
      { id: 'google', name: 'Google Calendar', icon: 'https://www.google.com/favicon.ico', connected: false },
      { id: 'outlook', name: 'Outlook Calendar', icon: 'https://outlook.live.com/favicon.ico', connected: false },
      { id: 'apple', name: 'Apple Calendar', icon: 'https://www.apple.com/favicon.ico', connected: false },
    ]
  );

  const handleAddEvent = (event: Event) => {
    setEvents([...events, event]);
  };

  const handleAddHabitEvent = (eventData: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
    };
    setEvents([...events, newEvent]);
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <CalendarView
                events={events}
                calendarProviders={calendarProviders}
                onAddEvent={handleAddHabitEvent}
              />
            }
          />
          <Route path="/create-event" element={<CreateEvent onAddEvent={handleAddEvent} />} />
          <Route path="/sync" element={<SyncMenu />} />
          <Route path="/notifications" element={<NotificationSettings />} />
          <Route path="/calendar-settings" element={<CalendarSettings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
