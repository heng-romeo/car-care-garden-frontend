import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Upload, ShoppingBag } from "lucide-react";
import "./Checkout.css";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("ABA Bank");
  const [paymentFile, setPaymentFile] = useState(null);
  const [message, setMessage] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("ccg-cart") || "[]");
    setCartItems(savedCart);
  }, []);

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity || 1),
    0,
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setMessage("Your cart is empty. Please add a lesson first.");
      return;
    }

    if (!paymentFile) {
      setMessage("Please upload your payment screenshot.");
      return;
    }

    setMessage(
      "Demo only: Your checkout information is ready. Payment verification will be available after backend integration.",
    );
  };

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-heading">
          <span>SECURE CHECKOUT</span>
          <h1>
            Complete Your <strong>Order</strong>
          </h1>
          <p>Enter your information and select your payment method.</p>
        </div>

        {message && <div className="checkout-message">{message}</div>}

        {cartItems.length === 0 ? (
          <div className="checkout-empty">
            <ShoppingBag size={40} />
            <h2>Your cart is empty</h2>
            <Link to="/shop">Explore Lessons</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="checkout-layout">
              <div className="checkout-main">
                <section className="checkout-card">
                  <h2>01. Customer Information</h2>

                  <div className="checkout-form-grid">
                    <label>
                      Full Name *
                      <input
                        name="name"
                        value={customer.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </label>

                    <label>
                      Email Address *
                      <input
                        type="email"
                        name="email"
                        value={customer.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        required
                      />
                    </label>

                    <label>
                      Phone Number *
                      <input
                        type="tel"
                        name="phone"
                        value={customer.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        required
                      />
                    </label>

                    <label>
                      Address
                      <input
                        name="address"
                        value={customer.address}
                        onChange={handleChange}
                        placeholder="Enter your address"
                      />
                    </label>
                  </div>
                </section>

                <section className="checkout-card">
                  <h2>02. Payment Method</h2>

                  <div className="payment-options">
                    {["ABA Bank", "ACLEDA Bank"].map((method) => (
                      <label
                        className={`payment-option ${
                          paymentMethod === method ? "selected" : ""
                        }`}
                        key={method}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>

                  <div className="payment-instructions">
                    <h3>{paymentMethod} Payment</h3>
                    <p>
                      The administrator's official QR code and account details
                      will appear here after payment settings are configured.
                    </p>
                  </div>

                  <label className="upload-payment">
                    <Upload size={25} />
                    <strong>Upload Payment Screenshot *</strong>
                    <span>
                      {paymentFile
                        ? paymentFile.name
                        : "Choose your payment image"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setPaymentFile(e.target.files?.[0] || null)
                      }
                      required
                    />
                  </label>
                </section>
              </div>

              <aside className="checkout-summary">
                <h2>Order Summary</h2>

                {cartItems.map((item) => (
                  <div className="checkout-product" key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <div>
                      <h3>{item.title}</h3>
                      <span>${Number(item.price).toFixed(2)}</span>
                    </div>
                  </div>
                ))}

                <div className="checkout-total-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="checkout-total-row">
                  <span>Discount</span>
                  <span>$0.00</span>
                </div>

                <div className="checkout-grand-total">
                  <span>Total</span>
                  <strong>${subtotal.toFixed(2)} USD</strong>
                </div>

                <button type="submit" className="checkout-submit">
                  Submit Order
                </button>

                <div className="checkout-secure">
                  <ShieldCheck size={19} />
                  <span>
                    Secure checkout. Payment requires admin verification.
                  </span>
                </div>
              </aside>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}

export default Checkout;
