import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CalendarDisplayPreferences } from '../types';
import './CalendarSettings.css';

const CalendarSettings = () => {
    const [preferences, setPreferences] = useLocalStorage<CalendarDisplayPreferences>(
        'timebuddy_calendar_preferences',
        {
            viewType: 'month',
            showWeekends: true,
            startDay: 0,
            eventColors: true,
            compactView: false,
        }
    );

    const handleViewTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPreferences({
            ...preferences,
            viewType: e.target.value as 'month' | 'week' | 'day',
        });
    };

    const handleStartDayChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPreferences({
            ...preferences,
            startDay: parseInt(e.target.value),
        });
    };

    const handleToggle = (field: keyof CalendarDisplayPreferences) => {
        setPreferences({
            ...preferences,
            [field]: !preferences[field],
        });
    };

    const handleSave = () => {
        // Data is automatically saved to localStorage via useLocalStorage hook
        alert('Calendar preferences saved!');
    };

    return (
        <div className="calendar-settings-container">
            <h1>Calendar Display Preferences</h1>

            <div className="settings-card">
                <div className="setting-section">
                    <h2>View Settings</h2>

                    <div className="setting-item">
                        <label htmlFor="viewType">Default View</label>
                        <select
                            id="viewType"
                            value={preferences.viewType}
                            onChange={handleViewTypeChange}
                        >
                            <option value="month">Month View</option>
                            <option value="week">Week View</option>
                            <option value="day">Day View</option>
                        </select>
                    </div>

                    <div className="setting-item">
                        <label htmlFor="startDay">Week Starts On</label>
                        <select
                            id="startDay"
                            value={preferences.startDay}
                            onChange={handleStartDayChange}
                        >
                            <option value={0}>Sunday</option>
                            <option value={1}>Monday</option>
                            <option value={6}>Saturday</option>
                        </select>
                    </div>
                </div>

                <div className="setting-section">
                    <h2>Display Options</h2>

                    <div className="setting-item">
                        <label className="toggle-label">
                            <input
                                type="checkbox"
                                checked={preferences.showWeekends}
                                onChange={() => handleToggle('showWeekends')}
                            />
                            <span className="toggle-slider"></span>
                            <div className="setting-info">
                                <span className="setting-title">Show Weekends</span>
                                <span className="setting-description">
                                    Display Saturday and Sunday in calendar
                                </span>
                            </div>
                        </label>
                    </div>

                    <div className="setting-item">
                        <label className="toggle-label">
                            <input
                                type="checkbox"
                                checked={preferences.eventColors}
                                onChange={() => handleToggle('eventColors')}
                            />
                            <span className="toggle-slider"></span>
                            <div className="setting-info">
                                <span className="setting-title">Event Colors</span>
                                <span className="setting-description">
                                    Show events with their assigned colors
                                </span>
                            </div>
                        </label>
                    </div>

                    <div className="setting-item">
                        <label className="toggle-label">
                            <input
                                type="checkbox"
                                checked={preferences.compactView}
                                onChange={() => handleToggle('compactView')}
                            />
                            <span className="toggle-slider"></span>
                            <div className="setting-info">
                                <span className="setting-title">Compact View</span>
                                <span className="setting-description">
                                    Use less spacing for a more condensed calendar
                                </span>
                            </div>
                        </label>
                    </div>
                </div>

                <div className="setting-section preview-section">
                    <h2>Preview</h2>
                    <div className="preview-box">
                        <p>🗓️ Calendar will be displayed as:</p>
                        <ul>
                            <li>View: <strong>{preferences.viewType.toUpperCase()}</strong></li>
                            <li>Week starts: <strong>{preferences.startDay === 0 ? 'Sunday' : preferences.startDay === 1 ? 'Monday' : 'Saturday'}</strong></li>
                            <li>Weekends: <strong>{preferences.showWeekends ? 'Shown' : 'Hidden'}</strong></li>
                            <li>Event colors: <strong>{preferences.eventColors ? 'Enabled' : 'Disabled'}</strong></li>
                            <li>Compact mode: <strong>{preferences.compactView ? 'On' : 'Off'}</strong></li>
                        </ul>
                    </div>
                </div>

                <div className="setting-actions">
                    <button onClick={handleSave} className="btn-save">
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CalendarSettings;
