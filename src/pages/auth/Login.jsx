import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLocale } from '../../contexts/LocaleContext';
import './Auth.css';

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();
  const { t } = useLocale();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!loginId.trim() || !password) {
      setError(t('auth.loginValidation'));
      return;
    }

    setSubmitting(true);
    try {
      await login(loginId.trim(), password);
    } catch (err) {
      setError(err.message || t('auth.loginError'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="8" fill="#1a73e8" />
              <path d="M11 13h18M11 20h12M11 27h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="auth-title">TaskManager</h1>
          <p className="auth-subtitle">{t('auth.signInTitle')}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="loginId" className="form-label">{t('auth.loginId')}</label>
            <input
              id="loginId"
              type="text"
              className="form-input"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder={t('auth.loginIdPlaceholder')}
              autoComplete="username"
              autoFocus
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">{t('auth.password')}</label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('auth.passwordPlaceholder')}
              autoComplete="current-password"
              disabled={submitting}
            />
          </div>

          <button type="submit" className="auth-submit" disabled={submitting}>
            {submitting ? t('auth.signingIn') : t('auth.signIn')}
          </button>
        </form>

        <div className="auth-footer">
          <span>{t('auth.noAccount')}</span>
          <Link to="/register">{t('auth.createOne')}</Link>
        </div>
      </div>
    </div>
  );
}
