import { Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import "./Shop.css";

function Shop() {
  return (
    <main className="shop-page">
      <section className="shop-hero">
        <span className="section-label">CAR CARE LEARNING</span>
        <h1>
          Explore Our <span>Lessons</span>
        </h1>
        <p>Learn practical skills to maintain and protect your vehicle.</p>

        <div className="shop-search">
          <Search />
          <input type="text" placeholder="Search car care lessons..." />
          <button>Search</button>
        </div>
      </section>

      <section className="shop-content">
        <div className="shop-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>All Lessons</h2>
          </div>
          <span>
            <SlidersHorizontal size={17} /> 3 Lessons
          </span>
        </div>

        <div className="shop-grid">
          <article className="shop-card">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=85"
              alt="Car maintenance"
            />
            <div className="shop-card-content">
              <span>MAINTENANCE</span>
              <h3>Basic Car Maintenance</h3>
              <p>Learn essential maintenance techniques for your vehicle.</p>
              <div className="shop-card-footer">
                <strong>$10.00</strong>
                <Link to="/product/1">View Details →</Link>
              </div>
            </div>
          </article>

          <article className="shop-card">
            <img
              src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=85"
              alt="Car repair"
            />
            <div className="shop-card-content">
              <span>CAR CARE</span>
              <h3>How to Maintain Your Car</h3>
              <p>Understand vehicle care and regular maintenance routines.</p>
              <div className="shop-card-footer">
                <strong>$10.00</strong>
                <Link to="/product/2">View Details →</Link>
              </div>
            </div>
          </article>

          <article className="shop-card">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=85"
              alt="Modern car"
            />
            <div className="shop-card-content">
              <span>SAFE DRIVING</span>
              <h3>Essential Driving Knowledge</h3>
              <p>Improve your driving knowledge and road safety.</p>
              <div className="shop-card-footer">
                <strong>$10.00</strong>
                <Link to="/product/3">View Details →</Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Shop;
