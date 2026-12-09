import { useCallback, useEffect, useState } from 'react';
import TaskForm from './taskform.jsx';
import TaskList from './tasklist.jsx';

const API_BASE = `${(import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')}/tasks`;

const request = async (path = '', options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'same-origin',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'The task request failed.');
  }

  return result;
};

const emptyForm = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
};

const Task = () => {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    const result = await request();
    setTasks(result.data);
  }, []);

  useEffect(() => {
    let active = true;

    request()
      .then((result) => {
        if (active) {
          setTasks(result.data);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setFormData(emptyForm);
    setEditId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      const options = {
        method: editId ? 'PUT' : 'POST',
        body: JSON.stringify(formData),
      };
      await request(editId ? `/${editId}` : '', options);
      resetForm();
      await fetchTasks();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
    });
    setEditId(task._id);
  };

  const handleDelete = async (id) => {
    setError('');

    try {
      await request(`/${id}`, { method: 'DELETE' });
      await fetchTasks();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="route-page task-page">
      <h1>Task management</h1>
      <p>Manage your daily tasks.</p>

      <section aria-labelledby="task-form-heading">
        <h2 id="task-form-heading">{editId ? 'Edit task' : 'Create task'}</h2>
        <TaskForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          editing={Boolean(editId)}
          isSaving={isSaving}
        />
        {editId && (
          <button type="button" onClick={resetForm} disabled={isSaving}>
            Cancel editing
          </button>
        )}
      </section>

      {error && <p role="alert">{error}</p>}

      <section aria-labelledby="task-list-heading">
        <h2 id="task-list-heading">All tasks ({tasks.length})</h2>
        {isLoading ? (
          <p>Loading tasks...</p>
        ) : (
          <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </section>
    </main>
  );
};

export default Task;
