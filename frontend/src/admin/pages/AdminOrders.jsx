import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  X,
  Check,
  Ban,
  CreditCard,
} from "lucide-react";

import "./AdminOrders.css";

const initialOrders = [
  {
    id: 1,
    orderNumber: "CCG-20260001",
    customer: "Dara Sok",
    email: "dara@example.com",
    phone: "+855 12 345 678",
    product: "Basic Car Maintenance",
    amount: 29.99,
    method: "ABA Bank",
    status: "Pending",
    paymentStatus: "Under Review",
    date: "2026-12-10",
    proof: "",
  },
  {
    id: 2,
    orderNumber: "CCG-20260002",
    customer: "Sophea Chan",
    email: "sophea@example.com",
    phone: "+855 96 123 4567",
    product: "Engine & Performance",
    amount: 49.99,
    method: "ACLEDA Bank",
    status: "Confirmed",
    paymentStatus: "Paid",
    date: "2026-12-10",
    proof: "",
  },
  {
    id: 3,
    orderNumber: "CCG-20260003",
    customer: "Vicheka Lim",
    email: "vicheka@example.com",
    phone: "+855 88 123 4567",
    product: "Safe Driving Course",
    amount: 19.99,
    method: "ABA Bank",
    status: "Cancelled",
    paymentStatus: "Cancelled",
    date: "2026-12-09",
    proof: "",
  },
  {
    id: 4,
    orderNumber: "CCG-20260004",
    customer: "Rithy Heng",
    email: "rithy@example.com",
    phone: "+855 10 222 333",
    product: "Brake & ABS Systems",
    amount: 39.99,
    method: "ABA Bank",
    status: "Pending",
    paymentStatus: "Under Review",
    date: "2026-12-11",
    proof: "",
  },
];

