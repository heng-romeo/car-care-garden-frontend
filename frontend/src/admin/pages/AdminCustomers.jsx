import { useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  Eye,
  X,
  Mail,
  Phone,
  ShoppingBag,
  CalendarDays,
  ShieldCheck,
  Ban,
  Unlock,
  CreditCard,
} from "lucide-react";
import "./AdminCustomers.css";

const initialCustomers = [
  {
    id: 1,
    name: "Dara Sok",
    email: "dara@example.com",
    phone: "+855 12 345 678",
    type: "Registered",
    status: "Active",
    orders: 3,
    spent: 129.97,
    joined: "2026-11-15",
    products: ["Basic Car Maintenance", "Engine & Performance"],
  },
  {
    id: 2,
    name: "Sophea Chan",
    email: "sophea@example.com",
    phone: "+855 96 123 4567",
    type: "Registered",
    status: "Active",
    orders: 2,
    spent: 89.98,
    joined: "2026-11-20",
    products: ["Engine & Performance"],
  },
  {
    id: 3,
    name: "Vicheka Lim",
    email: "vicheka@example.com",
    phone: "+855 88 123 4567",
    type: "Guest",
    status: "Active",
    orders: 1,
    spent: 19.99,
    joined: "2026-12-01",
    products: ["Safe Driving Course"],
  },
  {
    id: 4,
    name: "Rithy Heng",
    email: "rithy@example.com",
    phone: "+855 10 222 333",
    type: "Registered",
    status: "Blocked",
    orders: 1,
    spent: 39.99,
    joined: "2026-12-05",
    products: ["Brake & ABS Systems"],
  },
  {
    id: 5,
    name: "Malis Chea",
    email: "malis@example.com",
    phone: "+855 15 555 222",
    type: "Guest",
    status: "Active",
    orders: 2,
    spent: 59.98,
    joined: "2026-12-08",
    products: ["Basic Car Maintenance", "Safe Driving Course"],
  },
];

