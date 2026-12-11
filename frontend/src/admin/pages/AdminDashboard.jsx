import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Clock,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Eye,
} from "lucide-react";

import "./AdminDashboard.css";

const stats = [
  {
    title: "Total Revenue",
    value: "$12,450.00",
    change: "+12.8%",
    positive: true,
    icon: DollarSign,
    description: "Compared to last month",
  },
  {
    title: "Total Orders",
    value: "1,248",
    change: "+8.2%",
    positive: true,
    icon: ShoppingBag,
    description: "Compared to last month",
  },
  {
    title: "Total Customers",
    value: "856",
    change: "+15.3%",
    positive: true,
    icon: Users,
    description: "Compared to last month",
  },
  {
    title: "Total Products",
    value: "24",
    change: "-2.4%",
    positive: false,
    icon: Package,
    description: "Compared to last month",
  },
];

const revenueData = [
  { month: "Jan", value: 45 },
  { month: "Feb", value: 65 },
  { month: "Mar", value: 52 },
  { month: "Apr", value: 78 },
  { month: "May", value: 60 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 68 },
  { month: "Aug", value: 92 },
  { month: "Sep", value: 75 },
  { month: "Oct", value: 88 },
  { month: "Nov", value: 70 },
  { month: "Dec", value: 100 },
];

const recentOrders = [
  {
    id: "#CCG-20260001",
    customer: "John Smith",
    email: "john@example.com",
    product: "Basic Car Maintenance",
    amount: "$25.00",
    status: "Confirmed",
  },
  {
    id: "#CCG-20260002",
    customer: "David Wilson",
    email: "david@example.com",
    product: "Engine & Performance",
    amount: "$35.00",
    status: "Pending",
  },
  {
    id: "#CCG-20260003",
    customer: "Sarah Johnson",
    email: "sarah@example.com",
    product: "Safe Driving Course",
    amount: "$20.00",
    status: "Confirmed",
  },
  {
    id: "#CCG-20260004",
    customer: "Michael Brown",
    email: "michael@example.com",
    product: "Car Maintenance",
    amount: "$15.00",
    status: "Cancelled",
  },
];

const topProducts = [
  {
    name: "Basic Car Maintenance",
    category: "Car Maintenance",
    sales: 245,
    revenue: "$2,450",
    percentage: 85,
  },
  {
    name: "Engine & Performance",
    category: "Engine",
    sales: 189,
    revenue: "$1,890",
    percentage: 68,
  },
  {
    name: "Safe Driving Course",
    category: "Safe Driving",
    sales: 156,
    revenue: "$1,560",
    percentage: 52,
  },
];

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      {/* PAGE HEADER */}
      <div className="dashboard-page-header">
        <div>
          <span className="dashboard-eyebrow">OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your store.</p>
        </div>

        <div className="dashboard-header-date">
          <Clock size={16} />
          <span>Dashboard Overview</span>
        </div>
      </div>

      {/* STATISTICS */}
      <section className="dashboard-stats">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article className="dashboard-stat-card" key={item.title}>
              <div className="stat-card-top">
                <div className="stat-icon">
                  <Icon size={22} />
                </div>

                <button
                  className="stat-more"
                  aria-label={`More about ${item.title}`}
                >
                  <MoreHorizontal size={21} />
                </button>
              </div>

              <p className="stat-title">{item.title}</p>
              <h2>{item.value}</h2>

              <div className="stat-card-bottom">
                <span
                  className={item.positive ? "stat-positive" : "stat-negative"}
                >
                  {item.positive ? (
                    <ArrowUpRight size={15} />
                  ) : (
                    <ArrowDownRight size={15} />
                  )}
                  {item.change}
                </span>

                <span>{item.description}</span>
              </div>
            </article>
          );
        })}
      </section>

      {/* CHART + SUMMARY */}
      <section className="dashboard-middle-grid">
        {/* REVENUE CHART */}
        <div className="dashboard-panel revenue-panel">
          <div className="dashboard-panel-header">
            <div>
              <h2>Revenue Overview</h2>
              <p>Monthly revenue performance</p>
            </div>

            <select defaultValue="2026" aria-label="Revenue year">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>

          <div className="revenue-total">
            <h3>$12,450.00</h3>
            <span>
              <ArrowUpRight size={15} />
              12.8%
            </span>
          </div>

          <div className="revenue-chart">
            <div className="chart-y-axis">
              <span>$10k</span>
              <span>$7.5k</span>
              <span>$5k</span>
              <span>$2.5k</span>
              <span>$0</span>
            </div>

            <div className="chart-main">
              <div className="chart-grid-lines">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="chart-bars">
                {revenueData.map((item) => (
                  <div className="chart-bar-column" key={item.month}>
                    <div
                      className="chart-bar"
                      style={{ height: `${item.value}%` }}
                      title={`${item.month}: ${item.value}%`}
                    />
                    <span>{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="dashboard-panel order-summary-panel">
          <div className="dashboard-panel-header">
            <div>
              <h2>Order Summary</h2>
              <p>Current order status</p>
            </div>

            <MoreHorizontal size={21} />
          </div>

          <div className="order-summary-total">
            <h3>1,248</h3>
            <span>Total Orders</span>
          </div>

          <div className="order-summary-list">
            <div className="order-summary-item">
              <div className="summary-label">
                <CheckCircle size={17} />
                <span>Confirmed</span>
              </div>
              <strong>986</strong>
              <div className="summary-progress">
                <span style={{ width: "79%" }} />
              </div>
            </div>

            <div className="order-summary-item">
              <div className="summary-label pending-label">
                <Clock size={17} />
                <span>Pending</span>
              </div>
              <strong>182</strong>
              <div className="summary-progress">
                <span style={{ width: "15%" }} />
              </div>
            </div>

            <div className="order-summary-item">
              <div className="summary-label cancelled-label">
                <AlertCircle size={17} />
                <span>Cancelled</span>
              </div>
              <strong>80</strong>
              <div className="summary-progress">
                <span style={{ width: "6%" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT ORDERS */}
      <section className="dashboard-panel recent-orders-panel">
        <div className="dashboard-panel-header">
          <div>
            <h2>Recent Orders</h2>
            <p>Latest customer transactions</p>
          </div>

          <a href="/admin/orders" className="dashboard-view-all">
            View All <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>

                  <td>
                    <div className="customer-cell">
                      <strong>{order.customer}</strong>
                      <span>{order.email}</span>
                    </div>
                  </td>

                  <td>{order.product}</td>
                  <td className="order-amount">{order.amount}</td>

                  <td>
                    <span
                      className={`order-status ${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="order-view-btn"
                      aria-label={`View ${order.id}`}
                      onClick={() => alert(`Viewing ${order.id} - Demo only`)}
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* TOP PRODUCTS */}
      <section className="dashboard-panel top-products-panel">
        <div className="dashboard-panel-header">
          <div>
            <h2>Top Selling Lessons</h2>
            <p>Best performing products</p>
          </div>

          <BookOpen size={21} />
        </div>

        <div className="top-products-list">
          {topProducts.map((product, index) => (
            <div className="top-product-item" key={product.name}>
              <div className="top-product-number">0{index + 1}</div>

              <div className="top-product-info">
                <h3>{product.name}</h3>
                <span>
                  {product.category} · {product.sales} sales
                </span>

                <div className="top-product-progress">
                  <span style={{ width: `${product.percentage}%` }} />
                </div>
              </div>

              <strong>{product.revenue}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
