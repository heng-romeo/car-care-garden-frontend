import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Trash2, ArrowRight, BookOpen } from "lucide-react";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("ccg-cart") || "[]");
    setCartItems(savedCart);
  }, []);

  const updateCart = (items) => {
    setCartItems(items);
    localStorage.setItem("ccg-cart", JSON.stringify(items));
  };

  const removeItem = (id) => {
    updateCart(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity || 1),
    0,
  );

  return (
    <main className="cart-page">
      <div className="cart-container">
        <div className="cart-heading">
          <span className="section-label">YOUR SHOPPING CART</span>
          <h1>
            My <span>Cart</span>
          </h1>
          <p>Review your selected learning materials before checkout.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <ShoppingCart size={42} />
            </div>
            <h2>Your Cart Is Empty</h2>
            <p>You haven't added any lessons to your cart yet.</p>
            <Link to="/shop" className="cart-shop-btn">
              <BookOpen size={18} /> Explore Lessons
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-items">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />

                  <div className="cart-item-info">
                    <span>{item.category || "CAR CARE LESSON"}</span>
                    <h3>{item.title}</h3>
                    <strong>${Number(item.price).toFixed(2)}</strong>
                  </div>

                  <button
                    className="cart-remove-btn"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    <Trash2 size={19} />
                  </button>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="cart-summary-row">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="cart-summary-row">
                <span>Discount</span>
                <span>$0.00</span>
              </div>

              <div className="cart-total">
                <span>Total</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <button className="cart-checkout-btn" disabled>
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <Link to="/shop" className="cart-continue">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
