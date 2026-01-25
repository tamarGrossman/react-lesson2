import React, { useState } from "react";

export default function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");

  const handleLogin = async () => {
    if (!username.trim()) return;

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const users = await res.json();

      const userExists = users.some(user => user.username.toLowerCase() === username.toLowerCase());

      if (userExists) {
        onLogin(username);
      } else {
        alert("לא הצלחת להתחבר");
      }
    } catch (err) {
      console.error(err);
      alert("שגיאה בשרת");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="שם משתמש"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
