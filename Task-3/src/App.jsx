import Layout from "./components/Layout";
import Header from ".//components/Header";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

function App() {
  return (
    <Layout>
      <Header />

      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar />

        <Main>
          <h2>Welcome to Dashboard</h2>
          <p>This content is passed as children.</p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              flexWrap: "wrap",
              padding: "40px",
              backgroundColor: "#0f172a",
              minHeight: "100vh",
            }}
          >
            <ProductCard
              title="Wireless Headphones"
              price="59.99"
              image="src\assets\Products\product 1.jfif"
              inStock={true}
            />

            <ProductCard
              title="Gaming Mouse"
              price="29.99"
              image="src\assets\Products\produt 2.jfif"
              inStock={false}
            />

            <ProductCard
              title="Mechanical Keyboard"
              price="89.99"
              image="src\assets\Products\product 3.jfif"
              inStock={true}
            />
          </div>
        </Main>
      </div>

      <Footer />
    </Layout>
  );
}

export default App;
