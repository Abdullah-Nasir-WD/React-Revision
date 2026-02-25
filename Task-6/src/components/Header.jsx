import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#f1f5f9" : "#0f172a",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h2>Theme Switcher App</h2>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </header>
  );
}

export default Header;