const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task._id}>
          <article>
            <h3>{task.title}</h3>
            {task.description && <p>{task.description}</p>}
            <p>
              Priority: {task.priority} | Status: {task.status}
            </p>
            <button type="button" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button type="button" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </article>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;