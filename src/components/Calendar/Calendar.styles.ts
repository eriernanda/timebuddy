import styled, { createGlobalStyle } from 'styled-components';

export const CalendarGlobalStyles = createGlobalStyle`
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

export const CalendarContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const CalendarWrapper = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
  }
`;

export const EventWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const CalendarHeaderCustom = styled.div`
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

export const CalendarSubtitle = styled.p`
  color: #64748b;
  font-size: 1rem;
  font-weight: 500;
`;

export const SyncedAccountsSection = styled.div`
  background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  border: 2px solid #fed7aa;
`;

export const SyncedAccountsHeader = styled.h4`
  color: #ea580c;
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const SyncedAccountsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const SyncedAccount = styled.div`
  background: white;
  padding: 0.6rem 0.9rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.85rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

export const AccountIcon = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
`;

export const AccountEmail = styled.span`
  color: #374151;
  font-weight: 500;
  flex: 1;
`;

export const AccountBadge = styled.span`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
`;

export const NoSyncedAccounts = styled.p`
  color: #9ca3af;
  font-size: 0.85rem;
  text-align: center;
  padding: 0.5rem;
`;

export const HabitSuggestionsSection = styled.div`
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 1.5rem;
  border: 2px solid #bbf7d0;
`;

export const HabitSuggestionsHeader = styled.h4`
  color: #16a34a;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const HabitsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const HabitItem = styled.label`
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

export const HabitCheckbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #16a34a;
`;

export const HabitInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const HabitName = styled.span`
  color: #1f2937;
  font-weight: 600;
  font-size: 0.9rem;
`;

export const HabitDescription = styled.span`
  color: #6b7280;
  font-size: 0.8rem;
`;

export const HabitTime = styled.span`
  color: #16a34a;
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.25rem 0.5rem;
  background: #dcfce7;
  border-radius: 6px;
  white-space: nowrap;
`;

export const SelectedDateEvents = styled.div`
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

export const EventsHeader = styled.div`
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 3px solid #f1f5f9;

  h3 {
    font-size: 1.4rem;
    color: #1a1a1a;
    font-weight: 700;
  }
`;

export const EventsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const EventCard = styled.div`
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

export const EventHeader = styled.div`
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

export const EventCategory = styled.span`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
`;

export const EventDescription = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  line-height: 1.5;
`;

export const EventTime = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #475569;
  font-size: 0.9rem;
  font-weight: 500;
`;

export const TimeIcon = styled.span`
  font-size: 1rem;
`;

export const NoEvents = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #94a3b8;

  p {
    margin-top: 1rem;
    font-size: 1rem;
  }
`;

export const NoEventsIcon = styled.span`
  font-size: 3rem;
  opacity: 0.5;
`;

export const EventIndicators = styled.div`
  display: flex;
  gap: 3px;
  justify-content: center;
  margin-top: 4px;
  flex-wrap: wrap;
`;

export const EventDot = styled.div<{ $color: string }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: ${props => props.$color};
`;

export const MoreEvents = styled.span`
  font-size: 9px;
  color: #f97316;
  font-weight: 600;
`;
