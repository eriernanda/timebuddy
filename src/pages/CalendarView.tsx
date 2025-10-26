import Calendar from '../components/Calendar/Calendar';
import type { Event, CalendarProvider } from '../types';
import './CalendarView.css';

interface CalendarViewProps {
    events: Event[];
    calendarProviders: CalendarProvider[];
    onAddEvent: (event: Omit<Event, 'id'>) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ events, calendarProviders, onAddEvent }) => {
    return (
        <div className="calendar-view-container">
            <div className="calendar-header">
                <h1>My Calendar</h1>
                <p>View and manage your events</p>
            </div>
            <Calendar
                events={events}
                calendarProviders={calendarProviders}
                onAddEvent={onAddEvent}
            />
        </div>
    );
};

export default CalendarView;
