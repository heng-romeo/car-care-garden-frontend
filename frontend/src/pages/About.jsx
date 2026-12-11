import {
  Target,
  Eye,
  ShieldCheck,
  BookOpen,
  Award,
  Users,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const values = [
    {
      icon: BookOpen,
      title: "Practical Education",
      description:
        "Easy-to-understand lessons designed to build useful car care knowledge.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Learning",
      description:
        "Educational resources that help customers understand vehicle care.",
    },
    {
      icon: Award,
      title: "Quality Content",
      description:
        "Well-organized videos and documents for a better learning experience.",
    },
  ];

  return (
    <main className="about-page">
      <section className="about-hero">
        <span>ABOUT CAR CARE GARDEN</span>
        <h1>
          Learn More About <strong>Car Care</strong>
        </h1>
        <p>
          Helping people understand, maintain and care for their vehicles
          through accessible educational content.
        </p>
        <Link to="/shop">Explore Our Lessons</Link>
      </section>

      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=85"
            alt="Automotive maintenance"
          />
        </div>

        <div className="about-intro-content">
          <span>WHO WE ARE</span>
          <h2>
            Making Car Care <strong>Knowledge Accessible</strong>
          </h2>
          <p>
            Car Care Garden is an online educational platform focused on car
            maintenance, vehicle care and automotive knowledge.
          </p>
          <p>
            We provide video lessons and downloadable learning materials to help
            learners understand important vehicle care practices.
          </p>
          <div className="about-highlight">
            <Users size={23} />
            <span>Learn at your own pace, anytime and anywhere.</span>
          </div>
        </div>
      </section>

      <section className="about-purpose">
        <div className="about-purpose-card">
          <div>
            <Target size={30} />
          </div>
          <span>OUR MISSION</span>
          <h2>Empowering Better Car Care</h2>
          <p>
            To make practical car care education easier to access through
            organized lessons, videos and useful learning resources.
          </p>
        </div>

        <div className="about-purpose-card">
          <div>
            <Eye size={30} />
          </div>
          <span>OUR VISION</span>
          <h2>Building Knowledge for Everyone</h2>
          <p>
            To become a helpful online learning destination for people who want
            to improve their automotive knowledge.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-heading">
          <span>WHAT WE STAND FOR</span>
          <h2>Our Core Values</h2>
          <p>The principles behind our learning experience.</p>
        </div>

        <div className="about-values-grid">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <article className="about-value-card" key={item.title}>
                <Icon size={32} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to Improve Your Car Care Knowledge?</h2>
        <p>Explore our educational lessons and start learning today.</p>
        <Link to="/shop">Browse Lessons</Link>
      </section>
    </main>
  );
}

export default About;
