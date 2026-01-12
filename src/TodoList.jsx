import React,{useState} from 'react'
import TodoItem from './TodoItem'

export default function TodoList() {
  const [tasks,setTasks] = useState([
    "React ללמוד",
    "להכין שיעורי בית",
    "הליכה"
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