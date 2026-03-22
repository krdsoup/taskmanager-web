import { useState, useEffect, useCallback, useMemo } from 'react';
import { useProject } from '../../contexts/ProjectContext';
import { useLocale } from '../../contexts/LocaleContext';
import { get } from '../../api/request';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import TaskDetail from './TaskDetail';
import TaskCreateModal from './TaskCreateModal';
import { getStatuses, getPriorities, getTaskTypes } from '../../constants/task';
import { formatDate } from '../../utils/date';
import './TaskList.css';

export default function TaskList() {
  const { currentProject } = useProject();
  const { t } = useLocale();
  const STATUSES = getStatuses(t);
  const PRIORITIES = getPriorities(t);
  const TASK_TYPES = getTaskTypes(t);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPriority, setFilterPriority] = useState('ALL');
  const [filterType, setFilterType] = useState('ALL');
  const [filterAssignee, setFilterAssignee] = useState('ALL');
  const [sortField, setSortField] = useState('taskKey');
  const [sortDir, setSortDir] = useState('asc');

  const projectId = currentProject?.projectId;

  const fetchTasks = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const data = await get(`/projects/${projectId}/tasks`);
      setTasks(data || []);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const assignees = useMemo(() => {
    const set = new Set();
    tasks.forEach((t) => {
      if (t.assigneeName) set.add(t.assigneeName);
    });
    return Array.from(set).sort();
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (filterStatus !== 'ALL') {
      result = result.filter((t) => t.status === filterStatus);
    }
    if (filterPriority !== 'ALL') {
      result = result.filter((t) => t.priority === filterPriority);
    }
    if (filterType !== 'ALL') {
      result = result.filter((t) => t.taskType === filterType);
    }
    if (filterAssignee !== 'ALL') {
      result = result.filter((t) => t.assigneeName === filterAssignee);
    }

    result.sort((a, b) => {
      let valA = a[sortField] || '';
      let valB = b[sortField] || '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [tasks, filterStatus, filterPriority, filterType, filterAssignee, sortField, sortDir]);

  function handleSort(field) {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  }

  function renderSortIcon(field) {
    if (sortField !== field) return null;
    return <span className="sort-icon">{sortDir === 'asc' ? '\u25B2' : '\u25BC'}</span>;
  }

  function handleTaskUpdated(updatedTask) {
    setTasks((prev) =>
      prev.map((t) => (t.taskId === updatedTask.taskId ? updatedTask : t))
    );
    setSelectedTask(updatedTask);
  }


  if (!currentProject) {
    return (
      <EmptyState
        title={t('board.noProject')}
        description={t('board.noProjectDesc')}
      />
    );
  }

  if (loading) {
    return <Loading message={t('task.listLoading')} />;
  }

  return (
    <div className="task-list-page">
      <div className="task-list-header">
        <h1 className="task-list-title">{`${currentProject.projectName} ${t('task.listTitle')}`}</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          {t('task.createBtn')}
        </button>
      </div>

      <div className="task-list-filters">
        <select
          className="filter-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">{t('task.allStatuses')}</option>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>

        <select
          className="filter-select"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="ALL">{t('task.allPriorities')}</option>
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>

        <select
          className="filter-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="ALL">{t('task.allTypes')}</option>
          {TASK_TYPES.map((tp) => (
            <option key={tp.value} value={tp.value}>{tp.label}</option>
          ))}
        </select>

        <select
          className="filter-select"
          value={filterAssignee}
          onChange={(e) => setFilterAssignee(e.target.value)}
        >
          <option value="ALL">{t('task.allAssignees')}</option>
          {assignees.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <EmptyState
          title={t('task.noTasks')}
          description={tasks.length === 0
            ? t('task.noTasksCreate')
            : t('task.noTasksFilter')}
          action={tasks.length === 0 ? (
            <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
              {t('task.createTitle')}
            </button>
          ) : null}
        />
      ) : (
        <div className="task-table-wrapper">
          <table className="task-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('taskKey')}>{t('task.key')} {renderSortIcon('taskKey')}</th>
                <th onClick={() => handleSort('title')}>{t('task.title')} {renderSortIcon('title')}</th>
                <th onClick={() => handleSort('type')}>{t('task.type')} {renderSortIcon('type')}</th>
                <th onClick={() => handleSort('status')}>{t('task.status')} {renderSortIcon('status')}</th>
                <th onClick={() => handleSort('priority')}>{t('task.priority')} {renderSortIcon('priority')}</th>
                <th onClick={() => handleSort('assigneeName')}>{t('task.assignee')} {renderSortIcon('assigneeName')}</th>
                <th onClick={() => handleSort('dueDate')}>{t('task.dueDate')} {renderSortIcon('dueDate')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.taskId} onClick={() => setSelectedTask(task)} className="task-row">
                  <td className="task-key-cell">{task.taskKey}</td>
                  <td className="task-title-cell">
                    {task.title}
                    {task.checklistTotal > 0 && (
                      <span className={`task-checklist-badge ${task.checklistChecked === task.checklistTotal ? 'task-checklist-badge-done' : ''}`}>
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {task.checklistChecked}/{task.checklistTotal}
                      </span>
                    )}
                  </td>
                  <td>{task.taskType && <Badge type="taskType" value={task.taskType} />}</td>
                  <td><Badge type="status" value={task.status} /></td>
                  <td><Badge type="priority" value={task.priority || 'MEDIUM'} /></td>
                  <td>
                    {task.assigneeName ? (
                      <span className="assignee-cell">
                        <span className="mini-avatar">{task.assigneeName.charAt(0).toUpperCase()}</span>
                        {task.assigneeName}
                      </span>
                    ) : (
                      <span className="unassigned">{t('common.unassigned')}</span>
                    )}
                  </td>
                  <td className="date-cell">{formatDate(task.dueDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdated={handleTaskUpdated}
          onDeleted={(taskId) => {
            setTasks((prev) => prev.filter((t) => t.taskId !== taskId));
            setSelectedTask(null);
          }}
        />
      )}

      {showCreate && (
        <TaskCreateModal
          projectId={currentProject.projectId}
          onClose={() => setShowCreate(false)}
          onCreated={() => {
            fetchTasks();
            setShowCreate(false);
          }}
        />
      )}
    </div>
  );
}
