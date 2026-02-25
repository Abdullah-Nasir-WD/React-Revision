import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Footer() {
  const { theme } = useContext(ThemeContext);

  return (
    <footer
      style={{
        padding: "20px",
        textAlign: "center",
        backgroundColor: theme === "light" ? "#e2e8f0" : "#0f172a",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      © 2026 Abdullah Portfolio
    </footer>
  );
}

export default Footer;