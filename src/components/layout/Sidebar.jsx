import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useProject } from '../../contexts/ProjectContext';
import { useLocale } from '../../contexts/LocaleContext';
import './Sidebar.css';

export default function Sidebar({ collapsed, onToggle }) {
  const { projects, currentProject, setCurrentProject } = useProject();
  const { t } = useLocale();
  const [projectListOpen, setProjectListOpen] = useState(true);
  const navigate = useNavigate();

  function handleProjectClick(project) {
    setCurrentProject(project);
    navigate('/board');
  }

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#1a73e8" />
            <path d="M8 9h12M8 14h8M8 19h10" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
          {!collapsed && <span className="sidebar-logo-text">{t('nav.appName')}</span>}
        </div>
        <button className="sidebar-toggle" onClick={onToggle} aria-label={t('nav.toggleSidebar')}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {collapsed ? (
              <path d="M6 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M12 4L7 9l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {!collapsed && <span>{t('nav.dashboard')}</span>}
        </NavLink>
        <NavLink to="/board" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="2" width="4" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="7" y="2" width="4" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="12" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {!collapsed && <span>{t('nav.board')}</span>}
        </NavLink>
        <NavLink to="/tasks" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {!collapsed && <span>{t('nav.tasks')}</span>}
        </NavLink>
      </nav>

      {!collapsed && (
        <div className="sidebar-projects">
          <div className="sidebar-section-header" onClick={() => setProjectListOpen(!projectListOpen)}>
            <span className="sidebar-section-title">{t('nav.projects')}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className={`sidebar-section-arrow ${projectListOpen ? 'open' : ''}`}
            >
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {projectListOpen && (
            <div className="sidebar-project-list">
              {projects.map((project) => (
                <div
                  key={project.projectId}
                  className={`sidebar-project-item ${currentProject?.projectId === project.projectId ? 'active' : ''}`}
                >
                  <button
                    className="sidebar-project-btn"
                    onClick={() => handleProjectClick(project)}
                    title={project.projectName}
                  >
                    <span
                      className="project-avatar"
                      style={{ background: project.color || '#1a73e8' }}
                    >
                      {project.projectKey?.[0] || project.projectName?.[0] || 'P'}
                    </span>
                    <span className="project-name">{project.projectName}</span>
                  </button>
                  <button
                    className="sidebar-project-settings"
                    onClick={(e) => { e.stopPropagation(); navigate(`/projects/${project.projectId}/settings`); }}
                    title={t('nav.projectSettings')}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M5.7 1.05a.7.7 0 0 1 .7-.7h1.2a.7.7 0 0 1 .7.7v.88a4.55 4.55 0 0 1 1.1.46l.62-.62a.7.7 0 0 1 .99 0l.85.85a.7.7 0 0 1 0 .99l-.62.62c.2.35.35.72.46 1.1h.88a.7.7 0 0 1 .7.7v1.2a.7.7 0 0 1-.7.7h-.88a4.55 4.55 0 0 1-.46 1.1l.62.62a.7.7 0 0 1 0 .99l-.85.85a.7.7 0 0 1-.99 0l-.62-.62c-.35.2-.72.35-1.1.46v.88a.7.7 0 0 1-.7.7H6.4a.7.7 0 0 1-.7-.7v-.88a4.55 4.55 0 0 1-1.1-.46l-.62.62a.7.7 0 0 1-.99 0l-.85-.85a.7.7 0 0 1 0-.99l.62-.62A4.55 4.55 0 0 1 2.3 8.23h-.88a.7.7 0 0 1-.7-.7V6.33a.7.7 0 0 1 .7-.7h.88c.11-.38.26-.76.46-1.1l-.62-.62a.7.7 0 0 1 0-.99l.85-.85a.7.7 0 0 1 .99 0l.62.62c.35-.2.72-.35 1.1-.46V1.05zM7 9.1A2.1 2.1 0 1 0 7 4.9a2.1 2.1 0 0 0 0 4.2z" stroke="currentColor" strokeWidth="1" fill="none"/>
                    </svg>
                  </button>
                </div>
              ))}
              <NavLink to="/projects/new" className="sidebar-project-item sidebar-add-project">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>{t('nav.createProject')}</span>
              </NavLink>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
