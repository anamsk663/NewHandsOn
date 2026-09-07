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
}
import laundryHamper from "../assets/products/laundry-hamper.jpg";
import glassStorageSet from "../assets/products/glass-storage-set.jpg";
import glassTumblerStraw from "../assets/products/glass-tumbler-straw.jpg";
import oilDispenserPair from "../assets/products/oil-dispenser-pair.jpg";
import meshFruitBasket from "../assets/products/mesh-fruit-basket.jpg";
import tissueBoxDiamond from "../assets/products/tissue-box-diamond.jpg";
import smartDustbin from "../assets/products/smart-dustbin.jpg";
import twoTierWireBasket from "../assets/products/two-tier-wire-basket.jpg";
import heartNightLight from "../assets/products/heart-night-light.jpg";
import foldableStudyTable from "../assets/products/foldable-study-table-pink.jpg";
import foldableLaptopTable from "../assets/products/foldable-laptop-table-wood.jpg";
import spaceStorageCart from "../assets/products/space-storage-cart.jpg";
import fabricStorageBox from "../assets/products/fabric-storage-box.jpg";
import wireRackCollection from "../assets/products/wire-rack-collection.jpg";
import blackTierBasket from "../assets/products/black-tier-basket.jpg";


const productImageMap: Record<string, string> = {
  "laundry-hamper.jpg": laundryHamper,
  "glass-storage-set.jpg": glassStorageSet,
  "glass-tumbler-straw.jpg": glassTumblerStraw,
  "oil-dispenser-pair.jpg": oilDispenserPair,
  "mesh-fruit-basket.jpg": meshFruitBasket,
  "tissue-box-diamond.jpg": tissueBoxDiamond,
  "smart-dustbin.jpg": smartDustbin,
  "two-tier-wire-basket.jpg": twoTierWireBasket,
  "heart-night-light.jpg": heartNightLight,
  "foldable-study-table-pink.jpg": foldableStudyTable,
  "foldable-laptop-table-wood.jpg": foldableLaptopTable,
  "space-storage-cart.jpg": spaceStorageCart,
  "fabric-storage-box.jpg": fabricStorageBox,
  "wire-rack-collection.jpg": wireRackCollection,
  "black-tier-basket.jpg": blackTierBasket,
};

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
        setProducts(data.products ?? data);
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
          src={productImageMap[product.image]}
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