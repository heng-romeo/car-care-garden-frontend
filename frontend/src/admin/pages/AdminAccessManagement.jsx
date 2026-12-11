import { useMemo, useState } from "react";
import {
  Search,
  ShieldCheck,
  Users,
  Clock,
  AlertCircle,
  Eye,
  CalendarDays,
  RefreshCw,
  Ban,
  CheckCircle,
  X,
  ChevronDown,
  History,
  UserRound,
  Package,
  Mail,
  Filter,
  RotateCcw,
} from "lucide-react";

import "./AdminAccessManagement.css";

const initialAccessData = [
  {
    id: 1,
    customer: "Dara Sok",
    email: "dara@example.com",
    orderId: "CCG-20260001",
    product: "Car Maintenance Basics",
    type: "Registered",
    duration: "1 Year",
    grantedAt: "2026-12-01T09:00:00",
    expiresAt: "2027-12-01T09:00:00",
    status: "Active",
    history: [],
  },
  {
    id: 2,
    customer: "Sophea Chan",
    email: "sophea@example.com",
    orderId: "CCG-20260002",
    product: "Engine & Performance",
    type: "Guest",
    duration: "1 Month",
    grantedAt: "2026-11-01T10:30:00",
    expiresAt: "2026-12-01T10:30:00",
    status: "Expired",
    history: [],
  },
  {
    id: 3,
    customer: "Vicheka Heng",
    email: "vicheka@example.com",
    orderId: "CCG-20260003",
    product: "Braking & ABS System",
    type: "Registered",
    duration: "Lifetime",
    grantedAt: "2026-12-05T14:00:00",
    expiresAt: null,
    status: "Active",
    history: [],
  },
  {
    id: 4,
    customer: "Rithy Kim",
    email: "rithy@example.com",
    orderId: "CCG-20260004",
    product: "Electrical Systems",
    type: "Guest",
    duration: "1 Day",
    grantedAt: "2026-12-08T08:00:00",
    expiresAt: "2026-12-09T08:00:00",
    status: "Revoked",
    history: [
      {
        action: "Access revoked",
        date: "2026-12-09T09:00:00",
      },
    ],
  },
  {
    id: 5,
    customer: "Monyka Lim",
    email: "monyka@example.com",
    orderId: "CCG-20260005",
    product: "Safe Driving Essentials",
    type: "Registered",
    duration: "6 Months",
    grantedAt: "2026-10-15T11:00:00",
    expiresAt: "2027-04-15T11:00:00",
    status: "Active",
    history: [],
  },
];

const durationOptions = [
  "1 Minute",
  "5 Minutes",
  "10 Minutes",
  "1 Hour",
  "1 Day",
  "1 Month",
  "6 Months",
  "1 Year",
  "Lifetime",
  "Custom",
];

