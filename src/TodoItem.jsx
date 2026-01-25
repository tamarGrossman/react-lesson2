function TodoItem({ task }) {
    const color = task.done ? "green" : "red";

  return <li style={{ color }}>{task.title}</li>;
}

export default TodoItem;
