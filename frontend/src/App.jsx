import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import TaskManager from './pages/TaskManager.jsx';

function App() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="bg-primary text-white py-4">
        <div className="container">
          <h1 className="display-5 fw-bold text-center mb-2">
            📝 Task Management App
          </h1>
          <p className="text-center text-white-50 mb-0">
            Organize your tasks efficiently
          </p>
        </div>
      </header>
      
      <main className="flex-grow-1 py-4 bg-light">
        <div className="container">
          <TaskManager />
        </div>
      </main>
      
      <footer className="bg-white py-3 border-top">
        <div className="container">
          <a className="text-center d-flex justify-content-center text-decoration-none text-muted mb-0 small" href="https://github.com/karthi1953">
            <p className='text-success'>Karthik's Project</p>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;