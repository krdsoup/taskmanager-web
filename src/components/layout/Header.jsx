import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useProject } from '../../contexts/ProjectContext';
import { useLocale } from '../../contexts/LocaleContext';
import useClickOutside from '../../hooks/useClickOutside';
import NotificationBell from './NotificationBell';
import './Header.css';

export default function Header() {
  const { user, logout } = useAuth();
  const { currentProject } = useProject();
  const { t, locale, setLocale } = useLocale();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, useCallback(() => setDropdownOpen(false), []));

  function handleLogout() {
    setDropdownOpen(false);
    logout();
  }

  const displayName = user?.userName || user?.loginId || 'User';
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <header className="app-header">
      <div className="header-left">
        {currentProject && (
          <div className="header-breadcrumb">
            <span className="breadcrumb-project">{currentProject.projectName}</span>
            <button
              className="header-settings-btn"
              onClick={() => navigate(`/projects/${currentProject.projectId}/settings`)}
              title={t('nav.projectSettings')}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6.5 1.2a.8.8 0 0 1 .8-.8h1.4a.8.8 0 0 1 .8.8v1a5.2 5.2 0 0 1 1.26.52l.71-.71a.8.8 0 0 1 1.13 0l.99.99a.8.8 0 0 1 0 1.13l-.71.71c.22.4.39.82.52 1.26h1a.8.8 0 0 1 .8.8v1.4a.8.8 0 0 1-.8.8h-1a5.2 5.2 0 0 1-.52 1.26l.71.71a.8.8 0 0 1 0 1.13l-.99.99a.8.8 0 0 1-1.13 0l-.71-.71c-.4.22-.82.39-1.26.52v1a.8.8 0 0 1-.8.8H7.3a.8.8 0 0 1-.8-.8v-1a5.2 5.2 0 0 1-1.26-.52l-.71.71a.8.8 0 0 1-1.13 0l-.99-.99a.8.8 0 0 1 0-1.13l.71-.71A5.2 5.2 0 0 1 2.6 9.11h-1a.8.8 0 0 1-.8-.8V6.91a.8.8 0 0 1 .8-.8h1c.13-.44.3-.86.52-1.26l-.71-.71a.8.8 0 0 1 0-1.13l.99-.99a.8.8 0 0 1 1.13 0l.71.71c.4-.22.82-.39 1.26-.52v-1zM8 10.4A2.4 2.4 0 1 0 8 5.6a2.4 2.4 0 0 0 0 4.8z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="header-right">
        <NotificationBell />
        <div className="header-user" ref={dropdownRef}>
          <button
            className="user-button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
          >
            <span className="user-avatar">{initials}</span>
            <span className="user-name">{displayName}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="user-chevron">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="user-dropdown">
              <div className="dropdown-user-info">
                <span className="dropdown-avatar">{initials}</span>
                <div>
                  <div className="dropdown-name">{displayName}</div>
                  <div className="dropdown-email">{user?.email || ''}</div>
                </div>
              </div>
              <div className="dropdown-divider" />
              <button className="dropdown-item" onClick={() => setLocale(locale === 'en' ? 'ko' : 'en')}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2 8h12M8 1.5c-2 2-2 11 0 13M8 1.5c2 2 2 11 0 13" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                {locale === 'en' ? '한국어' : 'English'}
              </button>
              <button className="dropdown-item" onClick={handleLogout}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t('nav.logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
