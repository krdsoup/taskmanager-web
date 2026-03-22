import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../../contexts/ProjectContext';
import { useLocale } from '../../contexts/LocaleContext';
import { get, post, del } from '../../api/request';
import Loading from '../../components/common/Loading';
import UserSearchInput from '../../components/common/UserSearchInput';
import './ProjectCreate.css';

export default function ProjectCreate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createProject, updateProject } = useProject();
  const { t } = useLocale();

  const isEdit = !!id;

  const [form, setForm] = useState({
    projectKey: '',
    projectName: '',
    description: '',
  });
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchProject = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await get(`/projects/${id}`);
      const project = data;
      setForm({
        projectKey: project.projectKey || '',
        projectName: project.projectName || '',
        description: project.description || '',
      });
    } catch (err) {
      setError(t('project.loadError'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchMembers = useCallback(async () => {
    if (!id) return;
    try {
      const data = await get(`/projects/${id}/members`);
      setMembers(data || []);
    } catch (err) {
      console.error('Failed to fetch members:', err);
    }
  }, [id]);

  useEffect(() => {
    fetchProject();
    fetchMembers();
  }, [fetchProject, fetchMembers]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.projectName.trim()) {
      setError(t('project.nameRequired'));
      return;
    }
    if (!isEdit && !form.projectKey.trim()) {
      setError(t('project.keyRequired'));
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit) {
        await updateProject(parseInt(id, 10), {
          projectName: form.projectName.trim(),
          description: form.description.trim(),
        });
        navigate('/dashboard');
      } else {
        const created = await createProject({
          projectKey: form.projectKey.trim().toUpperCase(),
          projectName: form.projectName.trim(),
          description: form.description.trim(),
        });
        if (created?.projectId) {
          navigate(`/projects/${created.projectId}/settings`);
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      setError(err.message || t('project.saveError'));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSearchSelect(user) {
    try {
      await post(`/projects/${id}/members`, { userId: user.userId });
      await fetchMembers();
      setSuccessMsg(t('project.memberAdded', { name: user.userName || user.loginId }));
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(err.message || t('project.addMemberError'));
    }
  }

  async function handleRemoveMember(userId) {
    if (!window.confirm(t('project.removeConfirm'))) return;
    try {
      await del(`/projects/${id}/members/${userId}`);
      setMembers((prev) => prev.filter((m) => m.userId !== userId));
    } catch (err) {
      setError(err.message || t('project.removeMemberError'));
    }
  }

  if (loading) {
    return <Loading message={t('common.loading')} />;
  }

  return (
    <div className="project-create">
      <div className="project-create-header">
        <h1 className="project-create-title">{isEdit ? t('project.settings') : t('project.create')}</h1>
      </div>

      {isEdit && (
        <nav className="project-settings-nav">
          <span className="project-settings-nav-item active">{t('project.general')}</span>
          <span
            className="project-settings-nav-item"
            onClick={() => navigate(`/projects/${id}/webhooks`)}
          >
            {t('project.webhooks')}
          </span>
        </nav>
      )}

      <div className="project-create-content">
        <form className="project-form" onSubmit={handleSubmit}>
          {error && <div className="project-error">{error}</div>}
          {successMsg && <div className="project-success">{successMsg}</div>}

          <div className="form-group">
            <label className="form-label">{t('project.projectKey')}</label>
            <input
              name="projectKey"
              className="form-input"
              value={form.projectKey}
              onChange={handleChange}
              placeholder={t('project.projectKeyPlaceholder')}
              disabled={isEdit || submitting}
              maxLength={10}
              style={{ textTransform: 'uppercase' }}
            />
            <span className="form-hint">{t('project.projectKeyHint')}</span>
          </div>

          <div className="form-group">
            <label className="form-label">{t('project.projectName')}</label>
            <input
              name="projectName"
              className="form-input"
              value={form.projectName}
              onChange={handleChange}
              placeholder={t('project.projectNamePlaceholder')}
              disabled={submitting}
              autoFocus={!isEdit}
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('project.description')}</label>
            <textarea
              name="description"
              className="form-input form-textarea"
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder={t('project.descriptionPlaceholder')}
              disabled={submitting}
            />
            <span className="form-hint">{t('common.markdownSupported')}</span>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? t('common.saving') : isEdit ? t('project.saveChanges') : t('project.createProject')}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
              {t('common.cancel')}
            </button>
          </div>
        </form>

        {isEdit && (
          <div className="project-members-section">
            <h2 className="members-title">{t('project.members')}</h2>

            <div className="add-member-row">
              <UserSearchInput
                excludeProjectId={parseInt(id, 10)}
                onSelect={handleSearchSelect}
                placeholder={t('project.searchUsers')}
              />
            </div>

            <div className="members-list">
              {members.length === 0 && (
                <p className="no-members">{t('project.noMembers')}</p>
              )}
              {members.map((member) => (
                <div key={member.userId} className="member-item">
                  <span className="member-avatar">
                    {(member.userName || 'U').charAt(0).toUpperCase()}
                  </span>
                  <div className="member-info">
                    <span className="member-name">{member.userName}</span>
                    <span className="member-role">{member.role || t('project.memberRole')}</span>
                  </div>
                  <button
                    className="member-remove"
                    onClick={() => handleRemoveMember(member.userId)}
                    title={t('project.removeMember')}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