function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const totalRevenue = orders
    .filter((order) => order.status === "Confirmed")
    .reduce((total, order) => total + order.amount, 0);

  const pendingCount = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const confirmedCount = orders.filter(
    (order) => order.status === "Confirmed",
  ).length;

  const filteredOrders = orders.filter((order) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      order.orderNumber.toLowerCase().includes(keyword) ||
      order.customer.toLowerCase().includes(keyword) ||
      order.email.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (id, status) => {
    const paymentStatus =
      status === "Confirmed"
        ? "Paid"
        : status === "Cancelled"
          ? "Cancelled"
          : "Under Review";

    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status, paymentStatus } : order,
      ),
    );

    setSelectedOrder((current) =>
      current?.id === id ? { ...current, status, paymentStatus } : current,
    );
  };

  const handleConfirm = (order) => {
    if (!window.confirm(`Confirm payment for ${order.orderNumber}?`)) {
      return;
    }

    updateOrderStatus(order.id, "Confirmed");
  };

  const handleCancel = (order) => {
    if (!window.confirm(`Cancel ${order.orderNumber}?`)) {
      return;
    }

    updateOrderStatus(order.id, "Cancelled");
  };

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <div className="admin-orders">
      {/* PAGE HEADER */}
      <div className="orders-page-header">
        <div>
          <span className="orders-eyebrow">SALES MANAGEMENT</span>
          <h1>Orders</h1>
          <p>Manage customer orders and payment confirmations.</p>
        </div>
      </div>

      {/* STATISTICS */}
      <section className="orders-stats">
        <div className="orders-stat-card">
          <div className="orders-stat-icon">
            <ShoppingBag size={22} />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending Orders</span>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Confirmed Orders</span>
            <h2>{confirmedCount}</h2>
          </div>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon">
            <CreditCard size={22} />
          </div>
          <div>
            <span>Confirmed Revenue</span>
            <h2>{formatMoney(totalRevenue)}</h2>
          </div>
        </div>
      </section>

      {/* ORDERS PANEL */}
      <section className="orders-panel">
        <div className="orders-panel-header">
          <div>
            <h2>All Orders</h2>
            <p>Review and manage customer purchases.</p>
          </div>

          <span className="orders-total">{filteredOrders.length} Orders</span>
        </div>

        {/* TOOLBAR */}
        <div className="orders-toolbar">
          <div className="orders-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search order ID, customer or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Orders</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>PRODUCT</th>
                <th>AMOUNT</th>
                <th>PAYMENT</th>
                <th>STATUS</th>
                <th>DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong className="order-id">{order.orderNumber}</strong>
                  </td>

                  <td>
                    <div className="order-customer">
                      <strong>{order.customer}</strong>
                      <span>{order.email}</span>
                    </div>
                  </td>

                  <td>{order.product}</td>

                  <td>
                    <strong className="order-amount">
                      {formatMoney(order.amount)}
                    </strong>
                  </td>

                  <td>
                    <span className="order-payment-method">{order.method}</span>
                  </td>

                  <td>
                    <span
                      className={`order-status ${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>{order.date}</td>

                  <td>
                    <div className="order-actions">
                      <button
                        title="View Details"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye size={17} />
                      </button>

                      {order.status === "Pending" && (
                        <>
                          <button
                            title="Confirm Order"
                            className="order-confirm-btn"
                            onClick={() => handleConfirm(order)}
                          >
                            <Check size={17} />
                          </button>

                          <button
                            title="Cancel Order"
                            className="order-cancel-btn"
                            onClick={() => handleCancel(order)}
                          >
                            <Ban size={17} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="8">
                    <div className="orders-empty">
                      <ShoppingBag size={35} />
                      <h3>No orders found</h3>
                      <p>Try another search or filter.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ORDER DETAILS MODAL */}
      {selectedOrder && (
        <div
          className="orders-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div className="orders-modal" onClick={(e) => e.stopPropagation()}>
            <div className="orders-modal-header">
              <div>
                <span>ORDER DETAILS</span>
                <h2>{selectedOrder.orderNumber}</h2>
              </div>

              <button onClick={() => setSelectedOrder(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="orders-modal-body">
              <div className="order-detail-section">
                <h3>Customer Information</h3>

                <div className="order-detail-grid">
                  <div>
                    <span>Customer Name</span>
                    <strong>{selectedOrder.customer}</strong>
                  </div>

                  <div>
                    <span>Email Address</span>
                    <strong>{selectedOrder.email}</strong>
                  </div>

                  <div>
                    <span>Phone Number</span>
                    <strong>{selectedOrder.phone}</strong>
                  </div>

                  <div>
                    <span>Order Date</span>
                    <strong>{selectedOrder.date}</strong>
                  </div>
                </div>
              </div>

              <div className="order-detail-section">
                <h3>Order Information</h3>

                <div className="order-detail-grid">
                  <div>
                    <span>Product</span>
                    <strong>{selectedOrder.product}</strong>
                  </div>

                  <div>
                    <span>Payment Method</span>
                    <strong>{selectedOrder.method}</strong>
                  </div>

                  <div>
                    <span>Payment Status</span>
                    <strong>{selectedOrder.paymentStatus}</strong>
                  </div>

                  <div>
                    <span>Order Status</span>
                    <span
                      className={`order-status ${selectedOrder.status.toLowerCase()}`}
                    >
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="order-detail-total">
                <span>Total Amount</span>
                <strong>{formatMoney(selectedOrder.amount)}</strong>
              </div>

              <div className="order-payment-proof">
                <h3>Payment Proof</h3>

                {selectedOrder.proof ? (
                  <a
                    href={selectedOrder.proof}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Payment Proof
                  </a>
                ) : (
                  <p>No payment proof uploaded yet (Demo Data).</p>
                )}
              </div>
            </div>

            <div className="orders-modal-actions">
              <button
                className="orders-close-btn"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>

              {selectedOrder.status === "Pending" && (
                <>
                  <button
                    className="orders-modal-cancel"
                    onClick={() => handleCancel(selectedOrder)}
                  >
                    <Ban size={16} />
                    Cancel Order
                  </button>

                  <button
                    className="orders-modal-confirm"
                    onClick={() => handleConfirm(selectedOrder)}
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
    </div>
  );
}

export default AdminOrders;
