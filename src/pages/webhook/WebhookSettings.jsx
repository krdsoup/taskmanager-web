import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLocale } from '../../contexts/LocaleContext';
import { get, post, put, del } from '../../api/request';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import './WebhookSettings.css';

const WEBHOOK_EVENT_VALUES = ['TASK_CREATED', 'TASK_UPDATED', 'TASK_STATUS_CHANGED', 'TASK_DELETED', 'COMMENT_ADDED', 'MEMBER_ADDED', 'MEMBER_REMOVED'];

export default function WebhookSettings() {
  const { id: projectId } = useParams();
  const navigate = useNavigate();
  const { t } = useLocale();
  const [webhooks, setWebhooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingWebhook, setEditingWebhook] = useState(null);
  const [error, setError] = useState('');

  const fetchWebhooks = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const data = await get(`/projects/${projectId}/webhooks`);
      setWebhooks(data || []);
    } catch (err) {
      console.error('Failed to fetch webhooks:', err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchWebhooks();
  }, [fetchWebhooks]);

  useEffect(() => {
    if (!projectId) return;
    get(`/projects/${projectId}`)
      .then((data) => setProjectName(data?.projectName || ''))
      .catch(() => {});
  }, [projectId]);

  function handleCreate() {
    setEditingWebhook(null);
    setShowModal(true);
  }

  function handleEdit(webhook) {
    setEditingWebhook(webhook);
    setShowModal(true);
  }

  async function handleDelete(webhookId) {
    if (!window.confirm(t('webhook.deleteConfirm'))) return;
    try {
      await del(`/projects/${projectId}/webhooks/${webhookId}`);
      setWebhooks((prev) => prev.filter((w) => w.webhookId !== webhookId));
    } catch (err) {
      setError(err.message || t('webhook.deleteError'));
    }
  }

  async function handleToggleActive(webhook) {
    try {
      const updated = {
        ...webhook,
        active: webhook.active === 'Y' ? 'N' : 'Y',
      };
      const result = await put(`/projects/${projectId}/webhooks/${webhook.webhookId}`, updated);
      setWebhooks((prev) =>
        prev.map((w) => (w.webhookId === webhook.webhookId ? result : w))
      );
    } catch (err) {
      setError(err.message || t('webhook.updateError'));
    }
  }

  function handleSaved(saved) {
    if (editingWebhook) {
      setWebhooks((prev) =>
        prev.map((w) => (w.webhookId === saved.webhookId ? saved : w))
      );
    } else {
      setWebhooks((prev) => [saved, ...prev]);
    }
    setShowModal(false);
  }

  if (loading) {
    return <Loading message={t('common.loading')} />;
  }

  return (
    <div className="webhook-settings">
      <div className="webhook-header">
        <div className="webhook-header-left">
          <button className="btn-back" onClick={() => navigate(`/projects/${projectId}/settings`)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div>
            <h1 className="webhook-title">{t('webhook.title')}</h1>
            {projectName && <span className="webhook-project-name">{projectName}</span>}
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleCreate}>
          {t('webhook.addWebhook')}
        </button>
      </div>

      {error && <div className="webhook-error">{error}</div>}

      <div className="webhook-description">
        {t('webhook.description')}
      </div>

      {webhooks.length === 0 ? (
        <EmptyState
          title={t('webhook.noWebhooks')}
          description={t('webhook.noWebhooksDesc')}
          action={
            <button className="btn btn-primary" onClick={handleCreate}>
              {t('webhook.addBtn')}
            </button>
          }
        />
      ) : (
        <div className="webhook-list">
          {webhooks.map((webhook) => (
            <div key={webhook.webhookId} className={`webhook-card ${webhook.active === 'N' ? 'webhook-inactive' : ''}`}>
              <div className="webhook-card-header">
                <div className="webhook-card-info">
                  <span className="webhook-card-name">{webhook.name}</span>
                  <span className="webhook-card-url">{webhook.url}</span>
                </div>
                <div className="webhook-card-actions">
                  <label className="webhook-toggle" title={webhook.active === 'Y' ? t('webhook.active') : t('webhook.inactive')}>
                    <input
                      type="checkbox"
                      checked={webhook.active === 'Y'}
                      onChange={() => handleToggleActive(webhook)}
                    />
                    <span className="webhook-toggle-slider" />
                  </label>
                  <button className="btn-icon" onClick={() => handleEdit(webhook)} title={t('common.edit')}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M11.5 2.5a1.41 1.41 0 0 1 2 2L5 13l-3 1 1-3 8.5-8.5z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button className="btn-icon btn-icon-danger" onClick={() => handleDelete(webhook.webhookId)} title={t('common.delete')}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 4h10M5.5 4V3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1M6.5 7v4M9.5 7v4M4.5 4l.5 9a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1l.5-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="webhook-card-events">
                {webhook.events.split(',').map((event) => {
                  const trimmed = event.trim();
                  return (
                    <span key={event} className="webhook-event-tag">
                      {t('webhook.' + trimmed) || trimmed}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <WebhookFormModal
          projectId={projectId}
          webhook={editingWebhook}
          onClose={() => setShowModal(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}

function WebhookFormModal({ projectId, webhook, onClose, onSaved }) {
  const { t } = useLocale();
  const isEdit = !!webhook;
  const [form, setForm] = useState({
    name: webhook?.name || '',
    url: webhook?.url || '',
    secret: webhook?.secret || '',
    events: webhook?.events ? webhook.events.split(',').map((e) => e.trim()) : [],
    active: webhook?.active || 'Y',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleEventToggle(eventValue) {
    setForm((prev) => {
      const events = prev.events.includes(eventValue)
        ? prev.events.filter((e) => e !== eventValue)
        : [...prev.events, eventValue];
      return { ...prev, events };
    });
  }

  function handleSelectAll() {
    const allSelected = form.events.length === WEBHOOK_EVENT_VALUES.length;
    setForm((prev) => ({
      ...prev,
      events: allSelected ? [] : [...WEBHOOK_EVENT_VALUES],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError(t('webhook.nameRequired'));
      return;
    }
    if (!form.url.trim()) {
      setError(t('webhook.urlRequired'));
      return;
    }
    if (form.events.length === 0) {
      setError(t('webhook.eventsRequired'));
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        url: form.url.trim(),
        secret: form.secret.trim() || null,
        events: form.events.join(','),
        active: form.active,
      };

      let result;
      if (isEdit) {
        result = await put(`/projects/${projectId}/webhooks/${webhook.webhookId}`, payload);
      } else {
        result = await post(`/projects/${projectId}/webhooks`, payload);
      }
      onSaved(result);
    } catch (err) {
      setError(err.message || t('webhook.saveError'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal isOpen={true} onClose={onClose} title={isEdit ? t('webhook.editWebhook') : t('webhook.addBtn')} size="medium">
      <form className="webhook-form" onSubmit={handleSubmit}>
        {error && <div className="webhook-form-error">{error}</div>}

        <div className="form-group">
          <label className="form-label">{t('webhook.nameLabel')}</label>
          <input
            name="name"
            className="form-input"
            value={form.name}
            onChange={handleChange}
            placeholder={t('webhook.namePlaceholder')}
            disabled={submitting}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label className="form-label">{t('webhook.urlLabel')}</label>
          <input
            name="url"
            className="form-input"
            value={form.url}
            onChange={handleChange}
            placeholder={t('webhook.urlPlaceholder')}
            disabled={submitting}
          />
          <span className="form-hint">{t('webhook.urlHint')}</span>
        </div>

        <div className="form-group">
          <label className="form-label">{t('webhook.secretLabel')}</label>
          <input
            name="secret"
            className="form-input"
            value={form.secret}
            onChange={handleChange}
            placeholder={t('webhook.secretPlaceholder')}
            disabled={submitting}
          />
          <span className="form-hint">{t('webhook.secretHint')}</span>
        </div>

        <div className="form-group">
          <label className="form-label">{t('webhook.eventsLabel')}</label>
          <div className="webhook-events-select">
            <label className="webhook-event-option webhook-event-all">
              <input
                type="checkbox"
                checked={form.events.length === WEBHOOK_EVENT_VALUES.length}
                onChange={handleSelectAll}
              />
              <span>{t('common.selectAll')}</span>
            </label>
            {WEBHOOK_EVENT_VALUES.map((evt) => (
              <label key={evt} className="webhook-event-option">
                <input
                  type="checkbox"
                  checked={form.events.includes(evt)}
                  onChange={() => handleEventToggle(evt)}
                />
                <span>{t('webhook.' + evt)}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? t('common.saving') : isEdit ? t('project.saveChanges') : t('webhook.createWebhook')}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {t('common.cancel')}
          </button>
        </div>
      </form>
    </Modal>
  );
}
