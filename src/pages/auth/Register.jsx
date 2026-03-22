import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLocale } from '../../contexts/LocaleContext';
import './Auth.css';

export default function Register() {
  const { register, isAuthenticated, loading } = useAuth();
  const { t } = useLocale();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    loginId: '',
    password: '',
    confirmPassword: '',
    userName: '',
    email: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.loginId.trim() || !form.password || !form.userName.trim() || !form.email.trim()) {
      setError(t('auth.fillRequired'));
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError(t('auth.passwordMismatch'));
      return;
    }

    if (form.password.length < 4) {
      setError(t('auth.passwordTooShort'));
      return;
    }

    setSubmitting(true);
    try {
      await register({
        loginId: form.loginId.trim(),
        password: form.password,
        userName: form.userName.trim(),
        email: form.email.trim(),
      });
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(err.message || t('auth.registerError'));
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
          <p className="auth-subtitle">{t('auth.registerTitle')}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="loginId" className="form-label">{t('auth.loginId')} *</label>
            <input
              id="loginId"
              name="loginId"
              type="text"
              className="form-input"
              value={form.loginId}
              onChange={handleChange}
              placeholder={t('auth.loginIdPlaceholder')}
              autoComplete="username"
              autoFocus
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="userName" className="form-label">{t('auth.displayName')} *</label>
            <input
              id="userName"
              name="userName"
              type="text"
              className="form-input"
              value={form.userName}
              onChange={handleChange}
              placeholder={t('auth.displayNamePlaceholder')}
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">{t('auth.email')} *</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              autoComplete="email"
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">{t('auth.passwordLabel')} *</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              value={form.password}
              onChange={handleChange}
              placeholder={t('auth.passwordHint')}
              autoComplete="new-password"
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">{t('auth.confirmPassword')} *</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              className="form-input"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder={t('auth.confirmPasswordPlaceholder')}
              autoComplete="new-password"
              disabled={submitting}
            />
          </div>

          <button type="submit" className="auth-submit" disabled={submitting}>
            {submitting ? t('auth.creatingAccount') : t('auth.createAccount')}
          </button>
        </form>

        <div className="auth-footer">
          <span>{t('auth.hasAccount')}</span>
          <Link to="/login">{t('auth.signIn')}</Link>
        </div>
      </div>
    </div>
  );
}
