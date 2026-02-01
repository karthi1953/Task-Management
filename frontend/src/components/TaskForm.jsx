import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, initialData, onCancel }) => {
  const [task, setTask] = useState({
    title: '',
    description: '',
    status: 'pending'
  });
  
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTask(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (name === 'title' && value.trim()) {
      setError('');
    }
  };

const handleSubmit = (e) => {
  e.preventDefault();
  
  if (!task.title.trim()) {
    setError('Title is required');
    return;
  }
  
  setError('');
  
  onSubmit(task);
  
  if (!initialData) {
    setTask({
      title: '',
      description: '',
      status: 'pending'
    });
  }
};
  return (
    <div className="task-form-card card mb-4  w-100">
      <div className="card-body p-4">
        <div className="d-flex align-items-center mb-4">
          <div className="form-icon me-3">
            {initialData ? (
              <span className="display-6 text-primary">✏️</span>
            ) : (
              <span className="display-6 text-success">➕</span>
            )}
          </div>
          <div>
            <h4 className="card-title mb-1">
              {initialData ? 'Edit Task' : 'Create New Task'}
            </h4>
            <p className="text-muted mb-0">
              {initialData ? 'Update your task details' : 'Add a new task to your list'}
            </p>
          </div>
        </div>
        
        {error && (
          <div className="alert alert-danger alert-dismissible fade show d-flex align-items-center" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div>{error}</div>
            <button 
              type="button" 
              className="btn-close ms-auto" 
              onClick={() => setError('')}
            ></button>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="form-label fw-semibold">
              Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              id="title"
              name="title"
              placeholder="What needs to be done?"
              value={task.title}
              onChange={handleChange}
              maxLength={100}
              required
            />
            <div className="d-flex justify-content-between mt-2">
              <small className="text-muted">Required field</small>
              <small className={`${task.title.length === 100 ? 'text-danger' : 'text-muted'}`}>
                {task.title.length}/100 characters
              </small>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="form-label fw-semibold">
              Description
            </label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              rows="4"
              placeholder="Add more details about this task (optional)"
              value={task.description}
              onChange={handleChange}
              maxLength={500}
            ></textarea>
            <div className="text-end mt-2">
              <small className={`${task.description.length === 500 ? 'text-danger' : 'text-muted'}`}>
                {task.description.length}/500 characters
              </small>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="status" className="form-label fw-semibold">
              Status
            </label>
            <select
              className="form-select"
              id="status"
              name="status"
              value={task.status}
              onChange={handleChange}
            >
              <option value="pending">⏳ Pending</option>
              <option value="in progress">🚧 In Progress</option>
              <option value="completed">✅ Completed</option>
            </select>
          </div>

          <div className="d-flex gap-3">
            <button type="submit" className="btn btn-primary px-4 py-2 flex-grow-1">
              <i className={`bi ${initialData ? 'bi-check-circle' : 'bi-plus-circle'} me-2`}></i>
              {initialData ? 'Update Task' : 'Create Task'}
            </button>
            
            {initialData && (
              <button 
                type="button" 
                className="btn btn-outline-secondary px-4 py-2"
                onClick={onCancel}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;