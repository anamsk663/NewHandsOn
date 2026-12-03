import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productGalleries } from "../data/productAssets";

interface CartProduct {
  _id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
}

interface CartItem {
  _id: string;
  product: CartProduct | null;
  quantity: number;
}

interface CartData {
  _id: string;
  items: CartItem[];
}

function Cart() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busyItemId, setBusyItemId] = useState("");

  // Fetch cart from backend
  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please log in to view your cart.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:5000/cart",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load cart.");
        }

        setCart(data.cart ?? null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Update item quantity
  const updateQuantity = async (
    itemId: string,
    quantity: number
  ) => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      setBusyItemId(itemId);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://127.0.0.1:5000/cart/items/${itemId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ quantity }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update quantity.");
      }

      setCart(data.cart ?? null);
      setMessage(data.message || "Cart updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setBusyItemId("");
    }
  };

  // Remove item from cart
  const removeItem = async (itemId: string) => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      setBusyItemId(itemId);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://127.0.0.1:5000/cart/items/${itemId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to remove item.");
      }

      setCart(data.cart ?? null);
      setMessage(data.message || "Item removed from cart.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setBusyItemId("");
    }
  };

  const cartItems = cart?.items.filter(
    (item) => item.product !== null
  ) ?? [];

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + item.product!.price * item.quantity,
    0
  );

  if (loading) {
    return <p className="shop-message">Loading your cart...</p>;
  }

  return (
    <main className="cart-page">

      <div className="cart-page-header">
        <span className="auth-label">YOUR SHOPPING CART</span>
        <h1>Shopping Cart</h1>
        <p>Review your selected products.</p>
      </div>

      {error && (
        <p className="auth-error" role="alert">
          {error}
          {" "}
          {!localStorage.getItem("token") && (
            <Link to="/login">Log in</Link>
          )}
        </p>
      )}

      {message && (
        <p className="cart-success-message" role="status">
          {message}
        </p>
      )}

      {cartItems.length === 0 ? (
        <div className="cart-empty-state">
          <h2>Your cart is empty</h2>
          <p>You haven't added any products yet.</p>

          <Link to="/shop" className="hero-primary-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items-list">

            {cartItems.map((item) => {
              const product = item.product!;

              const images =
                productGalleries[product.image] ?? [];

              const productImage = images[0];

              return (
                <article className="cart-item" key={item._id}>

                  <Link
                    to={`/products/${product._id}`}
                    className="cart-item-image"
                  >
                    {productImage ? (
                      <img
                        src={productImage}
                        alt={product.name}
                      />
                    ) : (
                      <span>Image unavailable</span>
                    )}
                  </Link>

                  <div className="cart-item-details">

                    <h2>
                      <Link to={`/products/${product._id}`}>
                        {product.name}
                      </Link>
                    </h2>

                    <p className="cart-item-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <p className="cart-item-stock">
                      {product.stock} available
                    </p>

                    <div className="cart-quantity-controls">

                      <button
                        disabled={
                          busyItemId === item._id ||
                          item.quantity <= 1
                        }
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity - 1
                          )
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        disabled={
                          busyItemId === item._id ||
                          item.quantity >= product.stock
                        }
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>

                    </div>
                  </div>

                  <div className="cart-item-actions">

                    <p>
                      ₹{(
                        product.price * item.quantity
                      ).toLocaleString("en-IN")}
                    </p>

                    <button
                      className="cart-remove-button"
                      disabled={busyItemId === item._id}
                      onClick={() => removeItem(item._id)}
                    >
                      Remove
                    </button>

                  </div>

                </article>
              );
            })}

          </div>

          <aside className="cart-summary">

            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <span>
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>

            <Link
              to="/shop"
              className="cart-continue-button"
            >
              Continue Shopping
            </Link>

          </aside>

        </div>
      )}

    </main>
  );
}

export default Cart;