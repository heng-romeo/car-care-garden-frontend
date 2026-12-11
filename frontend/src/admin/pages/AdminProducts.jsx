import { useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  Package,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  BookOpen,
  Video,
  FileText,
  X,
} from "lucide-react";

import "./AdminProducts.css";

const initialProducts = [
  {
    id: 1,
    name: "Basic Car Maintenance",
    category: "Car Maintenance",
    price: 25,
    status: "Published",
    access: "Lifetime",
    lessons: 6,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500",
  },
  {
    id: 2,
    name: "Engine & Performance",
    category: "Engine",
    price: 35,
    status: "Published",
    access: "1 Year",
    lessons: 8,
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500",
  },
  {
    id: 3,
    name: "Safe Driving Course",
    category: "Safe Driving",
    price: 20,
    status: "Draft",
    access: "1 Month",
    lessons: 4,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500",
  },
  {
    id: 4,
    name: "Brake & ABS Systems",
    category: "Braking & ABS",
    price: 30,
    status: "Published",
    access: "Lifetime",
    lessons: 5,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500",
  },
];

function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Car Maintenance",
    price: "",
    status: "Draft",
    access: "Lifetime",
  });

  const categories = [
    "Car Maintenance",
    "Engine",
    "Steering & Suspension",
    "Braking & ABS",
    "Electrical Systems",
    "Safe Driving",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || product.category === category;

    const matchesStatus = status === "All" || product.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const publishedCount = products.filter(
    (product) => product.status === "Published",
  ).length;

  const draftCount = products.filter(
    (product) => product.status === "Draft",
  ).length;

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      category: "Car Maintenance",
      price: "",
      status: "Draft",
      access: "Lifetime",
    });
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      status: product.status,
      access: product.access,
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...formData,
                price: Number(formData.price),
              }
            : product,
        ),
      );
    } else {
      const newProduct = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
        lessons: 0,
        image:
          "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500",
      };

      setProducts((current) => [newProduct, ...current]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (confirmed) {
      setProducts((current) => current.filter((product) => product.id !== id));
    }
  };

  const handlePreview = (product) => {
    alert(`Product: ${product.name}\nPreview is coming soon.`);
  };

  return (
    <div className="admin-products">
      {/* PAGE HEADER */}
      <div className="products-page-header">
        <div>
          <span className="products-eyebrow">STORE MANAGEMENT</span>
          <h1>Products</h1>
          <p>Manage your car care lessons and digital learning products.</p>
        </div>

        <button className="products-add-btn" onClick={openAddModal}>
          <Plus size={19} />
          Add New Product
        </button>
      </div>

      {/* STATISTICS */}
      <div className="products-stats">
        <div className="products-stat-card">
          <div className="products-stat-icon">
            <Package size={21} />
          </div>
          <div>
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="products-stat-card">
          <div className="products-stat-icon">
            <Eye size={21} />
          </div>
          <div>
            <span>Published</span>
            <h2>{publishedCount}</h2>
          </div>
        </div>

        <div className="products-stat-card">
          <div className="products-stat-icon">
            <FileText size={21} />
          </div>
          <div>
            <span>Drafts</span>
            <h2>{draftCount}</h2>
          </div>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      <section className="products-panel">
        <div className="products-panel-heading">
          <div>
            <h2>All Products</h2>
            <p>View and manage your digital products.</p>
          </div>

          <span className="products-total">
            {filteredProducts.length} Products
          </span>
        </div>

        {/* FILTERS */}
        <div className="products-toolbar">
          <div className="products-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="products-filters">
            <div className="products-filter">
              <SlidersHorizontal size={16} />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <select
              className="products-status-filter"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="products-table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>CONTENT</th>
                <th>ACCESS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-name-cell">
                      <img src={product.image} alt={product.name} />
                      <strong>{product.name}</strong>
                    </div>
                  </td>

                  <td>{product.category}</td>

                  <td className="product-price">
                    ${Number(product.price).toFixed(2)}
                  </td>

                  <td>
                    <span className="product-content-count">
                      <BookOpen size={14} />
                      {product.lessons} Lessons
                    </span>
                  </td>

                  <td>{product.access}</td>

                  <td>
                    <span
                      className={`product-status ${product.status.toLowerCase()}`}
                    >
                      {product.status}
                    </span>
                  </td>

                  <td>
                    <div className="product-actions">
                      <button
                        title="Preview"
                        onClick={() => handlePreview(product)}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => openEditModal(product)}
                      >
                        <Edit size={17} />
                      </button>

                      <button
                        title="Delete"
                        className="product-delete-btn"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="products-empty">
                      <Package size={35} />
                      <h3>No products found</h3>
                      <p>Try another search or filter.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="products-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div className="products-modal" onClick={(e) => e.stopPropagation()}>
            <div className="products-modal-header">
              <div>
                <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                <p>Enter your product information below.</p>
              </div>

              <button
                className="products-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Product Name *
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </label>

              <label>
                Category *
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Price (USD) *
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="25.00"
                  required
                />
              </label>

              <label>
                Access Duration *
                <select
                  name="access"
                  value={formData.access}
                  onChange={handleChange}
                >
                  <option>1 Minute</option>
                  <option>5 Minutes</option>
                  <option>10 Minutes</option>
                  <option>1 Hour</option>
                  <option>1 Day</option>
                  <option>1 Month</option>
                  <option>1 Year</option>
                  <option>Lifetime</option>
                </select>
              </label>

              <label>
                Product Status
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Draft</option>
                  <option>Published</option>
                </select>
              </label>

              <div className="products-modal-actions">
                <button
                  type="button"
                  className="products-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="products-save-btn">
                  {editingProduct ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
