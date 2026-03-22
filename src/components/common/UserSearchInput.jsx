import { useState, useRef, useEffect, useCallback } from 'react';
import { get } from '../../api/request';
import { useLocale } from '../../contexts/LocaleContext';
import useClickOutside from '../../hooks/useClickOutside';
import './UserSearchInput.css';

export default function UserSearchInput({ excludeProjectId, onSelect, placeholder }) {
  const { t } = useLocale();
  const resolvedPlaceholder = placeholder || t('userSearch.placeholder');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ keyword: query.trim() });
        if (excludeProjectId) params.set('excludeProjectId', excludeProjectId);
        const data = await get(`/users/search?${params}`);
        setResults(data || []);
        setIsOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query, excludeProjectId]);

  useClickOutside(containerRef, useCallback(() => setIsOpen(false), []));

  function handleSelect(user) {
    onSelect(user);
    setQuery('');
    setResults([]);
    setIsOpen(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  }

  return (
    <div className="user-search" ref={containerRef}>
      <div className="user-search-input-wrapper">
        <svg className="user-search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          className="user-search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (results.length > 0) setIsOpen(true); }}
          onKeyDown={handleKeyDown}
          placeholder={resolvedPlaceholder}
        />
        {loading && <span className="user-search-spinner" />}
      </div>

      {isOpen && (
        <div className="user-search-dropdown">
          {results.length === 0 ? (
            <div className="user-search-empty">{t('userSearch.noResults')}</div>
          ) : (
            results.map((user) => (
              <div
                key={user.userId}
                className="user-search-item"
                onMouseDown={() => handleSelect(user)}
              >
                <span className="user-search-avatar">
                  {(user.userName || 'U').charAt(0).toUpperCase()}
                </span>
                <div className="user-search-info">
                  <span className="user-search-name">{user.userName}</span>
                  <span className="user-search-meta">{user.loginId}{user.email ? ` · ${user.email}` : ''}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
