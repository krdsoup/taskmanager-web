import { useState, useEffect, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useProject } from '../../contexts/ProjectContext';
import { useLocale } from '../../contexts/LocaleContext';
import { get, put } from '../../api/request';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import TaskDetail from '../task/TaskDetail';
import TaskCreateModal from '../task/TaskCreateModal';
import { getStatuses } from '../../constants/task';
import './Board.css';

export default function Board() {
  const { currentProject } = useProject();
  const { t } = useLocale();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [createStatus, setCreateStatus] = useState(null);

  const COLUMNS = getStatuses(t).map((s) => ({ id: s.value, title: s.label }));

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

  function getColumnTasks(status) {
    return tasks.filter((t) => t.status === status);
  }

  async function handleDragEnd(result) {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const taskId = parseInt(draggableId, 10);
    const newStatus = destination.droppableId;

    setTasks((prev) =>
      prev.map((t) => (t.taskId === taskId ? { ...t, status: newStatus } : t))
    );

    try {
      await put(`/projects/${currentProject.projectId}/tasks/${taskId}/status`, { status: newStatus });
    } catch (err) {
      console.error('Failed to update task status:', err);
      fetchTasks();
    }
  }

  function handleTaskClick(task) {
    setSelectedTask(task);
  }

  function handleTaskUpdated(updatedTask) {
    setTasks((prev) =>
      prev.map((t) => (t.taskId === updatedTask.taskId ? updatedTask : t))
    );
    setSelectedTask(updatedTask);
  }

  function handleTaskCreated() {
    fetchTasks();
    setShowCreate(false);
  }

  function handleAddTask(status) {
    setCreateStatus(status);
    setShowCreate(true);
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
    return <Loading message={t('board.loading')} />;
  }

  return (
    <div className="board">
      <div className="board-header">
        <h1 className="board-title">{`${currentProject.projectName} ${t('board.title')}`}</h1>
        <button className="btn btn-primary" onClick={() => handleAddTask(null)}>
          {t('board.createTask')}
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board-columns">
          {COLUMNS.map((column) => {
            const columnTasks = getColumnTasks(column.id);
            return (
              <div key={column.id} className="board-column">
                <div className="column-header">
                  <span className="column-title">{column.title}</span>
                  <span className="column-count">{columnTasks.length}</span>
                </div>
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      className={`column-body ${snapshot.isDraggingOver ? 'column-drag-over' : ''}`}
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                    >
                      {columnTasks.map((task, index) => (
                        <Draggable
                          key={task.taskId}
                          draggableId={String(task.taskId)}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              className={`board-card ${snapshot.isDragging ? 'card-dragging' : ''}`}
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              onClick={() => handleTaskClick(task)}
                            >
                              <div className="board-card-top">
                                <span className="card-task-key">{task.taskKey}</span>
                                {task.taskType && <Badge type="taskType" value={task.taskType} />}
                              </div>
                              <div className="board-card-title">{task.title}</div>
                              <div className="board-card-bottom">
                                <Badge type="priority" value={task.priority || 'MEDIUM'} />
                                <div className="board-card-meta">
                                  {task.checklistTotal > 0 && (
                                    <span className={`card-checklist-count ${task.checklistChecked === task.checklistTotal ? 'card-checklist-done' : ''}`} title={t('checklist.title')}>
                                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                      {task.checklistChecked}/{task.checklistTotal}
                                    </span>
                                  )}
                                  {task.assigneeName && (
                                    <span className="card-assignee" title={task.assigneeName}>
                                      {task.assigneeName.charAt(0).toUpperCase()}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
                <button
                  className="column-add-btn"
                  onClick={() => handleAddTask(column.id)}
                >
                  {t('board.addTask')}
                </button>
              </div>
            );
          })}
        </div>
      </DragDropContext>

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
          initialStatus={createStatus}
          onClose={() => setShowCreate(false)}
          onCreated={handleTaskCreated}
        />
      )}
    </div>
  );
}
