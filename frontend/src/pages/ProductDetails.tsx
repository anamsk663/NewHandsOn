import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { productGalleries } from "../data/productAssets";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: {
    _id: string;
    name: string;
  };
  image: string;
  stock: number;
}



function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Product not found.");
      setLoading(false);
      return;
    }

    fetch(`http://127.0.0.1:5000/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }

        return response.json();
      })
      .then((data) => {
        setProduct(data.product ?? data);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load product.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="shop-message">Loading product...</p>;
  }

  if (error || !product) {
    return (
      <main className="product-details-page">
        <p className="shop-message shop-error">
          {error || "Product not found."}
        </p>

        <Link to="/shop" className="hero-primary-button">
          Back to Shop
        </Link>
      </main>
    );
  }

  const images = productGalleries[product.image] ?? [];

  const nextImage = () => {
    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  const previousImage = () => {
    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  return (
    <main className="product-details-page">
      <Link to="/shop" className="back-to-shop">
        ← Back to Shop
      </Link>

      <section className="product-details">
        {/* Image Gallery */}
        <div className="product-gallery">
          <div className="product-thumbnails">
            {images.map((image, index) => (
              <button
                key={image}
                className={`product-thumbnail ${
                  selectedImage === index ? "active" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>

          <div className="product-main-image">
            {images.length > 0 && (
              <img
                src={images[selectedImage]}
                alt={product.name}
              />
            )}

            {images.length > 1 && (
              <>
                <button
                  className="gallery-arrow gallery-arrow-left"
                  onClick={previousImage}
                  aria-label="Previous image"
                >
                  ‹
                </button>

                <button
                  className="gallery-arrow gallery-arrow-right"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  ›
                </button>

                <span className="gallery-counter">
                  {selectedImage + 1} / {images.length}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div className="product-details-info">
          <span className="product-category">
            {product.category?.name ?? "Product"}
          </span>

          <h1>{product.name}</h1>

          <p className="product-details-price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="product-details-description">
            {product.description}
          </p>

          <div className="product-details-stock">
            {product.stock > 0
              ? `✓ ${product.stock} available`
              : "Out of stock"}
          </div>

          <button
            className="product-details-cart-button"
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;