import heroImage from "../assets/home-hero.png";

import {
  Wrench,
  Gauge,
  Settings,
  Disc,
  Zap,
  CarFront,
  Search,
  BookOpen,
  CreditCard,
  GraduationCap,
  ShieldCheck,
  Leaf,
  Clock3,
  Award,
  ArrowRight,
  PlayCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home-page">
      {/* HERO SECTION */}

      <section
        className="hero-section"
        style={{
          backgroundImage: `
      linear-gradient(
        90deg,
        rgba(3, 11, 18, 0.98) 0%,
        rgba(3, 11, 18, 0.88) 35%,
        rgba(3, 11, 18, 0.15) 100%
      ),
      url(${heroImage})
    `,
        }}
      >
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">
              <Leaf size={16} /> Premium Car Care Education
            </span>

            <h1>
              Keep Your Car
              <span> Clean, Shiny & Protected.</span>
            </h1>

            <p>
              Learn practical car maintenance, detailing, and protection skills
              with professional video lessons and easy-to-follow guides.
            </p>

            <div className="hero-actions">
              <Link to="/shop" className="hero-primary-btn">
                Explore Lessons
              </Link>

              <Link to="/about" className="hero-secondary-btn">
                <PlayCircle size={19} /> About Our Learning
              </Link>
            </div>

            <div className="hero-trust">
              <div>
                <ShieldCheck />
                <span>
                  Trusted
                  <br />
                  Knowledge
                </span>
              </div>
              <div>
                <Leaf />
                <span>
                  Practical
                  <br />
                  Car Care
                </span>
              </div>
              <div>
                <Clock3 />
                <span>
                  Learn Anytime
                  <br />
                  Anywhere
                </span>
              </div>
              <div>
                <Award />
                <span>
                  Quality
                  <br />
                  Lessons
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LESSONS */}
      <section className="featured-section">
        <div className="featured-container">
          <div className="featured-heading">
            <div>
              <span className="section-label">OUR LEARNING PROGRAMS</span>

              <h2>
                Complete Car Care <span>Lessons</span>
              </h2>

              <p>
                Discover practical automotive knowledge and improve your vehicle
                maintenance skills.
              </p>
            </div>

            <Link to="/shop" className="view-all-btn">
              View All Lessons <ArrowRight size={17} />
            </Link>
          </div>

          <div className="featured-grid">
            <article className="lesson-card">
              <div className="lesson-image">
                <img
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=85"
                  alt="Car engine maintenance"
                />
                <span className="lesson-category">Maintenance</span>
              </div>

              <div className="lesson-content">
                <span className="lesson-number">LESSON 01</span>
                <h3>Basic Car Maintenance</h3>

                <p>
                  Learn essential maintenance techniques to keep your vehicle
                  running smoothly.
                </p>

                <div className="lesson-footer">
                  <strong>$10.00</strong>
                  <Link to="/shop">
                    Explore <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>

            <article className="lesson-card">
              <div className="lesson-image">
                <img
                  src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=85"
                  alt="Car repair workshop"
                />
                <span className="lesson-category">Car Care</span>
              </div>

              <div className="lesson-content">
                <span className="lesson-number">LESSON 02</span>
                <h3>How to Maintain Your Car</h3>

                <p>
                  Understand important vehicle care practices and build a
                  regular maintenance routine.
                </p>

                <div className="lesson-footer">
                  <strong>$10.00</strong>
                  <Link to="/shop">
                    Explore <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>

            <article className="lesson-card">
              <div className="lesson-image">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=85"
                  alt="Modern car"
                />
                <span className="lesson-category">Safe Driving</span>
              </div>

              <div className="lesson-content">
                <span className="lesson-number">LESSON 03</span>
                <h3>Essential Driving Knowledge</h3>

                <p>
                  Discover useful knowledge to improve your driving experience
                  and road safety.
                </p>

                <div className="lesson-footer">
                  <strong>$10.00</strong>
                  <Link to="/shop">
                    Explore <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="featured-container">
          <div className="featured-heading">
            <div>
              <span className="section-label">EXPLORE BY CATEGORY</span>
              <h2>
                Complete Car Care <span>Solutions</span>
              </h2>
              <p>Choose a topic and start learning today.</p>
            </div>

            <Link to="/shop" className="view-all-btn">
              All Categories <ArrowRight size={17} />
            </Link>
          </div>

          <div className="categories-grid">
            <Link to="/shop" className="category-card">
              <div className="category-icon">
                <Wrench />
              </div>
              <h3>Car Maintenance</h3>
              <span>Explore Lessons →</span>
            </Link>

            <Link to="/shop" className="category-card">
              <div className="category-icon">
                <Gauge />
              </div>
              <h3>Engine & Performance</h3>
              <span>Explore Lessons →</span>
            </Link>

            <Link to="/shop" className="category-card">
              <div className="category-icon">
                <Settings />
              </div>
              <h3>Steering & Suspension</h3>
              <span>Explore Lessons →</span>
            </Link>

            <Link to="/shop" className="category-card">
              <div className="category-icon">
                <Disc />
              </div>
              <h3>Braking & ABS</h3>
              <span>Explore Lessons →</span>
            </Link>

            <Link to="/shop" className="category-card">
              <div className="category-icon">
                <Zap />
              </div>
              <h3>Electrical Systems</h3>
              <span>Explore Lessons →</span>
            </Link>

            <Link to="/shop" className="category-card">
              <div className="category-icon">
                <CarFront />
              </div>
              <h3>Safe Driving</h3>
              <span>Explore Lessons →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="how-container">
          <div className="how-heading">
            <span className="section-label">SIMPLE LEARNING PROCESS</span>

            <h2>
              Start Your <span>Learning Journey</span>
            </h2>

            <p>Get access to useful car care knowledge in four simple steps.</p>
          </div>

          <div className="how-grid">
            <div className="how-card">
              <div className="how-icon">
                <Search />
                <span className="how-number">01</span>
              </div>
              <h3>Browse Lessons</h3>
              <p>Explore our automotive learning collection.</p>
            </div>

            <div className="how-card">
              <div className="how-icon">
                <BookOpen />
                <span className="how-number">02</span>
              </div>
              <h3>Choose Your Lesson</h3>
              <p>Select lessons that match your learning needs.</p>
            </div>

            <div className="how-card">
              <div className="how-icon">
                <CreditCard />
                <span className="how-number">03</span>
              </div>
              <h3>Complete Payment</h3>
              <p>Pay using ABA or ACLEDA and submit your proof.</p>
            </div>

            <div className="how-card">
              <div className="how-icon">
                <GraduationCap />
                <span className="how-number">04</span>
              </div>
              <h3>Start Learning</h3>
              <p>Watch videos and download your learning materials.</p>
            </div>
          </div>

          <div className="how-cta">
            <div>
              <h3>Ready to improve your car knowledge?</h3>
              <p>Start learning with Car Care Garden today.</p>
            </div>

            <Link to="/shop">Start Learning Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
