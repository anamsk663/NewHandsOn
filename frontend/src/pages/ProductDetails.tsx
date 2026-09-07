import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import laundryHamper from "../assets/products/laundry-hamper.jpg";
import laundryHamper1 from "../assets/products/laundry-hamper-1.jpg";
import laundryHamper2 from "../assets/products/laundry-hamper-2.jpg";

import glassStorageSet from "../assets/products/glass-storage-set.jpg";
import glassStorageSet1 from "../assets/products/glass-storage-set-1.jpg";
import glassStorageSet2 from "../assets/products/glass-storage-set-2.jpg";

import glassTumblerStraw from "../assets/products/glass-tumbler-straw.jpg";
import glassTumblerStraw1 from "../assets/products/glass-tumbler-straw-1.jpg";
import glassTumblerStraw2 from "../assets/products/glass-tumbler-straw-2.jpg";
import glassTumblerStraw3 from "../assets/products/glass-tumbler-straw-3.jpg";

import oilDispenserPair from "../assets/products/oil-dispenser-pair.jpg";
import oilDispenserPair1 from "../assets/products/oil-dispenser-pair-1.jpg";
import oilDispenserPair2 from "../assets/products/oil-dispenser-pair-2.jpg";
import oilDispenserPair3 from "../assets/products/oil-dispenser-pair-3.jpg";

import meshFruitBasket from "../assets/products/mesh-fruit-basket.jpg";
import meshFruitBasket1 from "../assets/products/mesh-fruit-basket-1.jpg";
import meshFruitBasket2 from "../assets/products/mesh-fruit-basket-2.jpg";
import meshFruitBasket3 from "../assets/products/mesh-fruit-basket-3.jpg";

import tissueBoxDiamond from "../assets/products/tissue-box-diamond.jpg";
import tissueBoxDiamond1 from "../assets/products/tissue-box-diamond-1.jpg";
import tissueBoxDiamond2 from "../assets/products/tissue-box-diamond-2.jpg";
import tissueBoxDiamond3 from "../assets/products/tissue-box-diamond-3.jpg";
import tissueBoxDiamond4 from "../assets/products/tissue-box-diamond-4.jpg";

import smartDustbin from "../assets/products/smart-dustbin.jpg";
import smartDustbin1 from "../assets/products/smart-dustbin-1.jpg";
import smartDustbin2 from "../assets/products/smart-dustbin-2.jpg";
import smartDustbin3 from "../assets/products/smart-dustbin-3.jpg";

import twoTierWireBasket from "../assets/products/two-tier-wire-basket.jpg";
import twoTierWireBasket1 from "../assets/products/two-tier-wire-basket-1.jpg";
import twoTierWireBasket2 from "../assets/products/two-tier-wire-basket-2.jpg";
import twoTierWireBasket3 from "../assets/products/two-tier-wire-basket-3.jpg";

import heartNightLight from "../assets/products/heart-night-light.jpg";
import heartNightLight1 from "../assets/products/heart-night-light-1.jpg";
import heartNightLight2 from "../assets/products/heart-night-light-2.jpg";
import heartNightLight3 from "../assets/products/heart-night-light-3.jpg";

import foldableStudyTable from "../assets/products/foldable-study-table-pink.jpg";
import foldableStudyTable1 from "../assets/products/foldable-study-table-pink-1.jpg";

import spaceStorageCart from "../assets/products/space-storage-cart.jpg";
import spaceStorageCart1 from "../assets/products/space-storage-cart-1.jpg";
import spaceStorageCart2 from "../assets/products/space-storage-cart-2.jpg";
import spaceStorageCart3 from "../assets/products/space-storage-cart-3.jpg";

import fabricStorageBox from "../assets/products/fabric-storage-box.jpg";
import fabricStorageBox1 from "../assets/products/fabric-storage-box-1.jpg";
import fabricStorageBox2 from "../assets/products/fabric-storage-box-2.jpg";

import blackTierBasket from "../assets/products/black-tier-basket.jpg";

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

const productGallery: Record<string, string[]> = {
  "laundry-hamper.jpg": [
    laundryHamper,
    laundryHamper1,
    laundryHamper2,
  ],

  "glass-storage-set.jpg": [
    glassStorageSet,
    glassStorageSet1,
    glassStorageSet2,
  ],

  "glass-tumbler-straw.jpg": [
    glassTumblerStraw,
    glassTumblerStraw1,
    glassTumblerStraw2,
    glassTumblerStraw3,
  ],

  "oil-dispenser-pair.jpg": [
    oilDispenserPair,
    oilDispenserPair1,
    oilDispenserPair2,
    oilDispenserPair3,
  ],

  "mesh-fruit-basket.jpg": [
    meshFruitBasket,
    meshFruitBasket1,
    meshFruitBasket2,
    meshFruitBasket3,
  ],

  "tissue-box-diamond.jpg": [
    tissueBoxDiamond,
    tissueBoxDiamond1,
    tissueBoxDiamond2,
    tissueBoxDiamond3,
    tissueBoxDiamond4,
  ],

 "smart-dustbin.jpg": [
  smartDustbin,
],
  "two-tier-wire-basket.jpg": [
    twoTierWireBasket,
    twoTierWireBasket1,
    twoTierWireBasket2,
    twoTierWireBasket3,
  ],

  "heart-night-light.jpg": [
    heartNightLight,
    heartNightLight1,
    heartNightLight2,
    heartNightLight3,
  ],

  "foldable-study-table-pink.jpg": [
    foldableStudyTable,
    foldableStudyTable1,
  ],

  "space-storage-cart.jpg": [
    spaceStorageCart,
    spaceStorageCart1,
    spaceStorageCart2,
    spaceStorageCart3,
  ],

  "fabric-storage-box.jpg": [
    fabricStorageBox,
    fabricStorageBox1,
    fabricStorageBox2,
  ],

  "black-tier-basket.jpg": [
    blackTierBasket,
  ],
};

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

  const images = productGallery[product.image] ?? [];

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