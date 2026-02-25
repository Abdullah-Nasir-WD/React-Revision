function ProductCard({ title, price, image, inStock }) {
  return (
    <div
      style={{
        width: "250px",
        borderRadius: "12px",
        padding: "15px",
        backgroundColor: "#1e293b",
        color: "white",
        textAlign: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        transition: "0.3s",
      }}
    >
      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3 style={{ margin: "10px 0" }}>{title}</h3>

      <p style={{ fontWeight: "bold" }}>${price}</p>

      <p
        style={{
          color: inStock ? "#22c55e" : "#ef4444",
          fontWeight: "bold",
        }}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button
        disabled={!inStock}
        style={{
          padding: "8px 15px",
          borderRadius: "8px",
          border: "none",
          cursor: inStock ? "pointer" : "not-allowed",
          backgroundColor: inStock ? "#38bdf8" : "#64748b",
          color: "white",
          marginTop: "8px",
        }}
      >
        🛒 Buy Now
      </button>
    </div>
  );
}

export default ProductCard;