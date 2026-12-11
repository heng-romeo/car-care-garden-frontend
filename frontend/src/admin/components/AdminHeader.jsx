import { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";
import "./AdminHeader.css";

function AdminHeader({ onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          className="admin-menu-toggle"
          onClick={onMenuClick}
          aria-label="Open admin menu"
        >
          <Menu size={23} />
        </button>

        <div className="admin-header-search">
          <Search size={19} />
          <input type="search" placeholder="Search anything..." />
          <span>Ctrl K</span>
        </div>
      </div>

      <div className="admin-header-right">
        <div className="admin-notification-wrapper">
          <button
            className={`admin-header-icon ${notificationOpen ? "active" : ""}`}
            onClick={() => setNotificationOpen(!notificationOpen)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="notification-dot" />
          </button>

          {notificationOpen && (
            <div className="admin-dropdown notification-dropdown">
              <h3>Notifications</h3>
              <div className="notification-empty">
                <Bell size={25} />
                <p>No new notifications</p>
              </div>
            </div>
          )}
        </div>

        <div className="admin-profile-wrapper">
          <button
            className="admin-profile-button"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <div className="admin-avatar">
              <UserRound size={20} />
            </div>

            <div className="admin-profile-info">
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>

            <ChevronDown size={17} />
          </button>

          {profileOpen && (
            <div className="admin-dropdown profile-dropdown">
              <div className="dropdown-profile-info">
                <strong>Administrator</strong>
                <span>admin@carcaregarden.com</span>
              </div>

              <button onClick={() => alert("Profile settings coming soon.")}>
                <UserRound size={17} />
                My Profile
              </button>

              <button onClick={() => alert("Settings coming soon.")}>
                <Settings size={17} />
                Settings
              </button>

              <button
                className="dropdown-logout"
                onClick={() =>
                  alert("Logout will be enabled after backend integration.")
                }
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
