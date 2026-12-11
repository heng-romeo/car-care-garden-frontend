import { useMemo, useState } from "react";
import {
  ChartNoAxesCombined,
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  CreditCard,
  Wallet,
  CalendarDays,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
} from "lucide-react";

import "./AdminReports.css";

const monthlyData = [
  { month: "Jan", revenue: 1200, orders: 35 },
  { month: "Feb", revenue: 1800, orders: 48 },
  { month: "Mar", revenue: 1500, orders: 42 },
  { month: "Apr", revenue: 2300, orders: 65 },
  { month: "May", revenue: 1900, orders: 54 },
  { month: "Jun", revenue: 2800, orders: 78 },
  { month: "Jul", revenue: 2400, orders: 69 },
  { month: "Aug", revenue: 3200, orders: 88 },
  { month: "Sep", revenue: 2900, orders: 81 },
  { month: "Oct", revenue: 3800, orders: 105 },
  { month: "Nov", revenue: 4200, orders: 118 },
  { month: "Dec", revenue: 5100, orders: 142 },
];

const productData = [
  {
    id: 1,
    name: "Basic Car Maintenance",
    category: "Car Maintenance",
    sales: 245,
    revenue: 4890,
  },
  {
    id: 2,
    name: "Engine & Performance",
    category: "Engine & Performance",
    sales: 186,
    revenue: 3720,
  },
  {
    id: 3,
    name: "Brake & ABS Systems",
    category: "Braking & ABS",
    sales: 142,
    revenue: 2840,
  },
  {
    id: 4,
    name: "Safe Driving Course",
    category: "Safe Driving",
    sales: 118,
    revenue: 2360,
  },
  {
    id: 5,
    name: "Electrical Systems",
    category: "Electrical Systems",
    sales: 96,
    revenue: 1920,
  },
];

const paymentData = [
  {
    name: "ABA Bank",
    amount: 8420,
    percentage: 68,
    color: "aba",
  },
  {
    name: "ACLEDA Bank",
    amount: 3960,
    percentage: 32,
    color: "acleda",
  },
];

const orderData = [
  { name: "Confirmed", count: 856, color: "confirmed" },
  { name: "Pending", count: 124, color: "pending" },
  { name: "Cancelled", count: 48, color: "cancelled" },
  { name: "Review", count: 36, color: "review" },
];

