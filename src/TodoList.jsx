import React, { useState } from 'react';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "React ללמוד", done: false },
    { id: 2, title: "להכין שיעורי בית", done: true },
    { id: 3, title: "הליכה", done: false }
  ]);

  function addTask(title) {
    if (tasks.some(task => task.title === title)) return;

    const newTaskObj = {
      id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
      title,
      done: false
    };

    setTasks([...tasks, newTaskObj]);
  }

  return (
    <div>
      <h2>רשימת משימות</h2>

      {/* מציגים את קומפוננטת הטופס */}
      <TodoForm addTask={addTask} />

      <ul>
        {tasks.map((task) => (
          <TodoItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
