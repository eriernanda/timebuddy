import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import styled from 'styled-components';
import { Plus, RefreshCw, Bell, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutContainer = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
`;

const Sidebar = styled.aside<{ $collapsed: boolean; $hovering: boolean }>`
  background: linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%);
  width: ${props => (props.$collapsed && !props.$hovering) ? '80px' : '260px'};
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.15);
  z-index: 100;
  position: relative;
`;

const SidebarHeader = styled.div<{ $collapsed: boolean; $hovering: boolean }>`
  padding: 2rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

const BrandIcon = styled.span`
  font-size: 1.8rem;
`;

const BrandName = styled.span<{ $visible: boolean }>`
  font-size: 1.4rem;
  font-weight: 700;
  background: linear-gradient(135deg, #f97316 0%, #fb923c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: ${props => props.$visible ? 1 : 0};
  transform: ${props => props.$visible ? 'translateX(0)' : 'translateX(-4px)'};
  transition: opacity 220ms ease-out, transform 220ms ease-out;
  will-change: opacity, transform;
  white-space: nowrap;
`;

const CollapseBtn = styled.button`
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  border: none;
  color: #ffffff;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, background 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  flex-shrink: 0;
  font-size: 1rem;
  font-weight: bold;

  &:hover {
    transform: scale(1.06);
  }
`;

const SidebarNav = styled.nav`
  flex: 1;
  padding: 1.5rem 0;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(249, 115, 22, 0.3);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.1);
  }

    &::-webkit-scrollbar-thumb {
    background: transparent;
  }
  &::-webkit-scrollbar {
    width: 0;
  }
`;

const NavItem = styled(Link) <{ $active: boolean, $isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding:${props => props.$isCollapsed ? '1rem' : '1rem 1.5rem'};
  color: ${props => props.$active ? '#fff' : '#94a3b8'};
  text-decoration: none;
  transition: all 0.3s;
  position: relative;
  margin: 0.3rem 0.75rem;
  border-radius: 10px;
  background: ${props => props.$active ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' : 'transparent'};

  &:hover {
    background: ${props => props.$active
    ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
    : 'rgba(249, 115, 22, 0.1)'};
    color: ${props => props.$active ? '#fff' : '#f97316'};
    transform: translateX(4px);
  }
`;

const NavIcon = styled.span`
  font-size: 1.4rem;
  min-width: 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 20px;
    height: 20px;
    color: inherit;
    stroke: currentColor;
    display: block;
  }
`;

const NavLabel = styled.span<{ $visible: boolean }>`
  font-weight: 600;
  font-size: 0.95rem;
  opacity: ${props => props.$visible ? 1 : 0};
  transition: opacity 0.3s ease;
  white-space: nowrap;
`;

const MainContent = styled.main`
  flex: 1;
  overflow-y: auto;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
`;

const BrandLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const isActive = (path: string) => location.pathname === path;
  const showContent = !isSidebarCollapsed || isHovering;

  const menuItems = [
    { path: '/create-event', icon: <Plus size={20} />, label: 'New Event' },
    { path: '/sync', icon: <RefreshCw size={20} />, label: 'Sync' },
    { path: '/notifications', icon: <Bell size={20} />, label: 'Notifications' },
    { path: '/calendar-settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <LayoutContainer>
      <Sidebar
        $collapsed={isSidebarCollapsed}
        $hovering={isHovering}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <SidebarHeader $collapsed={isSidebarCollapsed} $hovering={isHovering}>
          <BrandLink to="/">
            <BrandIcon>⏰</BrandIcon>
            <BrandName $visible={showContent}>TimeBuddy</BrandName>
          </BrandLink>
          {showContent && (
            <CollapseBtn
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isSidebarCollapsed ? '→' : '←'}
            </CollapseBtn>
          )}
        </SidebarHeader>

        <SidebarNav>
          {menuItems.map((item) => (
            <NavItem
              key={item.path}
              to={item.path}
              $active={isActive(item.path)}
              $isCollapsed={!showContent}
              title={isSidebarCollapsed && !isHovering ? item.label : ''}
            >
              <NavIcon>{item.icon}</NavIcon>
              {showContent &&
                <NavLabel $visible={showContent}>{item.label}</NavLabel>
              }
            </NavItem>
          ))}
        </SidebarNav>
      </Sidebar>

      <MainContent>{children}</MainContent>
    </LayoutContainer>
  );
};

export default Layout;
