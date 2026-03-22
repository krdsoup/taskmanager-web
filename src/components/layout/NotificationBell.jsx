import { useState, useEffect, useRef, useCallback } from 'react';
import { get, put } from '../../api/request';
import { useAuth } from '../../contexts/AuthContext';
import { useLocale } from '../../contexts/LocaleContext';
import useClickOutside from '../../hooks/useClickOutside';
import { formatDateTime } from '../../utils/date';
import './NotificationBell.css';

export default function NotificationBell() {
  const { isAuthenticated } = useAuth();
  const { t } = useLocale();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const fetchUnreadCount = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await get('/notifications/unread-count');
      const result = data;
      setUnreadCount(result?.count || 0);
    } catch {
      // ignore
    }
  }, [isAuthenticated]);

  // Poll unread count every 30 seconds
  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [fetchUnreadCount]);

  async function handleOpen() {
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    setIsOpen(true);
    try {
      const data = await get('/notifications');
      setNotifications(data || []);
    } catch {
      setNotifications([]);
    }
  }

  async function handleMarkAsRead(notificationId) {
    try {
      await put(`/notifications/${notificationId}/read`);
      setNotifications((prev) =>
        prev.map((n) =>
          n.notificationId === notificationId ? { ...n, isRead: 'Y' } : n
        )
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch {
      // ignore
    }
  }

  async function handleMarkAllAsRead() {
    try {
      await put('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: 'Y' })));
      setUnreadCount(0);
    } catch {
      // ignore
    }
  }

  useClickOutside(containerRef, useCallback(() => setIsOpen(false), []));

  function formatTime(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return t('notification.justNow');
    if (diffMin < 60) return t('notification.minutesAgo', { n: diffMin });
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return t('notification.hoursAgo', { n: diffHours });
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays >= 7) return formatDateTime(dateStr);
    return t('notification.daysAgo', { n: diffDays });
  }

  return (
    <div className="notification-bell" ref={containerRef}>
      <button className="notification-bell-btn" onClick={handleOpen} title={t('notification.title')}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 2a5 5 0 0 0-5 5v3l-1.3 2.6A.75.75 0 0 0 4.37 14h11.26a.75.75 0 0 0 .67-1.4L15 10V7a5 5 0 0 0-5-5z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <path d="M8 14a2 2 0 1 0 4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-dropdown-header">
            <span className="notification-dropdown-title">{t('notification.title')}</span>
            {unreadCount > 0 && (
              <button className="notification-mark-all" onClick={handleMarkAllAsRead}>
                {t('notification.markAllRead')}
              </button>
            )}
          </div>
          <div className="notification-dropdown-list">
            {notifications.length === 0 ? (
              <div className="notification-empty">{t('notification.empty')}</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.notificationId}
                  className={`notification-item ${n.isRead === 'N' ? 'unread' : ''}`}
                  onClick={() => n.isRead === 'N' && handleMarkAsRead(n.notificationId)}
                >
                  <div className="notification-item-icon">
                    {n.type === 'PROJECT_INVITE' ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 1v6m0 0v6m0-6h6m-6 0H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>
                  <div className="notification-item-content">
                    <span className="notification-item-title">{n.title}</span>
                    {n.message && <span className="notification-item-message">{n.message}</span>}
                    <span className="notification-item-time">{formatTime(n.createdAt)}</span>
                  </div>
                  {n.isRead === 'N' && <span className="notification-item-dot" />}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
