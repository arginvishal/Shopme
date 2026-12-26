import { useState, useEffect } from "react";
import ProductCard from "./Productcard.jsx";

function Home({addToCart}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  
  
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const searchProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === "" || category === "all" || product.category === category)
  );

  if (loading) {
    return <h1 className="loading">Loading...</h1>;
  }

  return (
    <main className="home">
      <h1>Welcome to My Store</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="category-buttons">
          <button type="button" onClick={() => setCategory("all")}>All Categories</button>
          <button type="button" onClick={() => setCategory("electronics")}>Electronics</button>
          <button type="button" onClick={() => setCategory("jewelery")}>Jewelry</button>
          <button type="button" onClick={() => setCategory("men's clothing")}>Men's Clothing</button>
          <button type="button" onClick={() => setCategory("women's clothing")}>Women's Clothing</button>
        </div>
      </div>
      {searchProducts.length === 0 ? (
        <h2 className="no-results">No products found.</h2>
      ) : (
        <div className="product-grid">
          {searchProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Home;