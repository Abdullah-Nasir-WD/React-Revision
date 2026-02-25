import { useEffect, useState } from "react";

function FakeStoreViewer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 🔄 Loading state
  if (loading) {
    return <h2 style={{ textAlign: "center" }}>⏳ Loading...</h2>;
  }

  // ❌ Error state
  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red" }}>
        ❌ {error}
      </h2>
    );
  }

  // ✅ Success state
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        padding: "30px",
        justifyContent: "center",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            color: "white",
            padding: "15px",
            borderRadius: "12px",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              height: "150px",
              objectFit: "contain",
              backgroundColor: "white",
              borderRadius: "8px",
            }}
          />

          <h4 style={{ margin: "10px 0" }}>{product.title.slice(0, 40)}...</h4>

          <p style={{ fontWeight: "bold" }}>${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default FakeStoreViewer;