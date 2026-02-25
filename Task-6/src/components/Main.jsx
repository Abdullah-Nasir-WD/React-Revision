import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Main() {
  const { theme } = useContext(ThemeContext);

  return (
    <main
      style={{
        padding: "50px",
        minHeight: "60vh",
        backgroundColor: theme === "light" ? "#ffffff" : "#1e293b",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h1>Hello Abdullah 👋</h1>
      <p>This theme is controlled globally using Context API.</p>
    </main>
  );
}

export default Main;