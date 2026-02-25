function Main({ children }) {
  return (
    <main
      style={{
        flex: 1,
        padding: "20px",
        backgroundColor: "#f1f5f9",
      }}
    >
      {children}
    </main>
  );
}

export default Main;