const formatDate = (date) => {
  if (!date) return "Lifetime";

  return new Date(date).toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getDurationExpiry = (duration, customValue, customUnit, startDate) => {
  const date = new Date(startDate);

  const durationMap = {
    "1 Minute": 60 * 1000,
    "5 Minutes": 5 * 60 * 1000,
    "10 Minutes": 10 * 60 * 1000,
    "1 Hour": 60 * 60 * 1000,
    "1 Day": 24 * 60 * 60 * 1000,
    "1 Month": 30 * 24 * 60 * 60 * 1000,
    "6 Months": 180 * 24 * 60 * 60 * 1000,
    "1 Year": 365 * 24 * 60 * 60 * 1000,
  };

  if (duration === "Lifetime") return null;

  if (duration === "Custom") {
    const value = Number(customValue);

    if (!value || value <= 0) return undefined;

    const unitMap = {
      Minutes: 60 * 1000,
      Hours: 60 * 60 * 1000,
      Days: 24 * 60 * 60 * 1000,
      Months: 30 * 24 * 60 * 60 * 1000,
      Years: 365 * 24 * 60 * 60 * 1000,
    };

    return new Date(date.getTime() + value * unitMap[customUnit]).toISOString();
  }

  return new Date(date.getTime() + durationMap[duration]).toISOString();
};

function AdminAccessManagement() {
  const [accessList, setAccessList] = useState(initialAccessData);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const [selectedAccess, setSelectedAccess] = useState(null);
  const [modalType, setModalType] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("1 Month");
  const [customValue, setCustomValue] = useState("30");
  const [customUnit, setCustomUnit] = useState("Days");
  const [reason, setReason] = useState("");

  const [showHistory, setShowHistory] = useState(false);

  const activeCount = accessList.filter(
    (item) => item.status === "Active",
  ).length;

  const expiredCount = accessList.filter(
    (item) => item.status === "Expired",
  ).length;

  const revokedCount = accessList.filter(
    (item) => item.status === "Revoked",
  ).length;

  const filteredAccess = useMemo(() => {
    return accessList.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.customer.toLowerCase().includes(search) ||
        item.email.toLowerCase().includes(search) ||
        item.orderId.toLowerCase().includes(search) ||
        item.product.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType = typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [accessList, searchTerm, statusFilter, typeFilter]);

  const openExtendModal = (item) => {
    setSelectedAccess(item);
    setSelectedDuration("1 Month");
    setCustomValue("30");
    setCustomUnit("Days");
    setReason("");
    setModalType("extend");
  };

  const openRevokeModal = (item) => {
    setSelectedAccess(item);
    setReason("");
    setModalType("revoke");
  };

  const openDetails = (item) => {
    setSelectedAccess(item);
    setShowHistory(false);
    setModalType("details");
  };

  const closeModal = () => {
    setSelectedAccess(null);
    setModalType("");
    setReason("");
  };

  const addHistory = (item, action, details = "") => {
    return [
      {
        action,
        details,
        date: new Date().toISOString(),
      },
      ...(item.history || []),
    ];
  };

  const handleExtendAccess = () => {
    if (!selectedAccess) return;

    const now = new Date();

    const expiry = getDurationExpiry(
      selectedDuration,
      customValue,
      customUnit,
      now,
    );

    if (expiry === undefined) {
      alert("Please enter a valid custom duration.");
      return;
    }

    setAccessList((current) =>
      current.map((item) => {
        if (item.id !== selectedAccess.id) return item;

        return {
          ...item,
          duration:
            selectedDuration === "Custom"
              ? `${customValue} ${customUnit}`
              : selectedDuration,
          grantedAt: now.toISOString(),
          expiresAt: expiry,
          status: "Active",
          history: addHistory(
            item,
            "Access extended",
            `New duration: ${
              selectedDuration === "Custom"
                ? `${customValue} ${customUnit}`
                : selectedDuration
            }. ${reason}`,
          ),
        };
      }),
    );

    closeModal();
  };

  const handleRevokeAccess = () => {
    if (!selectedAccess) return;

    if (!reason.trim()) {
      alert("Please enter a reason for revoking access.");
      return;
    }

    setAccessList((current) =>
      current.map((item) => {
        if (item.id !== selectedAccess.id) return item;

        return {
          ...item,
          status: "Revoked",
          history: addHistory(item, "Access revoked", reason),
        };
      }),
    );

    closeModal();
  };

  const handleRestoreAccess = (item) => {
    const now = new Date();

    setAccessList((current) =>
      current.map((access) => {
        if (access.id !== item.id) return access;

        const expiry = getDurationExpiry(access.duration, null, null, now);

        // Custom duration strings are handled separately.
        let restoredExpiry = expiry;

        if (!expiry && access.duration !== "Lifetime") {
          const match = access.duration.match(
            /^(\d+)\s+(Minutes|Hours|Days|Months|Years)$/,
          );

          if (match) {
            const value = Number(match[1]);
            const unit = match[2];

            const unitMap = {
              Minutes: 60 * 1000,
              Hours: 60 * 60 * 1000,
              Days: 24 * 60 * 60 * 1000,
              Months: 30 * 24 * 60 * 60 * 1000,
              Years: 365 * 24 * 60 * 60 * 1000,
            };

            restoredExpiry = new Date(
              now.getTime() + value * unitMap[unit],
            ).toISOString();
          }
        }

        return {
          ...access,
          grantedAt: now.toISOString(),
          expiresAt: restoredExpiry,
          status: "Active",
          history: addHistory(
            access,
            "Access restored",
            "Admin restored customer access.",
          ),
        };
      }),
    );
  };

  return (
    <div className="admin-access-management">
      {/* PAGE HEADER */}

      <div className="access-page-header">
        <div>
          <span className="access-eyebrow">CONFIGURATION / ACCESS CONTROL</span>

          <h1>Access Management</h1>

          <p>
            Manage customer access, lesson permissions and expiration dates.
          </p>
        </div>

        <div className="access-header-icon">
          <ShieldCheck size={25} />
        </div>
      </div>

      {/* STATISTICS */}

      <section className="access-stats">
        <div className="access-stat-card">
          <div className="access-stat-icon">
            <Users size={21} />
          </div>

          <div>
            <span>Total Access</span>
            <h2>{accessList.length}</h2>
          </div>
        </div>

        <div className="access-stat-card">
          <div className="access-stat-icon active">
            <CheckCircle size={21} />
          </div>

          <div>
            <span>Active Access</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="access-stat-card">
          <div className="access-stat-icon expired">
            <Clock size={21} />
          </div>

          <div>
            <span>Expired Access</span>
            <h2>{expiredCount}</h2>
          </div>
        </div>

        <div className="access-stat-card">
          <div className="access-stat-icon revoked">
            <Ban size={21} />
          </div>

          <div>
            <span>Revoked Access</span>
            <h2>{revokedCount}</h2>
          </div>
        </div>
      </section>

      {/* ACCESS TABLE */}

      <section className="access-panel">
        <div className="access-panel-header">
          <div>
            <h2>Customer Access</h2>
            <p>View and manage access permissions for purchased lessons.</p>
          </div>

          <div className="access-secure-badge">
            <ShieldCheck size={15} />
            Access Control
          </div>
        </div>

        {/* FILTERS */}

        <div className="access-toolbar">
          <div className="access-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search customer, order ID or product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="access-filter">
            <Filter size={16} />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
              <option value="Revoked">Revoked</option>
            </select>

            <ChevronDown size={14} />
          </div>

          <div className="access-filter">
            <UserRound size={16} />

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Customers</option>
              <option value="Registered">Registered</option>
              <option value="Guest">Guest</option>
            </select>

            <ChevronDown size={14} />
          </div>
        </div>

        {/* TABLE */}

        <div className="access-table-wrapper">
          <table className="access-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product / Order</th>
                <th>Access Type</th>
                <th>Duration</th>
                <th>Granted At</th>
                <th>Expires At</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAccess.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="access-customer">
                      <div className="access-avatar">
                        {item.customer.charAt(0)}
                      </div>

                      <div>
                        <strong>{item.customer}</strong>
                        <span>{item.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="access-product">
                      <strong>{item.product}</strong>
                      <span>{item.orderId}</span>
                    </div>
                  </td>

                  <td>
                    <span className={`access-type ${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                  </td>

                  <td>
                    <span className="access-duration">{item.duration}</span>
                  </td>

                  <td>
                    <span className="access-date">
                      {formatDate(item.grantedAt)}
                    </span>
                  </td>

                  <td>
                    <span className="access-date">
                      {formatDate(item.expiresAt)}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`access-status ${item.status.toLowerCase()}`}
                    >
                      <span className="access-status-dot"></span>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="access-actions">
                      <button
                        className="access-action-btn view"
                        title="View details"
                        onClick={() => openDetails(item)}
                      >
                        <Eye size={15} />
                      </button>

                      {item.status === "Active" && (
                        <>
                          <button
                            className="access-action-btn extend"
                            title="Extend access"
                            onClick={() => openExtendModal(item)}
                          >
                            <RefreshCw size={15} />
                          </button>

                          <button
                            className="access-action-btn revoke"
                            title="Revoke access"
                            onClick={() => openRevokeModal(item)}
                          >
                            <Ban size={15} />
                          </button>
                        </>
                      )}

                      {(item.status === "Expired" ||
                        item.status === "Revoked") && (
                        <button
                          className="access-action-btn restore"
                          title="Restore access"
                          onClick={() => handleRestoreAccess(item)}
                        >
                          <RotateCcw size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAccess.length === 0 && (
                <tr>
                  <td colSpan="8">
                    <div className="access-empty">
                      <Search size={30} />
                      <strong>No access records found</strong>
                      <span>Try changing your search or filters.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="access-table-footer">
          <span>
            Showing <strong>{filteredAccess.length}</strong> of{" "}
            <strong>{accessList.length}</strong> records
          </span>
        </div>
      </section>

      {/* ACCESS INFORMATION */}

      <section className="access-info-panel">
        <div className="access-info-icon">
          <AlertCircle size={20} />
        </div>

        <div>
          <strong>Access Expiration Policy</strong>

          <p>
            Access duration starts when an administrator confirms payment and
            grants access. Each purchased product has its own access period.
            Lifetime access does not expire.
          </p>
        </div>
      </section>

      {/* EXTEND MODAL */}

      {modalType === "extend" && selectedAccess && (
        <div className="access-modal-overlay" onClick={closeModal}>
          <div className="access-modal" onClick={(e) => e.stopPropagation()}>
            <div className="access-modal-header">
              <div>
                <span>ACCESS CONTROL</span>
                <h3>Extend Customer Access</h3>
              </div>

              <button onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className="access-modal-customer">
              <div className="access-avatar">
                {selectedAccess.customer.charAt(0)}
              </div>

              <div>
                <strong>{selectedAccess.customer}</strong>
                <span>{selectedAccess.product}</span>
              </div>
            </div>

            <div className="access-modal-field">
              <label>Access Duration</label>

              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
              >
                {durationOptions.map((duration) => (
                  <option key={duration} value={duration}>
                    {duration}
                  </option>
                ))}
              </select>
            </div>

            {selectedDuration === "Custom" && (
              <div className="access-custom-duration">
                <div className="access-modal-field">
                  <label>Duration Value</label>

                  <input
                    type="number"
                    min="1"
                    value={customValue}
                    onChange={(e) => setCustomValue(e.target.value)}
                  />
                </div>

                <div className="access-modal-field">
                  <label>Unit</label>

                  <select
                    value={customUnit}
                    onChange={(e) => setCustomUnit(e.target.value)}
                  >
                    <option value="Minutes">Minutes</option>
                    <option value="Hours">Hours</option>
                    <option value="Days">Days</option>
                    <option value="Months">Months</option>
                    <option value="Years">Years</option>
                  </select>
                </div>
              </div>
            )}

            <div className="access-modal-field">
              <label>Admin Note (Optional)</label>

              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason for extending access..."
                rows="3"
              />
            </div>

            <div className="access-modal-actions">
              <button className="access-cancel-btn" onClick={closeModal}>
                Cancel
              </button>

              <button
                className="access-confirm-btn"
                onClick={handleExtendAccess}
              >
                <RefreshCw size={16} />
                Extend Access
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REVOKE MODAL */}

      {modalType === "revoke" && selectedAccess && (
        <div className="access-modal-overlay" onClick={closeModal}>
          <div className="access-modal" onClick={(e) => e.stopPropagation()}>
            <div className="access-modal-header">
              <div>
                <span>ACCESS CONTROL</span>
                <h3>Revoke Customer Access</h3>
              </div>

              <button onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className="access-warning">
              <AlertCircle size={20} />

              <p>
                This action will mark this access record as revoked. The
                customer will no longer be authorized to access this lesson once
                backend enforcement is implemented.
              </p>
            </div>

            <div className="access-modal-customer">
              <div className="access-avatar">
                {selectedAccess.customer.charAt(0)}
              </div>

              <div>
                <strong>{selectedAccess.customer}</strong>
                <span>{selectedAccess.email}</span>
              </div>
            </div>

            <div className="access-modal-field">
              <label>Reason for Revoking *</label>

              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason..."
                rows="3"
              />
            </div>

            <div className="access-modal-actions">
              <button className="access-cancel-btn" onClick={closeModal}>
                Cancel
              </button>

              <button
                className="access-revoke-confirm-btn"
                onClick={handleRevokeAccess}
              >
                <Ban size={16} />
                Revoke Access
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAILS MODAL */}

      {modalType === "details" && selectedAccess && (
        <div className="access-modal-overlay" onClick={closeModal}>
          <div
            className="access-modal access-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="access-modal-header">
              <div>
                <span>ACCESS RECORD</span>
                <h3>Access Details</h3>
              </div>

              <button onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className="access-details-profile">
              <div className="access-avatar large">
                {selectedAccess.customer.charAt(0)}
              </div>

              <div>
                <h3>{selectedAccess.customer}</h3>
                <p>{selectedAccess.email}</p>

                <span
                  className={`access-status ${selectedAccess.status.toLowerCase()}`}
                >
                  <span className="access-status-dot"></span>
                  {selectedAccess.status}
                </span>
              </div>
            </div>

            <div className="access-details-grid">
              <div>
                <span>
                  <Package size={14} /> Product
                </span>
                <strong>{selectedAccess.product}</strong>
              </div>

              <div>
                <span>
                  <CalendarDays size={14} /> Order ID
                </span>
                <strong>{selectedAccess.orderId}</strong>
              </div>

              <div>
                <span>
                  <UserRound size={14} /> Account Type
                </span>
                <strong>{selectedAccess.type}</strong>
              </div>

              <div>
                <span>
                  <Clock size={14} /> Duration
                </span>
                <strong>{selectedAccess.duration}</strong>
              </div>

              <div>
                <span>
                  <CalendarDays size={14} /> Granted At
                </span>
                <strong>{formatDate(selectedAccess.grantedAt)}</strong>
              </div>

              <div>
                <span>
                  <CalendarDays size={14} /> Expires At
                </span>
                <strong>{formatDate(selectedAccess.expiresAt)}</strong>
              </div>
            </div>

            <button
              className="access-history-toggle"
              onClick={() => setShowHistory(!showHistory)}
            >
              <History size={16} />
              Access History
              <ChevronDown size={16} className={showHistory ? "rotated" : ""} />
            </button>

            {showHistory && (
              <div className="access-history-list">
                {(selectedAccess.history || []).length > 0 ? (
                  selectedAccess.history.map((entry, index) => (
                    <div className="access-history-item" key={index}>
                      <span></span>

                      <div>
                        <strong>{entry.action}</strong>
                        <p>{entry.details || "No additional details."}</p>
                        <small>{formatDate(entry.date)}</small>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="access-history-empty">
                    No access history available yet.
                  </p>
                )}
              </div>
            )}

            <div className="access-modal-actions">
              <button className="access-cancel-btn" onClick={closeModal}>
                Close
              </button>

              {selectedAccess.status === "Active" && (
                <button
                  className="access-confirm-btn"
                  onClick={() => openExtendModal(selectedAccess)}
                >
                  <RefreshCw size={16} />
                  Extend Access
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminAccessManagement;
