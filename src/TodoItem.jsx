import React from 'react';

export default function TodoItem({ task, markDone, confirmDelete }) {
  const color = task.done ? "green" : "red";

  return (
    <li style={{ color, marginBottom: "10px" }}>
      {task.id}. {task.title}

      {!task.done && (
        <button onClick={() => markDone(task.id)} style={{ marginLeft: "10px" }}>
          המשימה בוצעה
        </button>
      )}

      <button onClick={() => confirmDelete(task)} style={{ marginLeft: "10px", backgroundColor: "lightcoral" }}>
        מחיקה
      </button>
    </li>
  );
}
