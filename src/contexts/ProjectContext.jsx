import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { get, post, put, del } from '../api/request';
import { useAuth } from './AuthContext';

const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProjectState] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const data = await get('/projects');
      const list = data || [];
      setProjects(list);

      const savedProjectId = localStorage.getItem('tm_current_project');
      if (savedProjectId && list.length > 0) {
        const saved = list.find((p) => String(p.projectId) === savedProjectId);
        if (saved) {
          setCurrentProjectState(saved);
        } else {
          setCurrentProjectState(list[0]);
          localStorage.setItem('tm_current_project', String(list[0].projectId));
        }
      } else if (list.length > 0 && !currentProject) {
        setCurrentProjectState(list[0]);
        localStorage.setItem('tm_current_project', String(list[0].projectId));
      }
      return list;
    } catch (err) {
      console.error('Failed to fetch projects:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [currentProject]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchProjects();
    } else {
      setProjects([]);
      setCurrentProjectState(null);
    }
  }, [isAuthenticated]);

  const setCurrentProject = useCallback((project) => {
    setCurrentProjectState(project);
    if (project) {
      localStorage.setItem('tm_current_project', String(project.projectId));
    } else {
      localStorage.removeItem('tm_current_project');
    }
  }, []);

  const createProject = useCallback(async (projectData) => {
    const data = await post('/projects', projectData);
    const created = data;
    setProjects((prev) => [...prev, created]);
    return created;
  }, []);

  const updateProject = useCallback(async (id, projectData) => {
    const data = await put(`/projects/${id}`, projectData);
    const updated = data;
    setProjects((prev) => prev.map((p) => (p.projectId === id ? updated : p)));
    if (currentProject?.projectId === id) {
      setCurrentProjectState(updated);
    }
    return updated;
  }, [currentProject]);

  const deleteProject = useCallback(async (id) => {
    await del(`/projects/${id}`);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (currentProject?.projectId === id) {
      setCurrentProjectState(null);
      localStorage.removeItem('tm_current_project');
    }
  }, [currentProject]);

  const value = {
    projects,
    currentProject,
    loading,
    fetchProjects,
    setCurrentProject,
    createProject,
    updateProject,
    deleteProject,
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}

export default ProjectContext;
