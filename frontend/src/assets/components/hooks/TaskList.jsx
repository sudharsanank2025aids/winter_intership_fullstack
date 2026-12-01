function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <article className="task-management-card" key={task._id}>
          <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>{task.priority} · {task.status}</p>
          </div>
          <div>
            <button className="button button-quiet" onClick={() => onEdit(task)} type="button">Edit</button>
            <button className="button button-quiet" onClick={() => onDelete(task._id)} type="button">Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;