function AdminCustomers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const activeCount = customers.filter(
    (customer) => customer.status === "Active",
  ).length;

  const blockedCount = customers.filter(
    (customer) => customer.status === "Blocked",
  ).length;

  const guestCount = customers.filter(
    (customer) => customer.type === "Guest",
  ).length;

  const filteredCustomers = customers.filter((customer) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(keyword) ||
      customer.email.toLowerCase().includes(keyword) ||
      customer.phone.toLowerCase().includes(keyword);

    const matchesType = typeFilter === "All" || customer.type === typeFilter;

    const matchesStatus =
      statusFilter === "All" || customer.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const toggleCustomerStatus = (customer) => {
    const newStatus = customer.status === "Active" ? "Blocked" : "Active";

    const action = newStatus === "Blocked" ? "block" : "unblock";

    if (
      !window.confirm(`Are you sure you want to ${action} ${customer.name}?`)
    ) {
      return;
    }

    setCustomers((current) =>
      current.map((item) =>
        item.id === customer.id ? { ...item, status: newStatus } : item,
      ),
    );

    setSelectedCustomer((current) =>
      current?.id === customer.id ? { ...current, status: newStatus } : current,
    );
  };

  return (
    <div className="admin-customers">
      {/* PAGE HEADER */}
      <div className="customers-page-header">
        <div>
          <span className="customers-eyebrow">CUSTOMER MANAGEMENT</span>
          <h1>Customers</h1>
          <p>Manage customer accounts and purchase information.</p>
        </div>
      </div>

      {/* STATISTICS */}
      <section className="customers-stats">
        <div className="customers-stat-card">
          <div className="customers-stat-icon">
            <Users size={22} />
          </div>
          <div>
            <span>Total Customers</span>
            <h2>{customers.length}</h2>
          </div>
        </div>

        <div className="customers-stat-card">
          <div className="customers-stat-icon">
            <UserCheck size={22} />
          </div>
          <div>
            <span>Active Customers</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="customers-stat-card">
          <div className="customers-stat-icon">
            <UserX size={22} />
          </div>
          <div>
            <span>Guest Customers</span>
            <h2>{guestCount}</h2>
          </div>
        </div>

        <div className="customers-stat-card">
          <div className="customers-stat-icon">
            <Ban size={22} />
          </div>
          <div>
            <span>Blocked Accounts</span>
            <h2>{blockedCount}</h2>
          </div>
        </div>
      </section>

      {/* CUSTOMERS PANEL */}
      <section className="customers-panel">
        <div className="customers-panel-header">
          <div>
            <h2>All Customers</h2>
            <p>View and manage customer accounts.</p>
          </div>

          <span className="customers-total">
            {filteredCustomers.length} Customers
          </span>
        </div>

        {/* TOOLBAR */}
        <div className="customers-toolbar">
          <div className="customers-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="customers-filters">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Registered">Registered</option>
              <option value="Guest">Guest</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>ACCOUNT TYPE</th>
                <th>ORDERS</th>
                <th>TOTAL SPENT</th>
                <th>STATUS</th>
                <th>JOINED DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="customer-info-cell">
                      <div className="customer-avatar">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <strong>{customer.name}</strong>
                        <span>{customer.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`customer-type ${customer.type.toLowerCase()}`}
                    >
                      {customer.type}
                    </span>
                  </td>

                  <td>{customer.orders}</td>

                  <td>
                    <strong className="customer-spent">
                      {formatMoney(customer.spent)}
                    </strong>
                  </td>

                  <td>
                    <span
                      className={`customer-status ${customer.status.toLowerCase()}`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>{customer.joined}</td>

                  <td>
                    <div className="customer-actions">
                      <button
                        title="View Profile"
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title={
                          customer.status === "Active"
                            ? "Block Customer"
                            : "Unblock Customer"
                        }
                        className={
                          customer.status === "Active"
                            ? "customer-block-btn"
                            : "customer-unblock-btn"
                        }
                        onClick={() => toggleCustomerStatus(customer)}
                      >
                        {customer.status === "Active" ? (
                          <Ban size={17} />
                        ) : (
                          <Unlock size={17} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="customers-empty">
                      <Users size={35} />
                      <h3>No customers found</h3>
                      <p>Try another search or filter.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CUSTOMER PROFILE MODAL */}
      {selectedCustomer && (
        <div
          className="customers-modal-overlay"
          onClick={() => setSelectedCustomer(null)}
        >
          <div className="customers-modal" onClick={(e) => e.stopPropagation()}>
            <div className="customers-modal-header">
              <div>
                <span>CUSTOMER PROFILE</span>
                <h2>Customer Details</h2>
              </div>

              <button onClick={() => setSelectedCustomer(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="customers-modal-body">
              {/* PROFILE */}
              <div className="customer-profile-top">
                <div className="customer-profile-avatar">
                  {selectedCustomer.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3>{selectedCustomer.name}</h3>
                  <span
                    className={`customer-status ${selectedCustomer.status.toLowerCase()}`}
                  >
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>

              {/* CONTACT */}
              <div className="customer-detail-section">
                <h3>Contact Information</h3>

                <div className="customer-detail-list">
                  <div>
                    <Mail size={17} />
                    <div>
                      <span>Email Address</span>
                      <strong>{selectedCustomer.email}</strong>
                    </div>
                  </div>

                  <div>
                    <Phone size={17} />
                    <div>
                      <span>Phone Number</span>
                      <strong>{selectedCustomer.phone}</strong>
                    </div>
                  </div>

                  <div>
                    <CalendarDays size={17} />
                    <div>
                      <span>Joined Date</span>
                      <strong>{selectedCustomer.joined}</strong>
                    </div>
                  </div>

                  <div>
                    <ShieldCheck size={17} />
                    <div>
                      <span>Account Type</span>
                      <strong>{selectedCustomer.type}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* PURCHASE SUMMARY */}
              <div className="customer-detail-section">
                <h3>Purchase Summary</h3>

                <div className="customer-purchase-summary">
                  <div>
                    <ShoppingBag size={19} />
                    <span>Total Orders</span>
                    <strong>{selectedCustomer.orders}</strong>
                  </div>

                  <div>
                    <CreditCard size={19} />
                    <span>Total Spent</span>
                    <strong>{formatMoney(selectedCustomer.spent)}</strong>
                  </div>
                </div>
              </div>

              {/* PRODUCTS */}
              <div className="customer-detail-section">
                <h3>Purchased Products</h3>

                <div className="customer-products-list">
                  {selectedCustomer.products.map((product, index) => (
                    <div key={`${product}-${index}`}>
                      <ShoppingBag size={16} />
                      <span>{product}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="customers-modal-actions">
              <button
                className="customers-close-btn"
                onClick={() => setSelectedCustomer(null)}
              >
                Close
              </button>

              <button
                className={
                  selectedCustomer.status === "Active"
                    ? "customers-block-btn"
                    : "customers-unblock-btn"
                }
                onClick={() => toggleCustomerStatus(selectedCustomer)}
              >
                {selectedCustomer.status === "Active" ? (
                  <>
                    <Ban size={16} />
                    Block Customer
                  </>
                ) : (
                  <>
                    <Unlock size={16} />
                    Unblock Customer
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCustomers;
