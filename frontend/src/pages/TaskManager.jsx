import React, { useState, useEffect, useRef } from 'react';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import { taskAPI } from '../services/api';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  
  const formRef = useRef(null); 

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    if (editingTask && formRef.current) {
      setTimeout(() => {
        formRef.current.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }, 150);
    }
  }, [editingTask]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await taskAPI.getAll();
      if (response.data.success) {
        setTasks(response.data.data);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const response = await taskAPI.create(taskData);
      if (response.data.success) {
        await fetchTasks();
        return true;
      }
    } catch (err) {
      console.error('Error creating task:', err);
      setError('Failed to create task');
      return false;
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const response = await taskAPI.update(id, taskData);
      if (response.data.success) {
        await fetchTasks();
        setEditingTask(null);
        return true;
      }
    } catch (err) {
      console.error('Error updating task:', err);
      setError('Failed to update task');
      return false;
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const response = await taskAPI.delete(id);
      if (response.data.success) {
        await fetchTasks();
      }
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task');
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
  };

  const handleFormSubmit = async (taskData) => {
    if (editingTask) {
      await handleUpdateTask(editingTask._id, taskData);
    } else {
      await handleCreateTask(taskData);
    }
  };

  const filteredTasks = statusFilter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === statusFilter);

  const statusCounts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    'in progress': tasks.filter(t => t.status === 'in progress').length,
    completed: tasks.filter(t => t.status === 'completed').length
  };

  const statusColors = {
    'all': 'primary',
    'pending': 'warning',
    'in progress': 'info',
    'completed': 'success'
  };

  return (
    <div className="task-manager w-100">
      {error && (
        <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
          <div className="d-flex align-items-center">
            <i className="bi bi-exclamation-octagon-fill me-3 fs-4"></i>
            <div className="flex-grow-1">{error}</div>
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setError('')}
            ></button>
          </div>
        </div>
      )}

      <div ref={formRef} id="task-form-section">
        <TaskForm
          onSubmit={handleFormSubmit}
          initialData={editingTask}
          onCancel={() => setEditingTask(null)}
        />
      </div>

      <div className="filter-section mb-5">
        <h4 className="mb-3 d-flex align-items-center">
          <i className="bi bi-funnel me-2"></i>
          Filter Tasks
        </h4>
        
        <div className="filter-btn-group d-flex flex-wrap gap-2">
          {['all', 'pending', 'in progress', 'completed'].map(status => (
            <button
              key={status}
              type="button"
              className={`btn btn-${statusFilter === status ? statusColors[status] : `outline-${statusColors[status]}`} px-4 py-2`}
              onClick={() => setStatusFilter(status)}
            >
              <span className="d-flex align-items-center">
                {status === 'all' && <i className="bi bi-list-task me-2"></i>}
                {status === 'pending' && <i className="bi bi-clock me-2"></i>}
                {status === 'in progress' && <i className="bi bi-arrow-repeat me-2"></i>}
                {status === 'completed' && <i className="bi bi-check-circle me-2"></i>}
                
                <span className="text-capitalize">{status.replace('in progress', 'In Progress')}</span>
                <span className="badge bg-light text-dark ms-2">{statusCounts[status]}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="loading-spinner spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <h5 className="mt-3 text-muted">Loading your tasks...</h5>
          <p className="text-muted">Please wait a moment</p>
        </div>
      ) : (
        /* Task List */
        <>
          <TaskList
            tasks={filteredTasks}
            onEdit={handleEditClick}
            onDelete={handleDeleteTask}
          />
          
          {/* Refresh Button */}
          <div className="text-center mt-5 pt-4 border-top">
            <button 
              className="btn btn-outline-primary px-4 py-2"
              onClick={fetchTasks}
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh Tasks
            </button>
            <p className="text-muted mt-2 small">
              Showing {filteredTasks.length} of {tasks.length} total tasks
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskManager;