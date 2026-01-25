import React from 'react';

export default function TodoItem({ task, markDone, deleteTask }) {
  const color = task.done ? "green" : "red";

  return (
    <li style={{ color }}>
      {task.id}. {task.title}

      {!task.done && (
        <button
          onClick={() => markDone(task.id)}
        >
          המשימה בוצעה
        </button>
      )}

      <button
        onClick={() => deleteTask(task.id)}
        style={{ marginLeft: "10px", backgroundColor: "lightcoral" }}
      >
        מחיקה
      </button>
    </li>
  );
}
