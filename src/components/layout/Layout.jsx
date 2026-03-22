import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { ProjectProvider } from '../../contexts/ProjectContext';
import Sidebar from './Sidebar';
import Header from './Header';
import Loading from '../common/Loading';
import './Layout.css';

export default function Layout() {
  const { isAuthenticated, loading } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (loading) {
    return (
      <div className="layout-loading">
        <Loading message="Loading application..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <ProjectProvider>
      <div className={`layout ${sidebarCollapsed ? 'layout-sidebar-collapsed' : ''}`}>
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <div className="layout-main">
          <Header />
          <main className="layout-content">
            <Outlet />
          </main>
        </div>
      </div>
    </ProjectProvider>
  );
}
