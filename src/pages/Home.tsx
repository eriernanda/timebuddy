import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="hero-section">
                <h1>Welcome to TimeBuddy</h1>
                <p className="subtitle">Your personal event and calendar management companion</p>
            </div>

            <div className="features-grid">
                <Link to="/calendar" className="feature-card">
                    <div className="icon">📅</div>
                    <h3>Calendar</h3>
                    <p>View and manage your events in a beautiful calendar interface</p>
                </Link>

                <Link to="/create-event" className="feature-card">
                    <div className="icon">➕</div>
                    <h3>Create Event</h3>
                    <p>Add new events to your calendar quickly and easily</p>
                </Link>

                <Link to="/sync" className="feature-card">
                    <div className="icon">🔄</div>
                    <h3>Sync</h3>
                    <p>Synchronize your events across devices</p>
                </Link>

                <Link to="/notifications" className="feature-card">
                    <div className="icon">🔔</div>
                    <h3>Notifications</h3>
                    <p>Configure your notification preferences</p>
                </Link>

                <Link to="/calendar-settings" className="feature-card">
                    <div className="icon">⚙️</div>
                    <h3>Calendar Settings</h3>
                    <p>Customize your calendar display preferences</p>
                </Link>
            </div>
        </div>
    );
};

export default Home;
