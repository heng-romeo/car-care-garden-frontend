import { useState } from "react";
import {
  Search,
  CreditCard,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  X,
  Check,
  Ban,
  RefreshCw,
  Landmark,
  Image as ImageIcon,
} from "lucide-react";

import "./AdminPayments.css";

const initialPayments = [
  {
    id: 1,
    transactionId: "TXN-20261210001",
    orderNumber: "CCG-20260001",
    customer: "Dara Sok",
    email: "dara@example.com",
    amount: 29.99,
    method: "ABA Bank",
    status: "Pending",
    date: "2026-12-10",
    proof: "",
    note: "",
  },
  {
    id: 2,
    transactionId: "TXN-20261210002",
    orderNumber: "CCG-20260002",
    customer: "Sophea Chan",
    email: "sophea@example.com",
    amount: 49.99,
    method: "ACLEDA Bank",
    status: "Confirmed",
    date: "2026-12-10",
    proof: "",
    note: "",
  },
  {
    id: 3,
    transactionId: "TXN-20261210003",
    orderNumber: "CCG-20260003",
    customer: "Vicheka Lim",
    email: "vicheka@example.com",
    amount: 19.99,
    method: "ABA Bank",
    status: "Rejected",
    date: "2026-12-09",
    proof: "",
    note: "Incorrect payment amount.",
  },
  {
    id: 4,
    transactionId: "TXN-20261211001",
    orderNumber: "CCG-20260004",
    customer: "Rithy Heng",
    email: "rithy@example.com",
    amount: 39.99,
    method: "ABA Bank",
    status: "Pending",
    date: "2026-12-11",
    proof: "",
    note: "",
  },
];

