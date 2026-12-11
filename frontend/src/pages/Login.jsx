import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      "Login UI is ready. Authentication will be connected to the backend later.",
    );
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <span className="login-label">WELCOME BACK</span>

        <h1 className="login-title">
          Car Care <span>Garden</span>
        </h1>

        <p className="login-description">
          Sign in to access your purchased lessons and learning materials.
        </p>

        {message && <div className="login-message">{message}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-group">
            <label>Email Address</label>
            <div className="login-input-wrapper">
              <Mail size={18} />
              <input type="email" placeholder="Enter your email" required />
            </div>
          </div>

          <div className="login-group">
            <label>Password</label>
            <div className="login-input-wrapper">
              <LockKeyhole size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="login-button">
            Login to Account
          </button>
        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/register">Create Account</Link>
        </p>

        <div className="login-security">
          <LockKeyhole size={15} />
          Secure Customer Account
        </div>
      </div>
    </main>
  );
}

export default Login;
