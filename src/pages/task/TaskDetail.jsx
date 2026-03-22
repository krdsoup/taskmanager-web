import { useState, useEffect, useCallback } from 'react';
import { get, put, post, del, patch } from '../../api/request';
import { useLocale } from '../../contexts/LocaleContext';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import { getStatuses, getPriorities, getTaskTypes } from '../../constants/task';
import MarkdownViewer from '../../components/common/MarkdownViewer';
import { formatDateTime, formatDate } from '../../utils/date';
import './TaskDetail.css';

export default function TaskDetail({ task, onClose, onUpdated, onDeleted }) {
  const { t } = useLocale();
  const STATUSES = getStatuses(t);
  const PRIORITIES = getPriorities(t);
  const TASK_TYPES = getTaskTypes(t);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [checklist, setChecklist] = useState([]);
  const [newCheckItem, setNewCheckItem] = useState('');
  const [editingItemId, setEditingItemId] = useState(null);
  const [editingItemContent, setEditingItemContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        taskType: task.taskType || 'TASK',
        status: task.status || 'TODO',
        priority: task.priority || 'MEDIUM',
        assigneeId: task.assigneeId || '',
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
      });
    }
  }, [task]);

  const taskId = task?.taskId;
  const projectId = task?.projectId;

  const fetchComments = useCallback(async () => {
    if (!taskId) return;
    setLoadingComments(true);
    try {
      const data = await get(`/tasks/${taskId}/comments`);
      setComments(data || []);
    } catch (err) {
      console.error('Failed to fetch comments:', err);
    } finally {
      setLoadingComments(false);
    }
  }, [taskId]);

  const fetchMembers = useCallback(async () => {
    if (!projectId) return;
    try {
      const data = await get(`/projects/${projectId}/members`);
      setMembers(data || []);
    } catch (err) {
      console.error('Failed to fetch members:', err);
    }
  }, [projectId]);

  const fetchChecklist = useCallback(async () => {
    if (!taskId) return;
    try {
      const data = await get(`/tasks/${taskId}/checklist`);
      setChecklist(data || []);
    } catch (err) {
      console.error('Failed to fetch checklist:', err);
    }
  }, [taskId]);

  useEffect(() => {
    fetchComments();
    fetchMembers();
    fetchChecklist();
  }, [fetchComments, fetchMembers, fetchChecklist]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave() {
    setSubmitting(true);
    setError('');
    try {
      const data = await put(`/projects/${task.projectId}/tasks/${task.taskId}`, form);
      const updated = data;
      onUpdated(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message || t('task.saveError'));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(newStatus) {
    try {
      const data = await put(`/projects/${task.projectId}/tasks/${task.taskId}/status`, { status: newStatus });
      const updated = { ...task, status: newStatus };
      onUpdated(updated);
    } catch (err) {
      setError(err.message || t('task.statusError'));
    }
  }

  async function handleAddComment() {
    if (!newComment.trim()) return;
    try {
      await post(`/tasks/${task.taskId}/comments`, { content: newComment.trim() });
      await fetchComments();
      setNewComment('');
    } catch (err) {
      setError(err.message || t('comment.error'));
    }
  }

  async function handleAddCheckItem() {
    if (!newCheckItem.trim()) return;
    try {
      const created = await post(`/tasks/${task.taskId}/checklist`, { content: newCheckItem.trim() });
      setChecklist((prev) => [...prev, created]);
      setNewCheckItem('');
    } catch (err) {
      setError(err.message || t('checklist.error'));
    }
  }

  async function handleToggleCheck(item) {
    const newChecked = item.checked === 'Y' ? 'N' : 'Y';
    try {
      await patch(`/tasks/${task.taskId}/checklist/${item.itemId}/checked`, { checked: newChecked });
      setChecklist((prev) =>
        prev.map((i) => (i.itemId === item.itemId ? { ...i, checked: newChecked } : i))
      );
    } catch (err) {
      setError(err.message || t('checklist.error'));
    }
  }

  async function handleUpdateCheckItem(itemId) {
    if (!editingItemContent.trim()) return;
    try {
      await put(`/tasks/${task.taskId}/checklist/${itemId}`, { content: editingItemContent.trim() });
      setChecklist((prev) =>
        prev.map((i) => (i.itemId === itemId ? { ...i, content: editingItemContent.trim() } : i))
      );
      setEditingItemId(null);
      setEditingItemContent('');
    } catch (err) {
      setError(err.message || t('checklist.error'));
    }
  }

  async function handleDeleteCheckItem(itemId) {
    try {
      await del(`/tasks/${task.taskId}/checklist/${itemId}`);
      setChecklist((prev) => prev.filter((i) => i.itemId !== itemId));
    } catch (err) {
      setError(err.message || t('checklist.error'));
    }
  }

  async function handleDelete() {
    if (!window.confirm(t('task.deleteConfirm'))) return;
    try {
      await del(`/projects/${task.projectId}/tasks/${task.taskId}`);
      onDeleted(task.taskId);
    } catch (err) {
      setError(err.message || t('task.deleteError'));
    }
  }


  return (
    <Modal isOpen={true} onClose={onClose} title={task.taskKey || t('task.taskDetail')} size="large">
      <div className="task-detail">
        {error && <div className="task-detail-error">{error}</div>}

        <div className="task-detail-layout">
          <div className="task-detail-main">
            {editing ? (
              <div className="task-edit-form">
                <div className="form-group">
                  <label className="form-label">{t('task.title')}</label>
                  <input
                    name="title"
                    className="form-input"
                    value={form.title}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t('task.description')}</label>
                  <textarea
                    name="description"
                    className="form-input form-textarea"
                    rows="6"
                    value={form.description}
                    onChange={handleChange}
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

                <div className="form-actions">
                  <button className="btn btn-primary" onClick={handleSave} disabled={submitting}>
                    {submitting ? t('common.saving') : t('common.save')}
                  </button>
                  <button className="btn btn-secondary" onClick={() => setEditing(false)}>
                    {t('common.cancel')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="task-view">
                <h2 className="task-view-title">{task.title}</h2>
                <div className="task-view-description">
                  {task.description ? <MarkdownViewer content={task.description} /> : t('task.noDescription')}
                </div>
              </div>
            )}

            <div className="task-checklist">
              <div className="checklist-header">
                <h3 className="checklist-title">{t('checklist.title')}</h3>
                {checklist.length > 0 && (
                  <span className="checklist-progress">
                    {checklist.filter((i) => i.checked === 'Y').length}/{checklist.length}
                  </span>
                )}
              </div>

              {checklist.length > 0 && (
                <div className="checklist-progress-bar">
                  <div
                    className="checklist-progress-fill"
                    style={{ width: `${(checklist.filter((i) => i.checked === 'Y').length / checklist.length) * 100}%` }}
                  />
                </div>
              )}

              <div className="checklist-items">
                {checklist.map((item) => (
                  <div key={item.itemId} className={`checklist-item ${item.checked === 'Y' ? 'checklist-item-done' : ''}`}>
                    <input
                      type="checkbox"
                      className="checklist-checkbox"
                      checked={item.checked === 'Y'}
                      onChange={() => handleToggleCheck(item)}
                    />
                    {editingItemId === item.itemId ? (
                      <div className="checklist-item-edit">
                        <input
                          className="form-input checklist-edit-input"
                          value={editingItemContent}
                          onChange={(e) => setEditingItemContent(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleUpdateCheckItem(item.itemId);
                            if (e.key === 'Escape') setEditingItemId(null);
                          }}
                          autoFocus
                        />
                        <button className="btn btn-primary btn-sm" onClick={() => handleUpdateCheckItem(item.itemId)}>
                          {t('common.save')}
                        </button>
                        <button className="btn btn-secondary btn-sm" onClick={() => setEditingItemId(null)}>
                          {t('common.cancel')}
                        </button>
                      </div>
                    ) : (
                      <span
                        className="checklist-item-text"
                        onDoubleClick={() => {
                          setEditingItemId(item.itemId);
                          setEditingItemContent(item.content);
                        }}
                      >
                        {item.content}
                      </span>
                    )}
                    {editingItemId !== item.itemId && (
                      <button
                        className="btn-icon btn-icon-danger checklist-delete"
                        onClick={() => handleDeleteCheckItem(item.itemId)}
                        title={t('common.delete')}
                      >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="checklist-add">
                <input
                  className="form-input checklist-add-input"
                  placeholder={t('checklist.addPlaceholder')}
                  value={newCheckItem}
                  onChange={(e) => setNewCheckItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddCheckItem();
                  }}
                />
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleAddCheckItem}
                  disabled={!newCheckItem.trim()}
                >
                  {t('checklist.add')}
                </button>
              </div>
            </div>

            <div className="task-comments">
              <h3 className="comments-title">{t('comment.title')}</h3>
              {loadingComments ? (
                <Loading message={t('comment.loading')} />
              ) : (
                <div className="comments-list">
                  {comments.length === 0 && (
                    <p className="no-comments">{t('comment.none')}</p>
                  )}
                  {comments.map((comment) => (
                    <div key={comment.commentId} className="comment-item">
                      <div className="comment-header">
                        <span className="comment-avatar">
                          {(comment.userName || 'U').charAt(0).toUpperCase()}
                        </span>
                        <span className="comment-author">{comment.userName || t('common.unknown')}</span>
                        <span className="comment-time">{formatDateTime(comment.createdAt)}</span>
                      </div>
                      <div className="comment-body">{comment.content}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="comment-input-area">
                <textarea
                  className="form-input comment-textarea"
                  placeholder={t('comment.placeholder')}
                  rows="3"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                      handleAddComment();
                    }
                  }}
                />
                <button
                  className="btn btn-primary comment-submit"
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                >
                  {t('comment.submit')}
                </button>
              </div>
            </div>
          </div>

          <div className="task-detail-sidebar">
            <div className="detail-field">
              <span className="detail-label">{t('task.status')}</span>
              <div className="status-buttons">
                {STATUSES.map((s) => (
                  <button
                    key={s.value}
                    className={`status-btn ${task.status === s.value ? 'status-btn-active' : ''}`}
                    onClick={() => handleStatusChange(s.value)}
                  >
                    <Badge type="status" value={s.value} />
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-field">
              <span className="detail-label">{t('task.type')}</span>
              <Badge type="taskType" value={task.taskType || 'TASK'} />
            </div>

            <div className="detail-field">
              <span className="detail-label">{t('task.priority')}</span>
              <Badge type="priority" value={task.priority || 'MEDIUM'} />
            </div>

            <div className="detail-field">
              <span className="detail-label">{t('task.assignee')}</span>
              <span className="detail-value">
                {task.assigneeName || t('common.unassigned')}
              </span>
            </div>

            <div className="detail-field">
              <span className="detail-label">{t('task.dueDate')}</span>
              <span className="detail-value">
                {task.dueDate ? formatDate(task.dueDate) : t('common.none')}
              </span>
            </div>

            <div className="detail-field">
              <span className="detail-label">{t('task.reporter')}</span>
              <span className="detail-value">{task.reporterName || '-'}</span>
            </div>

            <div className="detail-field">
              <span className="detail-label">{t('task.created')}</span>
              <span className="detail-value">{formatDateTime(task.createdAt)}</span>
            </div>

            <div className="detail-actions">
              <button className="btn btn-secondary btn-full" onClick={() => setEditing(true)}>
                {t('task.editTask')}
              </button>
              <button className="btn btn-danger btn-full" onClick={handleDelete}>
                {t('task.deleteTask')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
