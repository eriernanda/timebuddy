import { useState } from 'react';
import styled from 'styled-components';
import { Check, Plus, X, RefreshCw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { SyncSettings, CalendarProvider } from '../types';

const SyncMenuContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2.5rem;
`;

const SyncHeader = styled.div`
  margin-bottom: 2.5rem;

  h1 {
    font-size: 2.5rem;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-weight: 800;
  }
`;

const SyncDescription = styled.p`
  color: #64748b;
  font-size: 1.1rem;
`;

const SyncCardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 350px), 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const SyncCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f1f5f9;

  h2 {
    font-size: 1.3rem;
    color: #1a1a1a;
    font-weight: 700;
  }
`;

const Badge = styled.span`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
`;

const ProvidersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ProviderItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ProviderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  border-radius: 12px;
  border: 2px solid #e2e8f0;
  transition: all 0.3s;

  &:hover {
    border-color: #f97316;
    transform: translateX(4px);
  }
`;

const ProviderInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ProviderIcon = styled.img`
  width: 32px;
  height: 32px;
  object-fit: contain;
`;

const ProviderDetails = styled.div`
  h4 {
    font-size: 1.05rem;
    color: #1a1a1a;
    margin-bottom: 0.3rem;
    font-weight: 600;
  }
`;

const StatusConnected = styled.p`
  color: #10b981;
  font-size: 0.9rem;
  margin: 0;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const StatusDisconnected = styled.p`
  color: #94a3b8;
  font-size: 0.9rem;
  margin: 0;
`;

const BtnConnect = styled.button<{ $connected: boolean }>`
  width: 40px;
  height: 40px;
  border: 2px solid ${props => props.$connected ? '#ef4444' : '#f97316'};
  background: transparent;
  color: ${props => props.$connected ? '#ef4444' : '#f97316'};
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;

  &:hover {
    background: ${props => props.$connected ? '#ef4444' : '#f97316'};
    color: white;
    transform: scale(1.1);
  }
`;

const EmailInputContainer = styled.div`
  background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
  padding: 1.25rem;
  border-radius: 12px;
  border: 2px solid #fed7aa;
  animation: slideDown 0.3s ease-out;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const EmailInput = styled.input`
  width: 100%;
  padding: 0.9rem 1.1rem;
  border: 2px solid #fdba74;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s;
  background: white;
  margin-bottom: 0.75rem;

  &:focus {
    outline: none;
    border-color: #f97316;
    box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
  }
`;

const EmailActions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const BtnSubmit = styled.button`
  flex: 1;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.95rem;
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const BtnCancel = styled.button`
  flex: 1;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.95rem;
  background: #e5e7eb;
  color: #374151;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #d1d5db;
  }
`;

const SyncStatusContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const StatusItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
`;

const StatusLabel = styled.span`
  color: #64748b;
  font-weight: 500;
`;

const StatusValue = styled.span`
  color: #1a1a1a;
  font-weight: 700;
  font-size: 1.05rem;
`;

const BtnSyncNow = styled.button`
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 15px rgba(249, 115, 22, 0.3);
  width: 100%;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(249, 115, 22, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Spinner = styled.span`
  width: 16px;
  height: 16px;
  border: 2px solid #ffffff40;
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const SyncSettingsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SettingItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const SettingHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SettingLabel = styled.label`
  font-weight: 600;
  color: #1a1a1a;
  font-size: 1rem;
`;

const ToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 52px;
  height: 28px;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }
`;

const ToggleSlider = styled.span<{ $checked: boolean }>`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${props => props.$checked
        ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
        : '#cbd5e1'};
  border-radius: 34px;
  transition: 0.3s;

  &::before {
    position: absolute;
    content: "";
    height: 22px;
    width: 22px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    border-radius: 50%;
    transition: 0.3s;
    transform: ${props => props.$checked ? 'translateX(24px)' : 'translateX(0)'};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
`;

const SettingDescription = styled.p`
  color: #64748b;
  font-size: 0.9rem;
  margin: 0;
`;

const SyncIntervalSelect = styled.select`
  padding: 0.9rem 1.1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;

  &:hover {
    border-color: #f97316;
  }

  &:focus {
    outline: none;
    border-color: #f97316;
    box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
  }
`;

const SyncInfoCard = styled.div`
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  gap: 1.5rem;
  border: 2px solid #bfdbfe;
  margin-top: 2rem;
`;

const InfoIcon = styled.div`
  font-size: 2.5rem;
  flex-shrink: 0;
`;

const InfoContent = styled.div`
  h3 {
    color: #1e40af;
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
    font-weight: 700;
  }

  p {
    color: #475569;
    line-height: 1.7;
    margin: 0;
  }
`;

const SyncMenu = () => {
    const [syncSettings, setSyncSettings] = useLocalStorage<SyncSettings>(
        'timebuddy_sync_settings',
        {
            autoSync: true,
            syncInterval: 30,
            lastSyncTime: new Date(),
        }
    );

    const [calendarProviders, setCalendarProviders] = useLocalStorage<CalendarProvider[]>(
        'timebuddy_calendar_providers',
        [
            { id: 'google', name: 'Google Calendar', icon: 'https://www.google.com/favicon.ico', connected: false },
            { id: 'outlook', name: 'Outlook Calendar', icon: 'https://outlook.live.com/favicon.ico', connected: false },
            { id: 'apple', name: 'Apple Calendar', icon: 'https://www.apple.com/favicon.ico', connected: false },
        ]
    );

    const [isSyncing, setIsSyncing] = useState(false);
    const [emailInput, setEmailInput] = useState<{ [key: string]: string }>({});
    const [showEmailInput, setShowEmailInput] = useState<string | null>(null);

    const handleManualSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setSyncSettings({
                ...syncSettings,
                lastSyncTime: new Date(),
            });
            setIsSyncing(false);
        }, 2000);
    };

    const handleAutoSyncToggle = () => {
        setSyncSettings({
            ...syncSettings,
            autoSync: !syncSettings.autoSync,
        });
    };

    const handleIntervalChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSyncSettings({
            ...syncSettings,
            syncInterval: parseInt(e.target.value),
        });
    };

    const handleConnectClick = (providerId: string) => {
        const provider = calendarProviders.find(p => p.id === providerId);
        if (provider?.connected) {
            setCalendarProviders(providers =>
                providers.map(p =>
                    p.id === providerId
                        ? { ...p, connected: false, email: undefined }
                        : p
                )
            );
            setShowEmailInput(null);
        } else {
            setShowEmailInput(providerId);
        }
    };

    const handleEmailSubmit = (providerId: string) => {
        const email = emailInput[providerId];
        if (email && email.includes('@')) {
            setCalendarProviders(providers =>
                providers.map(p =>
                    p.id === providerId
                        ? { ...p, connected: true, email }
                        : p
                )
            );
            setShowEmailInput(null);
            setEmailInput(prev => ({ ...prev, [providerId]: '' }));
        }
    };

    const handleEmailChange = (providerId: string, value: string) => {
        setEmailInput(prev => ({ ...prev, [providerId]: value }));
    };

    const connectedProviders = calendarProviders.filter(p => p.connected);

    return (
        <SyncMenuContainer>
            <SyncHeader>
                <h1>🔄 Calendar Sync</h1>
                <SyncDescription>Connect and synchronize your calendars</SyncDescription>
            </SyncHeader>

            <SyncCardsGrid>
                <SyncCard>
                    <CardHeader>
                        <h2>📱 Connected Calendars</h2>
                        <Badge>{connectedProviders.length} Connected</Badge>
                    </CardHeader>

                    <ProvidersList>
                        {calendarProviders.map((provider) => (
                            <ProviderItemWrapper key={provider.id}>
                                <ProviderItem>
                                    <ProviderInfo>
                                        <ProviderIcon src={provider.icon} alt={provider.name} />
                                        <ProviderDetails>
                                            <h4>{provider.name}</h4>
                                            {provider.connected && provider.email ? (
                                                <StatusConnected>
                                                    <Check size={16} /> {provider.email}
                                                </StatusConnected>
                                            ) : (
                                                <StatusDisconnected>
                                                    Not connected
                                                </StatusDisconnected>
                                            )}
                                        </ProviderDetails>
                                    </ProviderInfo>
                                    <BtnConnect
                                        onClick={() => handleConnectClick(provider.id)}
                                        $connected={provider.connected}
                                        title={provider.connected ? 'Disconnect' : 'Connect'}
                                        aria-label={provider.connected ? 'Disconnect' : 'Connect'}
                                    >
                                        {provider.connected ? <X size={20} /> : <Plus size={20} />}
                                    </BtnConnect>
                                </ProviderItem>
                                {showEmailInput === provider.id && (
                                    <EmailInputContainer>
                                        <EmailInput
                                            type="email"
                                            placeholder={`Enter your ${provider.name.toLowerCase()} email`}
                                            value={emailInput[provider.id] || ''}
                                            onChange={(e) => handleEmailChange(provider.id, e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleEmailSubmit(provider.id)}
                                            autoFocus
                                        />
                                        <EmailActions>
                                            <BtnSubmit
                                                onClick={() => handleEmailSubmit(provider.id)}
                                                disabled={!emailInput[provider.id]?.includes('@')}
                                            >
                                                Connect
                                            </BtnSubmit>
                                            <BtnCancel
                                                onClick={() => setShowEmailInput(null)}
                                            >
                                                Cancel
                                            </BtnCancel>
                                        </EmailActions>
                                    </EmailInputContainer>
                                )}
                            </ProviderItemWrapper>
                        ))}
                    </ProvidersList>
                </SyncCard>

                <SyncCard>
                    <CardHeader>
                        <h2>⚡ Sync Status</h2>
                    </CardHeader>

                    <SyncStatusContent>
                        <StatusItem>
                            <StatusLabel>Last Synced</StatusLabel>
                            <StatusValue>
                                {syncSettings.lastSyncTime
                                    ? syncSettings.lastSyncTime.toLocaleString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })
                                    : 'Never'}
                            </StatusValue>
                        </StatusItem>

                        <StatusItem>
                            <StatusLabel>Active Calendars</StatusLabel>
                            <StatusValue>{connectedProviders.length}</StatusValue>
                        </StatusItem>

                        <BtnSyncNow
                            onClick={handleManualSync}
                            disabled={isSyncing || connectedProviders.length === 0}
                        >
                            {isSyncing ? (
                                <>
                                    <Spinner />
                                    Syncing...
                                </>
                            ) : (
                                <>
                                    <RefreshCw size={20} /> Sync Now
                                </>
                            )}
                        </BtnSyncNow>
                    </SyncStatusContent>
                </SyncCard>

                <SyncCard>
                    <CardHeader>
                        <h2>⚙️ Sync Settings</h2>
                    </CardHeader>

                    <SyncSettingsContent>
                        <SettingItem>
                            <SettingHeader>
                                <SettingLabel>Auto-Sync</SettingLabel>
                                <ToggleSwitch>
                                    <input
                                        type="checkbox"
                                        checked={syncSettings.autoSync}
                                        onChange={handleAutoSyncToggle}
                                    />
                                    <ToggleSlider $checked={syncSettings.autoSync} />
                                </ToggleSwitch>
                            </SettingHeader>
                            <SettingDescription>
                                Automatically sync your calendars at regular intervals
                            </SettingDescription>
                        </SettingItem>

                        {syncSettings.autoSync && (
                            <SettingItem>
                                <SettingLabel htmlFor="syncInterval">Sync Frequency</SettingLabel>
                                <SyncIntervalSelect
                                    id="syncInterval"
                                    value={syncSettings.syncInterval}
                                    onChange={handleIntervalChange}
                                >
                                    <option value={5}>Every 5 minutes</option>
                                    <option value={15}>Every 15 minutes</option>
                                    <option value={30}>Every 30 minutes</option>
                                    <option value={60}>Every hour</option>
                                    <option value={180}>Every 3 hours</option>
                                </SyncIntervalSelect>
                            </SettingItem>
                        )}
                    </SyncSettingsContent>
                </SyncCard>
            </SyncCardsGrid>

            <SyncInfoCard>
                <InfoIcon>💡</InfoIcon>
                <InfoContent>
                    <h3>How Calendar Sync Works</h3>
                    <p>
                        TimeBuddy synchronizes your events across all connected calendar services.
                        When you connect a calendar, your events will be automatically synced based on your preferences.
                        Changes made in any connected calendar will be reflected in TimeBuddy and vice versa.
                    </p>
                </InfoContent>
            </SyncInfoCard>
        </SyncMenuContainer>
    );
};

export default SyncMenu;