function AdminReports() {
  const [period, setPeriod] = useState("year");
  const [selectedYear, setSelectedYear] = useState("2026");

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);

  const filteredMonthlyData = useMemo(() => {
    if (period === "last6") {
      return monthlyData.slice(-6);
    }

    if (period === "last3") {
      return monthlyData.slice(-3);
    }

    return monthlyData;
  }, [period]);

  const totalRevenue = filteredMonthlyData.reduce(
    (sum, item) => sum + item.revenue,
    0,
  );

  const totalOrders = filteredMonthlyData.reduce(
    (sum, item) => sum + item.orders,
    0,
  );

  const maxRevenue = Math.max(
    ...filteredMonthlyData.map((item) => item.revenue),
  );

  const totalProductRevenue = productData.reduce(
    (sum, product) => sum + product.revenue,
    0,
  );

  const totalPayments = paymentData.reduce(
    (sum, payment) => sum + payment.amount,
    0,
  );

  const totalStatusOrders = orderData.reduce(
    (sum, order) => sum + order.count,
    0,
  );

  const handleExport = () => {
    const rows = [
      ["Month", "Revenue (USD)", "Orders"],
      ...filteredMonthlyData.map((item) => [
        item.month,
        item.revenue,
        item.orders,
      ]),
    ];

    const csvContent = rows.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `car-care-garden-report-${selectedYear}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-reports">
      {/* HEADER */}
      <div className="reports-page-header">
        <div>
          <span className="reports-eyebrow">BUSINESS ANALYTICS</span>

          <h1>Reports & Analytics</h1>

          <p>Monitor sales performance and business growth.</p>
        </div>

        <button className="reports-export-btn" onClick={handleExport}>
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {/* FILTERS */}
      <div className="reports-toolbar">
        <div className="reports-filter-label">
          <CalendarDays size={18} />
          <span>Reporting Period</span>
        </div>

        <div className="reports-filter-controls">
          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="year">Full Year</option>
            <option value="last6">Last 6 Months</option>
            <option value="last3">Last 3 Months</option>
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
        </div>
      </div>

      {/* OVERVIEW CARDS */}
      <section className="reports-stats-grid">
        <div className="reports-stat-card">
          <div className="reports-stat-top">
            <div className="reports-stat-icon">
              <DollarSign size={21} />
            </div>
            <span className="reports-trend positive">
              <ArrowUpRight size={14} />
              18.5%
            </span>
          </div>

          <span className="reports-stat-label">Total Revenue</span>

          <h2>{formatMoney(totalRevenue)}</h2>

          <p>Revenue in selected period</p>
        </div>

        <div className="reports-stat-card">
          <div className="reports-stat-top">
            <div className="reports-stat-icon">
              <ShoppingBag size={21} />
            </div>
            <span className="reports-trend positive">
              <ArrowUpRight size={14} />
              12.8%
            </span>
          </div>

          <span className="reports-stat-label">Total Orders</span>

          <h2>{totalOrders.toLocaleString()}</h2>

          <p>Orders in selected period</p>
        </div>

        <div className="reports-stat-card">
          <div className="reports-stat-top">
            <div className="reports-stat-icon">
              <Users size={21} />
            </div>
            <span className="reports-trend positive">
              <ArrowUpRight size={14} />
              9.2%
            </span>
          </div>

          <span className="reports-stat-label">Total Customers</span>

          <h2>856</h2>

          <p>Customer accounts and guests</p>
        </div>

        <div className="reports-stat-card">
          <div className="reports-stat-top">
            <div className="reports-stat-icon">
              <TrendingUp size={21} />
            </div>
            <span className="reports-trend positive">
              <ArrowUpRight size={14} />
              6.4%
            </span>
          </div>

          <span className="reports-stat-label">Average Order Value</span>

          <h2>
            {formatMoney(totalOrders > 0 ? totalRevenue / totalOrders : 0)}
          </h2>

          <p>Average revenue per order</p>
        </div>
      </section>

      {/* REVENUE CHART */}
      <section className="reports-chart-panel">
        <div className="reports-section-header">
          <div>
            <h2>Revenue Overview</h2>
            <p>Monthly sales performance</p>
          </div>

          <div className="reports-chart-total">
            <span>Total Revenue</span>
            <strong>{formatMoney(totalRevenue)}</strong>
          </div>
        </div>

        <div className="reports-chart">
          <div className="reports-chart-y-axis">
            {[5000, 4000, 3000, 2000, 1000, 0].map((value) => (
              <span key={value}>
                {value === 0 ? "$0" : `$${value / 1000}k`}
              </span>
            ))}
          </div>

          <div className="reports-chart-content">
            <div className="reports-chart-grid">
              {[0, 1, 2, 3, 4, 5].map((line) => (
                <div key={line}></div>
              ))}
            </div>

            <div className="reports-bars">
              {filteredMonthlyData.map((item) => (
                <div className="reports-bar-column" key={item.month}>
                  <div className="reports-bar-area">
                    <div
                      className="reports-bar"
                      style={{
                        height: `${(item.revenue / 5500) * 100}%`,
                      }}
                      title={`${item.month}: ${formatMoney(item.revenue)}`}
                    >
                      <span className="reports-bar-tooltip">
                        {formatMoney(item.revenue)}
                      </span>
                    </div>
                  </div>

                  <span className="reports-month-label">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="reports-chart-legend">
          <span></span>
          Monthly Revenue
        </div>
      </section>

      {/* LOWER GRID */}
      <div className="reports-lower-grid">
        {/* TOP PRODUCTS */}
        <section className="reports-panel">
          <div className="reports-section-header">
            <div>
              <h2>Top-Selling Products</h2>
              <p>Best-performing lessons</p>
            </div>

            <ShoppingBag size={20} />
          </div>

          <div className="reports-products-list">
            {productData.map((product, index) => (
              <div className="reports-product-row" key={product.id}>
                <div className="reports-product-rank">{index + 1}</div>

                <div className="reports-product-info">
                  <strong>{product.name}</strong>
                  <span>{product.category}</span>

                  <div className="reports-product-progress">
                    <div
                      style={{
                        width: `${(product.revenue / productData[0].revenue) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="reports-product-sales">
                  <strong>{product.sales}</strong>
                  <span>Sales</span>
                  <strong className="reports-product-revenue">
                    {formatMoney(product.revenue)}
                  </strong>
                </div>
              </div>
            ))}
          </div>

          <div className="reports-panel-footer">
            <span>Total Product Revenue</span>
            <strong>{formatMoney(totalProductRevenue)}</strong>
          </div>
        </section>

        {/* PAYMENT METHODS */}
        <section className="reports-panel">
          <div className="reports-section-header">
            <div>
              <h2>Payment Methods</h2>
              <p>Revenue by payment provider</p>
            </div>

            <CreditCard size={20} />
          </div>

          <div className="reports-payment-total">
            <span>Total Payments</span>
            <h2>{formatMoney(totalPayments)}</h2>
          </div>

          <div className="reports-payment-list">
            {paymentData.map((payment) => (
              <div className="reports-payment-item" key={payment.name}>
                <div className="reports-payment-info">
                  <div className={`reports-payment-icon ${payment.color}`}>
                    <Wallet size={19} />
                  </div>

                  <div>
                    <strong>{payment.name}</strong>
                    <span>{payment.percentage}% of payments</span>
                  </div>

                  <strong className="reports-payment-amount">
                    {formatMoney(payment.amount)}
                  </strong>
                </div>

                <div className="reports-payment-progress">
                  <div
                    className={payment.color}
                    style={{ width: `${payment.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="reports-panel-footer">
            <span>Supported Banks</span>
            <strong>2 Methods</strong>
          </div>
        </section>
      </div>

      {/* ORDER STATUS */}
      <section className="reports-panel reports-order-panel">
        <div className="reports-section-header">
          <div>
            <h2>Order Status Summary</h2>
            <p>Overview of order processing</p>
          </div>

          <FileText size={20} />
        </div>

        <div className="reports-order-summary">
          {orderData.map((order) => (
            <div className="reports-order-item" key={order.name}>
              <div className="reports-order-info">
                <span className={`reports-order-dot ${order.color}`}></span>
                <span>{order.name}</span>
              </div>

              <div className="reports-order-value">
                <strong>{order.count}</strong>

                <span>
                  {((order.count / totalStatusOrders) * 100).toFixed(1)}%
                </span>
              </div>

              <div className="reports-order-progress">
                <div
                  className={order.color}
                  style={{
                    width: `${(order.count / totalStatusOrders) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="reports-panel-footer">
          <span>Total Orders</span>
          <strong>{totalStatusOrders.toLocaleString()}</strong>
        </div>
      </section>

      {/* REPORT NOTE */}
      <div className="reports-demo-note">
        <FileText size={17} />
        <p>
          Reports currently display sample data for demonstration. Real sales
          and payment figures will be connected to the database later.
        </p>
      </div>
    </div>
  );
}

export default AdminReports;
