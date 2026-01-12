import React,{useState} from 'react'
import TodoItem from './TodoItem'

export default function TodoList() {
  const [tasks] = useState([
    "React ללמוד",
    "להכין שיעורי בית",
    "הליכה"
  ]);

  return (
    <div>
      <h2>רשימת משימות</h2>
      <ul>
        {tasks.map((task, index) => (
          <TodoItem key={index} task={task} />
        ))}
      </ul>
    </div>
  );
}
