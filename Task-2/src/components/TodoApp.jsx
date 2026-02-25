import { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const handleAddTask = (e) => {
    e.preventDefault();

    if (!task.trim()) return; // BONUS: prevent empty task

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    console.log(newTask.id);
    

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete Task
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    setTasks(updatedTasks);
  };

  // Toggle Complete
  const handleToggle = (id) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
  };

  return (
    <div
      style={{
        maxWidth: "450px",
        margin: "50px auto",
        padding: "25px",
        borderRadius: "12px",
        backgroundColor: "#0f172a",
        color: "white",
      }}
    >
      <h2>📝 Todo App</h2>

      <form onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>
          ➕ Add
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              marginTop: "10px",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor: "#1e293b",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              onClick={() => handleToggle(t.id)}
              style={{
                cursor: "pointer",
                textDecoration: t.completed
                  ? "line-through"
                  : "none",
                color: t.completed ? "#38bdf8" : "white",
              }}
            >
              {t.text}
            </span>

            <button
              onClick={() => handleDelete(t.id)}
              style={{
                background: "red",
                border: "none",
                color: "white",
                borderRadius: "6px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        <p>Total Tasks: {tasks.length}</p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "70%",
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  marginRight: "8px",
};

const buttonStyle = {
  padding: "8px 12px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
};

export default TodoApp;
