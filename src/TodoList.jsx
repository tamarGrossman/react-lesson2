import React, { useState } from 'react';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import Dialog from './Dialog';
import LoginForm from './LoginForm';


export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "React ללמוד", done: false },
    { id: 2, title: "להכין שיעורי בית", done: true },
    { id: 3, title: "הליכה", done: false }
  ]);

  const [dialog, setDialog] = useState({ show: false, type: "", task: null, title: "", message: "" });
  const [loggedInUser, setLoggedInUser] = useState(null); // <--- משתמש מחובר

  // --- פונקציות ---
  function addTask(title) {
    if (tasks.some(task => task.title === title)) return;

    const newTaskObj = {
      id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
      title,
      done: false
    };
    setTasks([...tasks, newTaskObj]);

    setDialog({
      show: true,
      type: "info",
      title: "המשימה נוספה בהצלחה!",
      message: `המשימה "${title}" נוספה לרשימה.`,
      task: null
    });
  }

  function markDone(id) {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: true } : task));
  }

  function requestDelete(task) {
    setDialog({
      show: true,
      type: "confirm",
      title: "אישור מחיקה",
      message: `האם למחוק את המשימה "${task.title}"?`,
      task: task
    });
  }

  function confirmDelete() {
    if (dialog.task) {
      setTasks(tasks.filter(t => t.id !== dialog.task.id));
    }
    setDialog({ ...dialog, show: false, task: null });
  }

  function closeDialog() {
    setDialog({ ...dialog, show: false, task: null });
  }

 if (!loggedInUser) {
    return <LoginForm onLogin={setLoggedInUser} />;
  }
  return (
    <div>
      <h2>רשימת משימות</h2>
      <TodoForm addTask={addTask} />
      <ul>
        {tasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            markDone={markDone}
            confirmDelete={requestDelete}
          />
        ))}
      </ul>

      {dialog.show && (
        <Dialog
          bgColor="lightblue"
          onClose={closeDialog}
          onConfirm={dialog.type === "confirm" ? confirmDelete : undefined}
          title={dialog.title}
          message={dialog.message}
          showConfirmButtons={dialog.type === "confirm"}
        />
      )}
    </div>
  );
}
