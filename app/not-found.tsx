
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <div className="notfound">
        <span className="notfound-icon">🔍</span>

        <h1 className="notfound-title">
          Product Not Found
        </h1>

        <p className="notfound-sub">
          Sorry! We could not find the product
          you are looking for.
        </p>

        <Link href="/" className="back-button">
          Back to Catalog
        </Link>
      </div>
    </main>
  );
}
