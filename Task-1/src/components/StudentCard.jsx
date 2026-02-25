function StudentCard({ name, roll, batch, language, theme }) {
    
  const isDark = theme === "dark";

  return (
    <div
      style={{
        backgroundColor: isDark ? "#1e293b" : "#ffffff",
        color: isDark ? "#e5e7eb" : "#1f2937",
        padding: "18px",
        margin: "15px 0",
        borderRadius: "12px",
        boxShadow: isDark
          ? "0 4px 15px rgba(0,0,0,0.6)"
          : "0 4px 15px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
      }}
    >
      <h2 style={{ marginBottom: "8px" }}>{name}</h2>
      <p>🎓 Roll No: {roll}</p>
      <p>📦 Batch: {batch}</p>
      <p>💻 Favorite Language: {language}</p>
    </div>
  );
}

export default StudentCard;

