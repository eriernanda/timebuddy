import { useLocalStorage } from '../hooks/useLocalStorage';
import type { NotificationPreferences } from '../types';
import './NotificationSettings.css';

const NotificationSettings = () => {
    const [preferences, setPreferences] = useLocalStorage<NotificationPreferences>(
        'timebuddy_notification_preferences',
        {
            enabled: true,
            reminderTime: 15,
            sound: true,
            vibration: true,
        }
    );

    const handleToggle = (field: keyof NotificationPreferences) => {
        setPreferences({
            ...preferences,
            [field]: !preferences[field],
        });
    };

    const handleReminderTimeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPreferences({
            ...preferences,
            reminderTime: parseInt(e.target.value),
        });
    };

    const handleSave = () => {
        // Data is automatically saved to localStorage via useLocalStorage hook
        alert('Notification preferences saved!');
    };

    return (
        <div className="notification-settings-container">
            <h1>Notification Preferences</h1>

            <div className="settings-card">
                <div className="setting-section">
                    <h2>General Settings</h2>

                    <div className="setting-item">
                        <label className="toggle-label">
                            <input
                                type="checkbox"
                                checked={preferences.enabled}
                                onChange={() => handleToggle('enabled')}
                            />
                            <span className="toggle-slider"></span>
                            <div className="setting-info">
                                <span className="setting-title">Enable Notifications</span>
                                <span className="setting-description">
                                    Receive notifications for upcoming events
                                </span>
                            </div>
                        </label>
                    </div>
                </div>

                {preferences.enabled && (
                    <>
                        <div className="setting-section">
                            <h2>Reminder Settings</h2>

                            <div className="setting-item">
                                <label htmlFor="reminderTime">Remind me before event</label>
                                <select
                                    id="reminderTime"
                                    value={preferences.reminderTime}
                                    onChange={handleReminderTimeChange}
                                >
                                    <option value={5}>5 minutes</option>
                                    <option value={10}>10 minutes</option>
                                    <option value={15}>15 minutes</option>
                                    <option value={30}>30 minutes</option>
                                    <option value={60}>1 hour</option>
                                    <option value={120}>2 hours</option>
                                    <option value={1440}>1 day</option>
                                </select>
                            </div>
                        </div>

                        <div className="setting-section">
                            <h2>Alert Options</h2>

                            <div className="setting-item">
                                <label className="toggle-label">
                                    <input
                                        type="checkbox"
                                        checked={preferences.sound}
                                        onChange={() => handleToggle('sound')}
                                    />
                                    <span className="toggle-slider"></span>
                                    <div className="setting-info">
                                        <span className="setting-title">🔊 Sound</span>
                                        <span className="setting-description">
                                            Play notification sound
                                        </span>
                                    </div>
                                </label>
                            </div>

                            <div className="setting-item">
                                <label className="toggle-label">
                                    <input
                                        type="checkbox"
                                        checked={preferences.vibration}
                                        onChange={() => handleToggle('vibration')}
                                    />
                                    <span className="toggle-slider"></span>
                                    <div className="setting-info">
                                        <span className="setting-title">📳 Vibration</span>
                                        <span className="setting-description">
                                            Vibrate on notification
                                        </span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </>
                )}

                <div className="setting-actions">
                    <button onClick={handleSave} className="btn-save">
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotificationSettings;
