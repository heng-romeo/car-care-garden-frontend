import {
  ShoppingCart,
  PlayCircle,
  FileText,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import "./ProductDetails.css";

const products = {
  1: {
    title: "Basic Car Maintenance",
    category: "CAR MAINTENANCE",
    price: 10,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85",
    description:
      "Learn essential car maintenance techniques to keep your vehicle running smoothly and safely.",
  },
  2: {
    title: "How to Maintain Your Car",
    category: "CAR CARE",
    price: 10,
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=85",
    description:
      "Understand important vehicle care practices and build a regular maintenance routine.",
  },
  3: {
    title: "Essential Driving Knowledge",
    category: "SAFE DRIVING",
    price: 10,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
    description:
      "Discover useful driving knowledge to improve your driving experience and road safety.",
  },
};

function ProductDetails() {
  const { id } = useParams();
  const product = products[id];

  if (!product) {
    return (
      <main className="product-not-found">
        <h2>Lesson Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </main>
    );
  }

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Lessons</Link> /{" "}
        {product.title}
      </div>

      <section className="product-details-container">
        <div className="product-gallery">
          <img src={product.image} alt={product.title} />

          <div className="product-preview-label">
            <PlayCircle size={18} /> Lesson Preview
          </div>
        </div>

        <div className="product-info">
          <span className="product-category">{product.category}</span>

          <h1>{product.title}</h1>

          <div className="product-rating">
            <span>★★★★★</span> <small>Car Care Garden Learning</small>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-price">
            ${product.price.toFixed(2)} <small>USD</small>
          </div>

          <div className="product-includes">
            <h3>What's Included</h3>

            <div>
              <CheckCircle2 /> Professional video lessons
            </div>
            <div>
              <CheckCircle2 /> Downloadable PDF documents
            </div>
            <div>
              <CheckCircle2 /> Practical learning guides
            </div>
            <div>
              <CheckCircle2 /> Secure learning access
            </div>
          </div>

          <div className="product-actions">
            <button className="product-add-cart" disabled>
              <ShoppingCart size={19} /> Add to Cart (Coming Soon)
            </button>

            <Link to="/shop" className="product-back-shop">
              Continue Shopping
            </Link>
          </div>

          <div className="product-security">
            <ShieldCheck />
            <span>Secure payment and protected learning materials.</span>
          </div>
        </div>
      </section>

      <section className="product-content-section">
        <h2>About This Lesson</h2>
        <p>{product.description}</p>

        <div className="product-content-cards">
          <div>
            <PlayCircle />
            <h3>Video Lessons</h3>
            <p>Learn through video tutorials.</p>
          </div>
          <div>
            <FileText />
            <h3>PDF Documents</h3>
            <p>Access useful learning materials.</p>
          </div>
          <div>
            <Clock />
            <h3>Access Duration</h3>
            <p>Access period will be shown after purchase.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
