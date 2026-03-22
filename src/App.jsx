import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LocaleProvider } from './contexts/LocaleContext';
import Layout from './components/layout/Layout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import Board from './pages/board/Board';
import TaskList from './pages/task/TaskList';
import ProjectCreate from './pages/project/ProjectCreate';
import WebhookSettings from './pages/webhook/WebhookSettings';

function App() {
  return (
    <LocaleProvider>
    <AuthProvider>
      <Routes>
        {/* Auth pages (no layout) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Layout-wrapped pages */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/board" element={<Board />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/projects/new" element={<ProjectCreate />} />
          <Route path="/projects/:id/settings" element={<ProjectCreate />} />
          <Route path="/projects/:id/webhooks" element={<WebhookSettings />} />
        </Route>

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
    </LocaleProvider>
  );
}

export default App;
