import { useEffect, useState } from "react";

function RandomJoke() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJoke = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      const data = await response.json();
      setJoke(data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on first render
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "80px auto",
        padding: "30px",
        borderRadius: "15px",
        backgroundColor: "#1e293b",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2>😂 Random Joke Generator</h2>

      {loading ? (
        <p>⏳ Loading joke...</p>
      ) : (
        <>
          <p style={{ fontWeight: "bold" }}>
            {joke?.setup}
          </p>
          <p style={{ marginTop: "10px", color: "#38bdf8" }}>
            {joke?.punchline}
          </p>
        </>
      )}

      <button
        onClick={fetchJoke}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          backgroundColor: "#38bdf8",
          color: "#0f172a",
          fontWeight: "bold",
        }}
      >
        🔄 Get New Joke
      </button>
    </div>
  );
}

export default RandomJoke;