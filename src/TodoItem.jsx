function TodoItem({ task }) {
  const color = task.done ? "green" : "red";

  return (
    <li style={{ color }}>
      {task.id}. {task.title}
    </li>
  );
}

export default TodoItem;
