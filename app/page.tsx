
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main className="container">
      <header className="hero">
        <span className="hero-label">
          DISCOVER YOUR NEXT FAVORITE
        </span>

        <h1 className="hero-title">
          Welcome to <span>ShipYard.</span>
        </h1>

        <p className="hero-sub">
          Gear for people who build, run, and explore.
          Discover products made for your everyday life.
        </p>
      </header>

      <section>
        <div className="section-head">
          <div>
            <span className="section-label">
              OUR COLLECTION
            </span>
            <h2 className="section-title">
              All Products
            </h2>
          </div>

          <span className="section-count">
            {products.length} products
          </span>
        </div>

        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 ShipYard. Built for everyday explorers.</p>
      </footer>
    </main>
  );
}
