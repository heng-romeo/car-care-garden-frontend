import {
  UserRound,
  BookOpen,
  FileText,
  PlayCircle,
  Clock,
  ShoppingBag,
  CreditCard,
  LogOut,
  Settings,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./MyAccount.css";

function MyAccount() {
  const customer = {
    name: "Customer Name",
    email: "customer@example.com",
  };

  const stats = [
    { icon: BookOpen, label: "Purchased Lessons", value: "0" },
    { icon: ShoppingBag, label: "Total Orders", value: "0" },
    { icon: PlayCircle, label: "Available Videos", value: "0" },
    { icon: FileText, label: "Documents", value: "0" },
  ];

  return (
    <main className="account-page">
      <div className="account-container">
        <div className="account-heading">
          <span>MY ACCOUNT</span>
          <h1>
            Customer <strong>Dashboard</strong>
          </h1>
          <p>Manage your profile, lessons and purchases.</p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-profile">
              <div className="account-avatar">
                <UserRound size={35} />
              </div>

              <h3>{customer.name}</h3>
              <p>{customer.email}</p>
              <span>Customer Account</span>
            </div>

            <nav className="account-nav">
              <a href="#overview" className="active">
                <UserRound size={18} /> Dashboard
              </a>

              <a href="#lessons">
                <BookOpen size={18} /> My Lessons
              </a>

              <a href="#materials">
                <FileText size={18} /> My Documents
              </a>

              <a href="#orders">
                <ShoppingBag size={18} /> Order History
              </a>

              <a href="#payments">
                <CreditCard size={18} /> Payments
              </a>

              <a href="#profile">
                <Settings size={18} /> Profile Settings
              </a>
            </nav>

            <button
              className="account-logout"
              onClick={() =>
                alert("Logout will be connected to authentication later.")
              }
            >
              <LogOut size={18} /> Logout
            </button>
          </aside>

          <section className="account-main" id="overview">
            <div className="account-welcome">
              <div>
                <span>WELCOME BACK</span>
                <h2>Hello, {customer.name}!</h2>
                <p>Continue your car care learning journey.</p>
              </div>

              <Link to="/shop">
                Explore Lessons <ArrowRight size={17} />
              </Link>
            </div>

            <div className="account-stats">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="account-stat-card" key={item.label}>
                    <div className="account-stat-icon">
                      <Icon size={23} />
                    </div>

                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                );
              })}
            </div>

            <section className="account-section" id="lessons">
              <div className="account-section-heading">
                <div>
                  <span>YOUR LEARNING</span>
                  <h2>My Purchased Lessons</h2>
                </div>
              </div>

              <div className="account-empty">
                <BookOpen size={35} />
                <h3>No Purchased Lessons Yet</h3>
                <p>
                  Your purchased lessons will appear here after payment
                  confirmation.
                </p>
                <Link to="/shop">Browse Lessons</Link>
              </div>
            </section>

            <section className="account-section" id="materials">
              <div className="account-section-heading">
                <div>
                  <span>LEARNING MATERIALS</span>
                  <h2>My Videos & Documents</h2>
                </div>
              </div>

              <div className="account-materials">
                <div>
                  <PlayCircle size={25} />
                  <h3>Video Lessons</h3>
                  <p>Your available learning videos will appear here.</p>
                </div>

                <div>
                  <FileText size={25} />
                  <h3>PDF Documents</h3>
                  <p>Your available documents will appear here.</p>
                </div>
              </div>
            </section>

            <section className="account-section" id="orders">
              <div className="account-section-heading">
                <div>
                  <span>TRANSACTION RECORDS</span>
                  <h2>Recent Orders</h2>
                </div>
              </div>

              <div className="account-empty">
                <ShoppingBag size={35} />
                <h3>No Orders Found</h3>
                <p>Your order history will appear here.</p>
              </div>
            </section>

            <section className="account-section" id="payments">
              <div className="account-section-heading">
                <div>
                  <span>PAYMENT INFORMATION</span>
                  <h2>Payment Status</h2>
                </div>
              </div>

              <div className="account-payment-info">
                <CreditCard size={25} />
                <div>
                  <h3>No Pending Payments</h3>
                  <p>
                    Your payment records and verification status will appear
                    here.
                  </p>
                </div>
              </div>
            </section>

            <section className="account-section" id="profile">
              <div className="account-section-heading">
                <div>
                  <span>PERSONAL INFORMATION</span>
                  <h2>Profile Settings</h2>
                </div>
              </div>

              <div className="account-profile-info">
                <p>
                  <strong>Full Name:</strong> {customer.name}
                </p>
                <p>
                  <strong>Email:</strong> {customer.email}
                </p>
                <p>
                  <strong>Account Type:</strong> Customer
                </p>
                <p>
                  <strong>Access:</strong> No active lessons
                </p>
                <span>
                  <Clock size={15} /> Profile editing will be available later.
                </span>
              </div>
            </section>
          </section>
        </div>
      </div>
    </main>
  );
}

export default MyAccount;
