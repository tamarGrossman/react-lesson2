import React,{useState} from 'react'
import TodoItem from './TodoItem'

export default function TodoList() {
  const [tasks,setTasks] = useState([
     { id: 1, title: "React ללמוד", done: false },
    { id: 2, title: "להכין שיעורי בית", done: true },
    { id: 3, title: "הליכה", done: false }
  ]);

    const [newTask, setNewTask] = useState("");

  function handleAddTask(e) {
    e.preventDefault();
    if (newTask.trim() === "") return;
    if (tasks.includes(newTask.trim())) return;

    setTasks([...tasks, newTask.trim()]);
    setNewTask("");
  }

  return (
    <div>
      <h2>רשימת משימות</h2>
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">אישור</button>
      </form>

      <ul>
        {tasks.map((task, index) => (
          <TodoItem key={index} task={task} />
        ))}
      </ul>
    </div>
  );
}