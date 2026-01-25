import React from 'react'
import { useState } from 'react';

export default function TodoForm({ addTask }) {
     const [newTask, setNewTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTask = newTask.trim();
    if (trimmedTask === "") return;

    addTask(trimmedTask);
    setNewTask("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button type="submit">אישור</button>
    </form>
  );
}
