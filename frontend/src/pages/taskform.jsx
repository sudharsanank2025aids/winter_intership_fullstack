const TaskForm = ({ formData, setFormData, onSubmit, editing, isSaving }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentForm) => ({ ...currentForm, [name]: value }));
  };

  return (
    <form onSubmit={onSubmit} className="task-form">
      <label>
        Task title
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
          maxLength={120}
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description"
          rows={3}
        />
      </label>

      <label>
        Priority
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>

      <label>
        Status
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      <button type="submit" disabled={isSaving}>
        {isSaving ? 'Saving...' : editing ? 'Update task' : 'Add task'}
      </button>
    </form>
  );
};

export default TaskForm;
