import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed': return 'bg-success';
      case 'in progress': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="task-list mt-4  w-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Your Tasks</h3>
        <span className="badge bg-primary rounded-pill px-3 py-2">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      {tasks.length === 0 ? (
        <div className="empty-state text-center">
          <div className="display-1 text-muted mb-3">📭</div>
          <h4 className="text-muted mb-2">No tasks yet</h4>
          <p className="text-muted">Create your first task using the form above!</p>
        </div>
      ) : (
        <div className="row g-4">
          {tasks.map(task => (
            <div key={task._id} className="col-12 col-md-6 col-lg-4">
              <div className="task-card card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="card-title mb-0 fw-bold text-truncate pe-2">
                      {task.title}
                    </h5>
                    <span className={`status-badge badge ${getStatusBadgeClass(task.status)} rounded-pill`}>
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="task-description mb-3 flex-grow-1">
                    <p className="card-text text-muted mb-0">
                      {task.description || (
                        <span className="fst-italic text-secondary">No description provided</span>
                      )}
                    </p>
                  </div>
                  
                  <div className="task-footer mt-auto pt-3 border-top">
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <i className="bi bi-calendar me-1"></i>
                        {formatDate(task.createdAt)}
                      </small>
                      
                      <div className="task-actions">
                        <button 
                          className="btn btn-outline-primary btn-action me-2"
                          onClick={() => onEdit(task)}
                          title="Edit task"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        
                        <button 
                          className="btn btn-outline-danger btn-action"
                          onClick={() => onDelete(task._id)}
                          title="Delete task"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;