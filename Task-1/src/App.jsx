import { useState } from "react";
import StudentCard from "./components/StudentCard";
import EmojiCounter from "./components/EmojiCounter";


function App() {
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";

  const students = [
    {
      name: "Ali",
      roll: 101,
      batch: "React Batch 1",
      language: "JavaScript",
    },
    {
      name: "Sara",
      roll: 102,
      batch: "React Batch 1",
      language: "Python",
    },
    {
      name: "Ahmed",
      roll: 103,
      batch: "React Batch 2",
      language: "TypeScript",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background: isDark
          ? "linear-gradient(135deg, #020617, #020617)"
          : "linear-gradient(135deg, #e0f2fe, #fefce8)",
        transition: "all 0.4s ease",
      }}
    >
      {/* Toggle Button */}
      <button
        onClick={() =>
          setTheme(isDark ? "light" : "dark")
        }
        style={{
          padding: "12px 22px",
          borderRadius: "25px",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
          backgroundColor: isDark ? "#38bdf8" : "#1e293b",
          color: isDark ? "#020617" : "white",
          marginBottom: "25px",
          transition: "all 0.3s ease",
        }}
      >
        {isDark ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>

      <h1
        style={{
          color: isDark ? "#f8fafc" : "#1e293b",
          marginBottom: "20px",
        }}
        className="text-4xl text-center"
      >
        👨‍🎓 Student Cards
      </h1>

      {students.map((student, index) => (
        <StudentCard
          key={index}
          name={student.name}
          roll={student.roll}
          batch={student.batch}
          language={student.language}
          theme={theme}
        />
      ))}

      <h1
        style={{
          color: isDark ? "#f8fafc" : "#1e293b",
          marginBottom: "20px",
        }}
        className="text-4xl text-center"
      >
        Counter
      </h1>

      <EmojiCounter/>;

    </div>
  );
}

export default App;



// Level 1 – React Fundamentals

// Task 1: React Playground App
// Concepts: JSX, Components, Props
// Requirements: - Create a StudentCard component - Pass props: name, roll number, batch, favorite
// language - Render multiple cards using .map()
// Bonus: - Add light/dark theme using props