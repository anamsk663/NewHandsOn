import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: {
    _id: string;
    name: string;
  };
  stock: number;
  image: string;
}
 
import { productGalleries } from "../data/productAssets";



function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        const fetchedProducts: Product[] = data.products ?? data;

        const productsWithImages = fetchedProducts.filter(
          (product) => productGalleries[product.image]?.length > 0
        );

        setProducts(productsWithImages);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load products.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="shop-page">
      <section className="shop-header">
        <span className="shop-label">OUR STORE</span>

        <h1>Shop</h1>

        <p>
          Discover products selected for a simple and better shopping
          experience.
        </p>
      </section>

      {loading && <p className="shop-message">Loading products...</p>}

      {error && <p className="shop-message shop-error">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="shop-message">No products available.</p>
      )}

      <section className="product-grid">
  {products.map((product) => (
    <Link
      to={`/products/${product._id}`}
      className="product-card"
      key={product._id}
    >
      <div className="product-image">
        <img
          src={productGalleries[product.image]?.[0]}
          alt={product.name}
        />
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category?.name ?? "Product"}
        </span>

        <h2>{product.name}</h2>

        <p className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <p className="product-stock">
          {product.stock > 0
            ? `${product.stock} available`
            : "Out of stock"}
        </p>

        <button
          className="product-button"
          disabled={product.stock === 0}
        >
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </Link>
  ))}
</section> 
    </main>
  );
}

export default Shop;