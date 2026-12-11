import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FileText,
  Video,
  ShoppingBag,
  CreditCard,
  Users,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
  Globe,
  LogOut,
  X,
} from "lucide-react";

import logo from "../../assets/car-care-garden-logo.png";
import "./AdminSidebar.css";

const menuGroups = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
      { name: "Products", path: "/admin/products", icon: Package },
      { name: "Documents", path: "/admin/documents", icon: FileText },
      { name: "Videos", path: "/admin/videos", icon: Video },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
      { name: "Payments", path: "/admin/payments", icon: CreditCard },
      { name: "Customers", path: "/admin/customers", icon: Users },
      { name: "Reports", path: "/admin/reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "CONFIGURATION",
    items: [
      {
        name: "Payment Settings",
        path: "/admin/payment-settings",
        icon: Settings,
      },
      { name: "Access Management", path: "/admin/access", icon: ShieldCheck },
    ],
  },
];

function AdminSidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      <div
        className={`admin-sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="admin-sidebar-top">
          <NavLink to="/admin" className="admin-sidebar-logo" onClick={onClose}>
            <img src={logo} alt="Car Care Garden" />
          </NavLink>

          <button
            className="admin-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="admin-sidebar-label">ADMIN PANEL</div>

        <nav className="admin-sidebar-nav">
          {menuGroups.map((group) => (
            <div className="admin-menu-group" key={group.title}>
              <p className="admin-menu-title">{group.title}</p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `admin-menu-link ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={19} strokeWidth={1.8} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <NavLink to="/" className="admin-menu-link" onClick={onClose}>
            <Globe size={19} />
            <span>Visit Website</span>
          </NavLink>

          <button
            className="admin-menu-link admin-logout"
            onClick={() =>
              alert("Logout will be enabled after backend integration.")
            }
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          <div className="admin-sidebar-version">
            <span className="admin-status-dot" />
            Admin Panel v1.0
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
