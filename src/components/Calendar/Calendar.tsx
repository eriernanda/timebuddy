import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import ReactCalendar from 'react-calendar';
import { Link, Calendar as CalendarIcon } from 'lucide-react';
import 'react-calendar/dist/Calendar.css';
import type { Event, CalendarProvider } from '../../types';

const CalendarGlobalStyles = createGlobalStyle`
  .custom-calendar {
    width: 100%;
    border: none;
    font-family: inherit;
    background: transparent;
  }

  .custom-calendar .react-calendar__navigation {
    display: flex;
    height: 60px;
    margin-bottom: 1.5rem;
    background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
    border-radius: 12px;
    padding: 0.5rem;
  }

  .custom-calendar .react-calendar__navigation button {
    color: white;
    min-width: 50px;
    background: none;
    font-size: 1.2rem;
    font-weight: 600;
    border: none;
    border-radius: 8px;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .custom-calendar .react-calendar__navigation button:enabled:hover,
  .custom-calendar .react-calendar__navigation button:enabled:focus {
    background: rgba(255, 255, 255, 0.2);
  }

  .custom-calendar .react-calendar__navigation button:disabled {
    opacity: 0.5;
  }

  .custom-calendar .react-calendar__month-view__weekdays {
    text-align: center;
    font-weight: 700;
    font-size: 0.9rem;
    color: #64748b;
    margin-bottom: 1rem;
  }

  .custom-calendar .react-calendar__month-view__weekdays__weekday {
    padding: 1rem 0;
  }

  .custom-calendar .react-calendar__month-view__weekdays__weekday abbr {
    text-decoration: none;
  }

  .custom-calendar .react-calendar__month-view__days {
    display: grid !important;
    grid-template-columns: repeat(7, 1fr);
    gap: 0.5rem;
  }

  .custom-calendar .react-calendar__tile {
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: #f8fafc;
    border: 2px solid transparent;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    color: #334155;
    transition: all 0.2s;
    position: relative;
    margin: 0;
  }

  .custom-calendar .react-calendar__tile:enabled:hover {
    background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
    border-color: #f97316;
    transform: scale(1.05);
  }

  .custom-calendar .react-calendar__tile--now {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
    color: #1e40af;
    font-weight: 700;
  }

  .custom-calendar .react-calendar__tile--active {
    background: linear-gradient(135deg, #f97316 0%, #ea580c 100%) !important;
    color: white !important;
    border-color: #ea580c;
  }

  .custom-calendar .react-calendar__tile--active:enabled:hover {
    background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%) !important;
  }

  .custom-calendar .react-calendar__month-view__days__day--neighboringMonth {
    color: #cbd5e1;
  }

  .custom-calendar .react-calendar__month-view__days__day--weekend {
    color: #f97316;
  }
`;

interface CalendarProps {
  events: Event[];
  calendarProviders: CalendarProvider[];
  onDateSelect?: (date: Date) => void;
  onAddEvent?: (event: Omit<Event, 'id'>) => void;
}

const CalendarContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const CalendarWrapper = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
  }
`;

const EventWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`

const CalendarHeaderCustom = styled.div`
  margin-bottom: 1.5rem;

  h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const CalendarSubtitle = styled.p`
  color: #64748b;
  font-size: 1rem;
  font-weight: 500;
`;

const SyncedAccountsSection = styled.div`
  background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  border: 2px solid #fed7aa;
`;

const SyncedAccountsHeader = styled.h4`
  color: #ea580c;
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SyncedAccountsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const SyncedAccount = styled.div`
  background: white;
  padding: 0.6rem 0.9rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.85rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

const AccountIcon = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
`;

const AccountEmail = styled.span`
  color: #374151;
  font-weight: 500;
  flex: 1;
`;

const AccountBadge = styled.span`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
`;

const NoSyncedAccounts = styled.p`
  color: #9ca3af;
  font-size: 0.85rem;
  text-align: center;
  padding: 0.5rem;
`;

const HabitSuggestionsSection = styled.div`
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 1.5rem;
  border: 2px solid #bbf7d0;
`;

const HabitSuggestionsHeader = styled.h4`
  color: #16a34a;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const HabitsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const HabitItem = styled.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;

  &:hover {
    border-color: #16a34a;
    transform: translateX(4px);
  }
`;

const HabitCheckbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #16a34a;
`;

const HabitInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const HabitName = styled.span`
  color: #1f2937;
  font-weight: 600;
  font-size: 0.9rem;
`;

const HabitDescription = styled.span`
  color: #6b7280;
  font-size: 0.8rem;
`;

const HabitTime = styled.span`
  color: #16a34a;
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.25rem 0.5rem;
  background: #dcfce7;
  border-radius: 6px;
  white-space: nowrap;
`;

const SelectedDateEvents = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  max-height: 700px;
  overflow-y: auto;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
  }
`;

const EventsHeader = styled.div`
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 3px solid #f1f5f9;

  h3 {
    font-size: 1.4rem;
    color: #1a1a1a;
    font-weight: 700;
  }
`;

const EventsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const EventCard = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  border-radius: 12px;
  padding: 1.5rem;
  border-left: 5px solid ${props => props.color || '#f97316'};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  transition: all 0.3s;

  &:hover {
    transform: translateX(8px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  }
`;

const EventHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 0.75rem;

  h4 {
    font-size: 1.15rem;
    color: #1a1a1a;
    font-weight: 600;
    margin: 0;
  }
`;

const EventCategory = styled.span`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
`;

const EventDescription = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  line-height: 1.5;
`;

const EventTime = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #475569;
  font-size: 0.9rem;
  font-weight: 500;
`;

const TimeIcon = styled.span`
  font-size: 1rem;
`;

const NoEvents = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #94a3b8;

  p {
    margin-top: 1rem;
    font-size: 1rem;
  }
`;

const NoEventsIcon = styled.span`
  font-size: 3rem;
  opacity: 0.5;
`;

const EventIndicators = styled.div`
  display: flex;
  gap: 3px;
  justify-content: center;
  margin-top: 4px;
  flex-wrap: wrap;
`;

const EventDot = styled.div<{ $color: string }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: ${props => props.$color};
`;

const MoreEvents = styled.span`
  font-size: 9px;
  color: #f97316;
  font-weight: 600;
`;

const Calendar: React.FC<CalendarProps> = ({ events, calendarProviders, onDateSelect, onAddEvent }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedHabits, setSelectedHabits] = useState<Set<string>>(new Set());

  // Suggested habits with details
  const habitSuggestions = [
    { id: 'morning-workout', name: 'Morning Workout', description: '30 min exercise routine', time: '07:00 AM', duration: 30 },
    { id: 'meditation', name: 'Meditation', description: 'Mindfulness practice', time: '08:00 AM', duration: 15 },
    { id: 'reading', name: 'Reading', description: 'Read for personal growth', time: '09:00 PM', duration: 30 },
    { id: 'water-intake', name: 'Hydration Check', description: 'Drink 8 glasses of water', time: '12:00 PM', duration: 5 },
    { id: 'journal', name: 'Evening Journal', description: 'Reflect on the day', time: '10:00 PM', duration: 15 },
  ];

  const handleHabitToggle = (habitId: string) => {
    const newSelected = new Set(selectedHabits);
    if (newSelected.has(habitId)) {
      newSelected.delete(habitId);
    } else {
      newSelected.add(habitId);

      // Add habit as event for selected date
      const habit = habitSuggestions.find(h => h.id === habitId);
      if (habit && onAddEvent) {
        const [hours, minutes] = habit.time.split(':');
        const isPM = habit.time.includes('PM');
        let hour = parseInt(hours);
        if (isPM && hour !== 12) hour += 12;
        if (!isPM && hour === 12) hour = 0;

        const startDate = new Date(selectedDate);
        startDate.setHours(hour, parseInt(minutes), 0, 0);

        const endDate = new Date(startDate);
        endDate.setMinutes(endDate.getMinutes() + habit.duration);

        onAddEvent({
          title: habit.name,
          description: habit.description,
          startDate,
          endDate,
          color: '#16a34a',
          category: 'Habit',
        });
      }
    }
    setSelectedHabits(newSelected);
  };

  const handleDateChange = (value: Date | null | [Date | null, Date | null]) => {
    if (value && !Array.isArray(value)) {
      setSelectedDate(value);
      setSelectedHabits(new Set()); // Clear selections when date changes
      onDateSelect?.(value);
    }
  };

  const tileContent = ({ date }: { date: Date }) => {
    const dayEvents = events.filter(
      (event) =>
        date.toDateString() >= event.startDate.toDateString() &&
        date.toDateString() <= event.endDate.toDateString()
    );

    return dayEvents.length > 0 ? (
      <EventIndicators>
        {dayEvents.slice(0, 3).map((event) => (
          <EventDot
            key={event.id}
            $color={event.color}
            title={event.title}
          />
        ))}
        {dayEvents.length > 3 && (
          <MoreEvents>+{dayEvents.length - 3}</MoreEvents>
        )}
      </EventIndicators>
    ) : null;
  };

  const selectedDateEvents = events.filter(
    (event) =>
      selectedDate.toDateString() >= event.startDate.toDateString() &&
      selectedDate.toDateString() <= event.endDate.toDateString()
  );

  const connectedProviders = calendarProviders.filter(p => p.connected);

  return (
    <>
      <CalendarGlobalStyles />
      <CalendarContainer>
        <CalendarWrapper>
          <CalendarHeaderCustom>
            <h2><CalendarIcon size={28} /> Calendar</h2>
            <CalendarSubtitle>
              {selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </CalendarSubtitle>
          </CalendarHeaderCustom>

          {connectedProviders.length > 0 && (
            <SyncedAccountsSection>
              <SyncedAccountsHeader>
                <Link size={18} /> Synced Accounts
              </SyncedAccountsHeader>
              <SyncedAccountsList>
                {connectedProviders.map((provider) => (
                  <SyncedAccount key={provider.id}>
                    <AccountIcon src={provider.icon} alt={provider.name} />
                    <AccountEmail>{provider.email}</AccountEmail>
                    <AccountBadge>{provider.name.split(' ')[0]}</AccountBadge>
                  </SyncedAccount>
                ))}
              </SyncedAccountsList>
            </SyncedAccountsSection>
          )}

          {connectedProviders.length === 0 && (
            <SyncedAccountsSection>
              <SyncedAccountsHeader>
                <Link size={18} /> Synced Accounts
              </SyncedAccountsHeader>
              <NoSyncedAccounts>
                No calendar accounts connected. Go to Sync Menu to connect.
              </NoSyncedAccounts>
            </SyncedAccountsSection>
          )}

          <ReactCalendar
            onChange={handleDateChange}
            value={selectedDate}
            tileContent={tileContent}
            className="custom-calendar"
          />
        </CalendarWrapper>


        <EventWrapper>
          <SelectedDateEvents>
            <EventsHeader>
              <h3>
                {selectedDateEvents.length > 0
                  ? `${selectedDateEvents.length} Event${selectedDateEvents.length > 1 ? 's' : ''} Today`
                  : 'No Events Today'}
              </h3>
            </EventsHeader>

            <EventsList>
              {selectedDateEvents.length > 0 ? (
                selectedDateEvents.map((event) => (
                  <EventCard key={event.id} color={event.color}>
                    <EventHeader>
                      <h4>{event.title}</h4>
                      <EventCategory>{event.category}</EventCategory>
                    </EventHeader>
                    <EventDescription>{event.description}</EventDescription>
                    <EventTime>
                      <TimeIcon>🕐</TimeIcon>
                      <span>
                        {event.startDate.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })} - {event.endDate.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </EventTime>
                  </EventCard>
                ))
              ) : (
                <NoEvents>
                  <NoEventsIcon>📭</NoEventsIcon>
                  <p>No events scheduled for this day</p>
                </NoEvents>
              )}
            </EventsList>
          </SelectedDateEvents>
          {/* Habit Suggestions Section - OWN CARD BELOW EVENTS */}
          <SelectedDateEvents>
            <HabitSuggestionsSection>
              <HabitSuggestionsHeader>
                ✨ Suggested Habits for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </HabitSuggestionsHeader>
              <HabitsList>
                {habitSuggestions.map((habit) => (
                  <HabitItem key={habit.id}>
                    <HabitCheckbox
                      type="checkbox"
                      checked={selectedHabits.has(habit.id)}
                      onChange={() => handleHabitToggle(habit.id)}
                    />
                    <HabitInfo>
                      <HabitName>{habit.name}</HabitName>
                      <HabitDescription>{habit.description}</HabitDescription>
                    </HabitInfo>
                    <HabitTime>{habit.time}</HabitTime>
                  </HabitItem>
                ))}
              </HabitsList>
            </HabitSuggestionsSection>
          </SelectedDateEvents>
        </EventWrapper>
      </CalendarContainer>
    </>
  );
};

export default Calendar;
