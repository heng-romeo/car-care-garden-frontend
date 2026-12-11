import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import "./Contact.css";

const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/KkJ9jTXS7eEcnJDe7";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus(
      "Your message is ready. Message delivery will be enabled after backend integration.",
    );
  };

  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <span>GET IN TOUCH</span>
        <h1>
          Let's <strong>Talk</strong>
        </h1>
        <p>
          Have questions about our lessons or learning materials? We'd love to
          hear from you.
        </p>
      </section>

      {/* CONTACT INFORMATION + FORM */}
      <section className="contact-container">
        <div className="contact-info">
          <span className="contact-label">CONTACT INFORMATION</span>

          <h2>
            We're Here to <strong>Help You</strong>
          </h2>

          <p className="contact-info-description">
            Contact our team if you need assistance with courses, purchases,
            payments or your customer account.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <div>
                <Mail size={22} />
              </div>
              <section>
                <h3>Email Support</h3>
                <p>hengbenz092@gmail.com</p>
              </section>
            </div>

            <div className="contact-info-item">
              <div>
                <Phone size={22} />
              </div>
              <section>
                <h3>Phone Support</h3>
                <p>+855 96 979 7660</p>
              </section>
            </div>

            <div className="contact-info-item">
              <div>
                <MapPin size={22} />
              </div>
              <section>
                <h3>Our Location</h3>
                <p>Phnom Penh, Cambodia</p>
              </section>
            </div>

            <div className="contact-info-item">
              <div>
                <Clock size={22} />
              </div>
              <section>
                <h3>Support Hours</h3>
                <p>24/7 Support</p>
              </section>
            </div>
          </div>

          <div className="contact-social">
            <h3>Stay Connected</h3>
            <p>Follow Car Care Garden on social media.</p>
            <span>Social media links coming soon.</span>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-card">
          <div className="contact-form-heading">
            <MessageCircle size={28} />
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and let us know how we can help.</p>
          </div>

          {status && <div className="contact-success">{status}</div>}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-row">
              <label>
                Full Name *
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </label>

              <label>
                Email Address *
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </label>
            </div>

            <label>
              Subject *
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                required
              />
            </label>

            <label>
              Your Message *
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={6}
                required
              />
            </label>

            <button type="submit" className="contact-submit">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="contact-map">
        <div className="contact-map-content">
          <div className="contact-map-info">
            <MapPin size={35} />
            <h2>Our Location</h2>
            <p>Phnom Penh, Cambodia</p>
          </div>

          <div className="contact-map-frame">
            <iframe
              src="https://maps.google.com/maps?q=Phnom+Penh,+Cambodia&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Car Care Garden Office Location"
            />
          </div>

          <a
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-map-directions"
          >
            Get Directions <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;
