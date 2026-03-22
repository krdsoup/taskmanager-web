import { useState, useEffect } from 'react';
import { post, get } from '../../api/request';
import { useLocale } from '../../contexts/LocaleContext';
import Modal from '../../components/common/Modal';
import { getStatuses, getPriorities, getTaskTypes } from '../../constants/task';
import './TaskCreateModal.css';

export default function TaskCreateModal({ projectId, initialStatus, onClose, onCreated }) {
  const { t } = useLocale();
  const STATUSES = getStatuses(t);
  const PRIORITIES = getPriorities(t);
  const TASK_TYPES = getTaskTypes(t);
  const [form, setForm] = useState({
    title: '',
    description: '',
    taskType: 'TASK',
    priority: 'MEDIUM',
    assigneeId: '',
    dueDate: '',
    status: initialStatus || 'TODO',
  });
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!projectId) return;
    get(`/projects/${projectId}/members`)
      .then((data) => setMembers(data || []))
      .catch(() => {});
  }, [projectId]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.title.trim()) {
      setError(t('task.titleRequired'));
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        projectId,
        assigneeId: form.assigneeId || null,
        dueDate: form.dueDate || null,
      };
      const data = await post(`/projects/${projectId}/tasks`, payload);
      const created = data;
      onCreated(created);
    } catch (err) {
      setError(err.message || t('task.createError'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal isOpen={true} onClose={onClose} title={t('task.createTitle')} size="medium">
      <form className="task-create-form" onSubmit={handleSubmit}>
        {error && <div className="task-create-error">{error}</div>}

        <div className="form-group">
          <label className="form-label">{t('task.title')} *</label>
          <input
            name="title"
            className="form-input"
            value={form.title}
            onChange={handleChange}
            placeholder={t('task.enterTitle')}
            autoFocus
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label className="form-label">{t('task.description')}</label>
          <textarea
            name="description"
            className="form-input form-textarea"
            rows="4"
            value={form.description}
            onChange={handleChange}
            placeholder={t('task.descPlaceholder')}
            disabled={submitting}
          />
          <span className="form-hint">{t('common.markdownSupported')}</span>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('task.type')}</label>
            <select name="taskType" className="form-input" value={form.taskType} onChange={handleChange}>
              {TASK_TYPES.map((tp) => (
                <option key={tp.value} value={tp.value}>{tp.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">{t('task.priority')}</label>
            <select name="priority" className="form-input" value={form.priority} onChange={handleChange}>
              {PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('task.assignee')}</label>
            <select name="assigneeId" className="form-input" value={form.assigneeId} onChange={handleChange}>
              <option value="">{t('common.unassigned')}</option>
              {members.map((m) => (
                <option key={m.userId} value={m.userId}>{m.userName}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">{t('task.dueDate')}</label>
            <input
              name="dueDate"
              type="date"
              className="form-input"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">{t('task.status')}</label>
          <select name="status" className="form-input" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? t('task.creating') : t('task.createTitle')}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {t('common.cancel')}
          </button>
        </div>
      </form>
    </Modal>
  );
}
