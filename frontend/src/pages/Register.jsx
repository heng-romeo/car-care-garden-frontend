import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    if (form.password.value.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    setMessage(
      "Registration UI is ready. Account creation will be connected to the backend later.",
    );
  };

  return (
    <main className="register-page">
      <div className="register-card">
        <span className="register-label">JOIN OUR COMMUNITY</span>

        <h1 className="register-title">
          Create <span>Account</span>
        </h1>

        <p className="register-description">
          Create your account and start learning with Car Care Garden.
        </p>

        {message && <div className="register-message">{message}</div>}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-group">
            <label>Full Name</label>
            <div className="register-input-wrapper">
              <UserRound size={18} />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="register-group">
            <label>Email Address</label>
            <div className="register-input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="register-group">
            <label>Password</label>
            <div className="register-input-wrapper">
              <LockKeyhole size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password (8+ characters)"
                minLength={8}
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <label className="register-terms">
            <input type="checkbox" required />
            <span>I agree to the Terms & Conditions and Privacy Policy.</span>
          </label>

          <button type="submit" className="register-button">
            Create My Account
          </button>
        </form>

        <p className="register-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <div className="register-security">
          <LockKeyhole size={15} />
          Secure Customer Registration
        </div>
      </div>
    </main>
  );
}

export default Register;
