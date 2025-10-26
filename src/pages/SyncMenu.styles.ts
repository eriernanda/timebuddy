import styled from 'styled-components';

export const SyncMenuContainer = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const SyncHeader = styled.div`
  margin-bottom: 3rem;
  text-align: center;

  h1 {
    font-size: 2.5rem;
    background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0 0 0.5rem 0;
  }
`;

export const SyncDescription = styled.p`
  color: #6b7280;
  font-size: 1.1rem;
  margin: 0;
`;

export const SyncCardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const SyncCard = styled.div`
  background: linear-gradient(135deg, #ffffff 0%, #fff7ed 100%);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 2px solid #fed7aa;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 15px 40px rgba(249, 115, 22, 0.15);
    transform: translateY(-4px);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #fed7aa;

  h2 {
    font-size: 1.5rem;
    color: #1f2937;
    margin: 0;
  }
`;

export const Badge = styled.span`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
`;

export const ProvidersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ProviderItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const ProviderItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem;
  background: linear-gradient(135deg, #fff7ed 0%, #ffffff 100%);
  border: 2px solid #fed7aa;
  border-radius: 15px;
  transition: all 0.3s;

  &:hover {
    border-color: #f97316;
    transform: translateX(4px);
  }
`;

export const ProviderInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
`;

export const ProviderIcon = styled.span`
  font-size: 2rem;
  filter: drop-shadow(0 0 8px rgba(249, 115, 22, 0.3));
`;

export const ProviderDetails = styled.div`
  flex: 1;

  h4 {
    margin: 0 0 0.25rem 0;
    font-size: 1.1rem;
    color: #1f2937;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
  }
`;

export const StatusConnected = styled.p`
  color: #059669;
  font-weight: 500;
`;

export const StatusDisconnected = styled.p`
  color: #9ca3af;
  font-style: italic;
`;

export const BtnConnect = styled.button<{ $connected: boolean }>`
  padding: 0.6rem 1.5rem;
  border: 2px solid ${props => props.$connected ? '#dc2626' : '#f97316'};
  background: transparent;
  color: ${props => props.$connected ? '#dc2626' : '#f97316'};
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.95rem;

  &:hover {
    background: ${props => props.$connected ? '#dc2626' : '#f97316'};
    color: white;
    transform: scale(1.05);
  }
`;

export const EmailInputContainer = styled.div`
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

export const EmailInput = styled.input`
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

export const EmailActions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

export const BtnSubmit = styled.button`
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

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const BtnCancel = styled.button`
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

  &:hover {
    background: #d1d5db;
  }
`;

export const SyncStatusContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const StatusItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: linear-gradient(135deg, #fff7ed 0%, #ffffff 100%);
  border-radius: 12px;
  border: 2px solid #fed7aa;
`;

export const StatusLabel = styled.span`
  color: #6b7280;
  font-weight: 500;
`;

export const StatusValue = styled.span`
  color: #1f2937;
  font-weight: 700;
  font-size: 1.1rem;
`;

export const BtnSyncNow = styled.button`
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
    transform: none;
  }
`;

export const Spinner = styled.span`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const SyncSettingsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const SettingItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const SettingHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SettingLabel = styled.label`
  font-weight: 600;
  color: #1f2937;
  font-size: 1rem;
`;

export const ToggleSwitch = styled.label`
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

export const ToggleSlider = styled.span<{ $checked: boolean }>`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${props => props.$checked
    ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
    : '#cbd5e1'};
  transition: 0.3s;
  border-radius: 34px;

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

export const SettingDescription = styled.p`
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0;
  line-height: 1.5;
`;

export const SyncIntervalSelect = styled.select`
  padding: 0.9rem 1.1rem;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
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

export const SyncInfoCard = styled.div`
  background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
  border-radius: 20px;
  padding: 2rem;
  display: flex;
  gap: 1.5rem;
  align-items: start;
  border: 2px solid #fdba74;
`;

export const InfoIcon = styled.div`
  font-size: 2.5rem;
  flex-shrink: 0;
`;

export const InfoContent = styled.div`
  flex: 1;

  h3 {
    margin: 0 0 1rem 0;
    color: #1f2937;
    font-size: 1.3rem;
  }

  p {
    margin: 0;
    color: #6b7280;
    line-height: 1.6;
    font-size: 1rem;
  }
`;
