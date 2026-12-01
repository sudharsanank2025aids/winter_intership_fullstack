function TaskManagementForm({ formData, setFormData, onSubmit, editing }) {
  function handleChange(event) {
    setFormData((currentData) => ({
      ...currentData,
      [event.target.name]: event.target.value,
    }));
  }

  return (
    <form onSubmit={onSubmit} className="task-management-form">
      <label>
        Task Title
        <input
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Description
        <textarea
          name="description"
          placeholder="Enter description"
          value={formData.description}
          onChange={handleChange}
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
      <button className="button button-primary" type="submit">
        {editing ? 'Update Task' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskManagementForm;