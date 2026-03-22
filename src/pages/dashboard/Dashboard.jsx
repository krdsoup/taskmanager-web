import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../../contexts/ProjectContext';
import { useLocale } from '../../contexts/LocaleContext';
import { get } from '../../api/request';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import MarkdownViewer from '../../components/common/MarkdownViewer';
import './Dashboard.css';

export default function Dashboard() {
  const { projects, setCurrentProject, loading: projectsLoading } = useProject();
  const { t } = useLocale();
  const [projectStats, setProjectStats] = useState({});
  const [loadingStats, setLoadingStats] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (projects.length === 0) return;

    setLoadingStats(true);
    const promises = projects.map((project) =>
      get(`/projects/${project.projectId}/tasks/stats`)
        .then((data) => {
          const stats = data || {};
          return { projectId: project.projectId, stats };
        })
        .catch(() => ({
          projectId: project.projectId,
          stats: { TODO: 0, IN_PROGRESS: 0, IN_REVIEW: 0, DONE: 0 },
        }))
    );

    Promise.all(promises)
      .then((results) => {
        const statsMap = {};
        results.forEach(({ projectId, stats }) => {
          statsMap[projectId] = stats;
        });
        setProjectStats(statsMap);
      })
      .finally(() => setLoadingStats(false));
  }, [projects]);

  function handleProjectClick(project) {
    setCurrentProject(project);
    navigate('/board');
  }

  if (projectsLoading || loadingStats) {
    return <Loading message={t('dashboard.loading')} />;
  }

  if (projects.length === 0) {
    return (
      <div className="dashboard">
        <h1 className="dashboard-title">{t('dashboard.title')}</h1>
        <EmptyState
          title={t('dashboard.noProjects')}
          description={t('dashboard.noProjectsDesc')}
          action={
            <button className="btn btn-primary" onClick={() => navigate('/projects/new')}>
              {t('dashboard.createProject')}
            </button>
          }
        />
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">{t('dashboard.title')}</h1>
        <button className="btn btn-primary" onClick={() => navigate('/projects/new')}>
          {t('dashboard.newProject')}
        </button>
      </div>

      <div className="dashboard-grid">
        {projects.map((project) => {
          const stats = projectStats[project.projectId] || {};
          const todo = stats.TODO || 0;
          const inProgress = stats.IN_PROGRESS || 0;
          const inReview = stats.IN_REVIEW || 0;
          const done = stats.DONE || 0;
          const total = todo + inProgress + inReview + done;
          const donePercent = total > 0 ? Math.round((done / total) * 100) : 0;

          return (
            <div
              key={project.projectId}
              className="dashboard-card"
              onClick={() => handleProjectClick(project)}
            >
              <div className="card-header">
                <span
                  className="card-avatar"
                  style={{ background: project.color || '#1a73e8' }}
                >
                  {project.projectKey?.[0] || project.projectName?.[0] || 'P'}
                </span>
                <div className="card-info">
                  <h3 className="card-name">{project.projectName}</h3>
                  <span className="card-key">{project.projectKey}</span>
                </div>
              </div>

              {project.description && (
                <div className="card-description markdown-viewer-compact">
                  <MarkdownViewer content={project.description} />
                </div>
              )}

              <div className="card-stats">
                <div className="stat-row">
                  <span className="stat-dot stat-dot-todo" />
                  <span className="stat-label">{t('status.TODO')}</span>
                  <span className="stat-value">{todo}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-dot stat-dot-progress" />
                  <span className="stat-label">{t('status.IN_PROGRESS')}</span>
                  <span className="stat-value">{inProgress}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-dot stat-dot-review" />
                  <span className="stat-label">{t('status.IN_REVIEW')}</span>
                  <span className="stat-value">{inReview}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-dot stat-dot-done" />
                  <span className="stat-label">{t('status.DONE')}</span>
                  <span className="stat-value">{done}</span>
                </div>
              </div>

              <div className="card-progress">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${donePercent}%` }}
                  />
                </div>
                <span className="progress-text">{donePercent}{t('dashboard.complete')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
