import { useState } from "react";

function EmojiCounter(theme) {

  const isDark = theme === "dark";

  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  // 🔥 Emoji logic based on count
  const getEmoji = () => {
    if (count >= 20) return "🚀";
    if (count >= 15) return "🤩";
    if (count >= 10) return "😄";
    if (count >= 5) return "🙂";
    return "😐";
  };

  return (
    
    <div
      style={{
        backgroundColor: isDark ? "#1e293b" : "#ffffff",
        color: isDark ? "#e5e7eb" : "#1f2937",
        textAlign: "center",
        padding: "30px",
        borderRadius: "16px",
        maxWidth: "360px",
        margin: "50px auto",
        boxShadow: isDark
          ? "0 4px 15px rgba(0,0,0,0.6)"
          : "0 4px 15px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
      }}
    >
        
    
      <h1 style={{ fontSize: "60px", marginBottom: "10px" }}>
        {getEmoji()}
      </h1>

      <h2>Count: {count}</h2>

      {count === 20 && (
        <p style={{ color: "#38bdf8", fontWeight: "bold" ,backgroundColor: isDark ? "#38bdf8" : "#1e293b",
          color: isDark ? "#020617" : "white",}}>
          🚀 Blast off! You hit 20!
        </p>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={increase} style={buttonStyle}>
          ➕ Increase
        </button>

        <button onClick={decrease} style={buttonStyle}>
          ➖ Decrease
        </button>

        <button onClick={reset} style={buttonStyle}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  margin: "6px",
  padding: "10px 16px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
};

export default EmojiCounter;