function AdminPayments() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [requestMessage, setRequestMessage] = useState("");
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showProofModal, setShowProofModal] = useState(false);
  const [proofFile, setProofFile] = useState(null);

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const pendingCount = payments.filter(
    (payment) => payment.status === "Pending",
  ).length;

  const confirmedCount = payments.filter(
    (payment) => payment.status === "Confirmed",
  ).length;

  const confirmedRevenue = payments
    .filter((payment) => payment.status === "Confirmed")
    .reduce((total, payment) => total + payment.amount, 0);

  const filteredPayments = payments.filter((payment) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      payment.transactionId.toLowerCase().includes(keyword) ||
      payment.orderNumber.toLowerCase().includes(keyword) ||
      payment.customer.toLowerCase().includes(keyword) ||
      payment.email.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "All" || payment.status === statusFilter;

    const matchesMethod =
      methodFilter === "All" || payment.method === methodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  const updatePayment = (id, status, note = "") => {
    setPayments((current) =>
      current.map((payment) =>
        payment.id === id ? { ...payment, status, note } : payment,
      ),
    );

    setSelectedPayment((current) =>
      current?.id === id ? { ...current, status, note } : current,
    );
  };

  const handleConfirm = (payment) => {
    if (payment.status !== "Pending") return;

    const confirmed = window.confirm(
      `Confirm payment ${payment.transactionId}?\n\nPlease verify the transaction with the bank before confirming.`,
    );

    if (!confirmed) return;

    updatePayment(payment.id, "Confirmed", "");
  };

  const handleReject = (payment) => {
    if (payment.status !== "Pending") return;

    const reason = window.prompt(
      "Enter the reason for rejecting this payment:",
    );

    if (reason === null || !reason.trim()) return;

    updatePayment(payment.id, "Rejected", reason.trim());
  };

  const openRequestModal = (payment) => {
    setSelectedPayment(payment);
    setRequestMessage("");
    setShowRequestModal(true);
  };

  const handleRequestProof = (e) => {
    e.preventDefault();

    if (!requestMessage.trim()) return;

    updatePayment(selectedPayment.id, "Proof Requested", requestMessage.trim());

    setShowRequestModal(false);
  };

  const openProofModal = (payment) => {
    setSelectedPayment(payment);
    setProofFile(null);
    setShowProofModal(true);
  };

  const handleProofUpload = (e) => {
    e.preventDefault();

    if (!proofFile) {
      alert("Please select a payment screenshot.");
      return;
    }

    const previewUrl = URL.createObjectURL(proofFile);

    setPayments((current) =>
      current.map((payment) =>
        payment.id === selectedPayment.id
          ? { ...payment, proof: previewUrl }
          : payment,
      ),
    );

    setSelectedPayment((current) => ({
      ...current,
      proof: previewUrl,
    }));

    setShowProofModal(false);
  };

  return (
    <div className="admin-payments">
      {/* PAGE HEADER */}
      <div className="payments-page-header">
        <div>
          <span className="payments-eyebrow">FINANCIAL MANAGEMENT</span>
          <h1>Payments</h1>
          <p>Review transactions and manage customer payment verification.</p>
        </div>
      </div>

      {/* STATISTICS */}
      <section className="payments-stats">
        <div className="payments-stat-card">
          <div className="payments-stat-icon">
            <CreditCard size={22} />
          </div>
          <div>
            <span>Total Transactions</span>
            <h2>{payments.length}</h2>
          </div>
        </div>

        <div className="payments-stat-card">
          <div className="payments-stat-icon">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending Verification</span>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="payments-stat-card">
          <div className="payments-stat-icon">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Confirmed Payments</span>
            <h2>{confirmedCount}</h2>
          </div>
        </div>

        <div className="payments-stat-card">
          <div className="payments-stat-icon">
            <Landmark size={22} />
          </div>
          <div>
            <span>Confirmed Revenue</span>
            <h2>{formatMoney(confirmedRevenue)}</h2>
          </div>
        </div>
      </section>

      {/* PAYMENT METHODS */}
      <section className="payment-method-cards">
        <div className="payment-method-card">
          <div className="payment-method-logo aba-logo">ABA</div>
          <div>
            <strong>ABA Bank</strong>
            <span>
              {payments.filter((p) => p.method === "ABA Bank").length}{" "}
              transactions
            </span>
          </div>
        </div>

        <div className="payment-method-card">
          <div className="payment-method-logo acleda-logo">A</div>
          <div>
            <strong>ACLEDA Bank</strong>
            <span>
              {payments.filter((p) => p.method === "ACLEDA Bank").length}{" "}
              transactions
            </span>
          </div>
        </div>
      </section>

      {/* PAYMENT PANEL */}
      <section className="payments-panel">
        <div className="payments-panel-header">
          <div>
            <h2>Payment History</h2>
            <p>Review customer payment transactions.</p>
          </div>

          <span className="payments-total">
            {filteredPayments.length} Payments
          </span>
        </div>

        {/* TOOLBAR */}
        <div className="payments-toolbar">
          <div className="payments-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search transaction, order or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="payments-filters">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Proof Requested">Proof Requested</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
            >
              <option value="All">All Methods</option>
              <option value="ABA Bank">ABA Bank</option>
              <option value="ACLEDA Bank">ACLEDA Bank</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="payments-table-wrapper">
          <table className="payments-table">
            <thead>
              <tr>
                <th>TRANSACTION</th>
                <th>CUSTOMER</th>
                <th>ORDER ID</th>
                <th>AMOUNT</th>
                <th>METHOD</th>
                <th>STATUS</th>
                <th>DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id}>
                  <td>
                    <strong className="payment-transaction-id">
                      {payment.transactionId}
                    </strong>
                  </td>

                  <td>
                    <div className="payment-customer">
                      <strong>{payment.customer}</strong>
                      <span>{payment.email}</span>
                    </div>
                  </td>

                  <td>{payment.orderNumber}</td>

                  <td>
                    <strong className="payment-amount">
                      {formatMoney(payment.amount)}
                    </strong>
                  </td>

                  <td>
                    <span className="payment-method-label">
                      {payment.method}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`payment-status ${payment.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {payment.status}
                    </span>
                  </td>

                  <td>{payment.date}</td>

                  <td>
                    <div className="payment-actions">
                      <button
                        title="View Details"
                        onClick={() => setSelectedPayment(payment)}
                      >
                        <Eye size={17} />
                      </button>

                      {payment.status === "Pending" && (
                        <>
                          <button
                            title="Confirm Payment"
                            className="payment-confirm-btn"
                            onClick={() => handleConfirm(payment)}
                          >
                            <Check size={17} />
                          </button>

                          <button
                            title="Request New Proof"
                            className="payment-request-btn"
                            onClick={() => openRequestModal(payment)}
                          >
                            <RefreshCw size={17} />
                          </button>

                          <button
                            title="Reject Payment"
                            className="payment-reject-btn"
                            onClick={() => handleReject(payment)}
                          >
                            <Ban size={17} />
                          </button>
                        </>
                      )}

                      {payment.status === "Proof Requested" && (
                        <button
                          title="Review Updated Proof"
                          className="payment-request-btn"
                          onClick={() => setSelectedPayment(payment)}
                        >
                          <Eye size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan="8">
                    <div className="payments-empty">
                      <CreditCard size={35} />
                      <h3>No payments found</h3>
                      <p>Try another search or filter.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* PAYMENT DETAILS MODAL */}
      {selectedPayment && !showRequestModal && !showProofModal && (
        <div
          className="payments-modal-overlay"
          onClick={() => setSelectedPayment(null)}
        >
          <div className="payments-modal" onClick={(e) => e.stopPropagation()}>
            <div className="payments-modal-header">
              <div>
                <span>PAYMENT DETAILS</span>
                <h2>{selectedPayment.transactionId}</h2>
              </div>

              <button onClick={() => setSelectedPayment(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="payments-modal-body">
              <div className="payment-detail-grid">
                <div>
                  <span>Customer</span>
                  <strong>{selectedPayment.customer}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>{selectedPayment.email}</strong>
                </div>

                <div>
                  <span>Order ID</span>
                  <strong>{selectedPayment.orderNumber}</strong>
                </div>

                <div>
                  <span>Payment Method</span>
                  <strong>{selectedPayment.method}</strong>
                </div>

                <div>
                  <span>Payment Date</span>
                  <strong>{selectedPayment.date}</strong>
                </div>

                <div>
                  <span>Status</span>
                  <span
                    className={`payment-status ${selectedPayment.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {selectedPayment.status}
                  </span>
                </div>
              </div>

              <div className="payment-detail-amount">
                <span>Payment Amount</span>
                <strong>{formatMoney(selectedPayment.amount)}</strong>
              </div>

              <div className="payment-proof-section">
                <div className="payment-proof-heading">
                  <h3>Payment Screenshot</h3>

                  <button onClick={() => openProofModal(selectedPayment)}>
                    <ImageIcon size={15} />
                    Add Proof
                  </button>
                </div>

                {selectedPayment.proof ? (
                  <a
                    href={selectedPayment.proof}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={selectedPayment.proof}
                      alt="Payment proof"
                      className="payment-proof-image"
                    />
                  </a>
                ) : (
                  <div className="payment-proof-empty">
                    <ImageIcon size={28} />
                    <p>No payment screenshot available.</p>
                  </div>
                )}
              </div>

              {selectedPayment.note && (
                <div className="payment-admin-note">
                  <strong>Admin Note</strong>
                  <p>{selectedPayment.note}</p>
                </div>
              )}

              {selectedPayment.status === "Pending" && (
                <div className="payment-verification-warning">
                  <AlertCircle size={18} />
                  <p>
                    Verify the actual bank transaction before confirming. A
                    screenshot alone is not proof of successful payment.
                  </p>
                </div>
              )}
            </div>

            <div className="payments-modal-actions">
              <button
                className="payments-close-btn"
                onClick={() => setSelectedPayment(null)}
              >
                Close
              </button>

              {selectedPayment.status === "Pending" && (
                <>
                  <button
                    className="payments-request-btn"
                    onClick={() => openRequestModal(selectedPayment)}
                  >
                    <RefreshCw size={16} />
                    Request New Proof
                  </button>

                  <button
                    className="payments-confirm-btn"
                    onClick={() => handleConfirm(selectedPayment)}
                  >
                    <Check size={16} />
                    Confirm Payment
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* REQUEST NEW PROOF MODAL */}
      {showRequestModal && selectedPayment && (
        <div className="payments-modal-overlay">
          <div className="payments-small-modal">
            <div className="payments-modal-header">
              <div>
                <h2>Request New Proof</h2>
                <p>{selectedPayment.orderNumber}</p>
              </div>

              <button onClick={() => setShowRequestModal(false)}>
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={handleRequestProof}
              className="payments-request-form"
            >
              <label>
                Message to Customer *
                <textarea
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Please upload a clear payment screenshot..."
                  required
                  rows="4"
                />
              </label>

              <p className="payments-form-note">
                In the backend phase, this request will trigger an email
                notification to the customer.
              </p>

              <div className="payments-modal-actions">
                <button
                  type="button"
                  className="payments-close-btn"
                  onClick={() => setShowRequestModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="payments-confirm-btn">
                  Send Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPLOAD PROOF MODAL */}
      {showProofModal && selectedPayment && (
        <div className="payments-modal-overlay">
          <div className="payments-small-modal">
            <div className="payments-modal-header">
              <div>
                <h2>Add Payment Proof</h2>
                <p>{selectedPayment.orderNumber}</p>
              </div>

              <button onClick={() => setShowProofModal(false)}>
                <X size={21} />
              </button>
            </div>

            <form
              className="payments-request-form"
              onSubmit={handleProofUpload}
            >
              <label>
                Payment Screenshot
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                  required
                />
              </label>

              <div className="payments-modal-actions">
                <button
                  type="button"
                  className="payments-close-btn"
                  onClick={() => setShowProofModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="payments-confirm-btn">
                  Save Proof
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPayments;
