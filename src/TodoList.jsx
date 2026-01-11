import React,{useState} from 'react'

export default function TodoList() {
  const [tasks, setTasks] = useState([
    "ללמוד React",
    "להכין שיעורי בית",
    "לצאת להליכה"
  ]);

  return (
    <div>
      <h2>רשימת משימות</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}
