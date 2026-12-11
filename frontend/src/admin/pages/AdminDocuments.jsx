import { useState } from "react";
import {
  Plus,
  Search,
  FileText,
  File,
  FileUp,
  Eye,
  Edit,
  Trash2,
  X,
  Download,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";

import "./AdminDocuments.css";

const initialDocuments = [
  {
    id: 1,
    title: "Basic Car Maintenance Guide",
    product: "Basic Car Maintenance",
    type: "PDF",
    size: "2.5 MB",
    access: "Public Sample",
    status: "Published",
    source: "Car-Maintenance.pdf",
  },
  {
    id: 2,
    title: "Engine Maintenance Handbook",
    product: "Engine & Performance",
    type: "DOCX",
    size: "1.8 MB",
    access: "Protected",
    status: "Published",
    source: "Engine-Handbook.docx",
  },
  {
    id: 3,
    title: "Safe Driving Instructions",
    product: "Safe Driving Course",
    type: "PDF",
    size: "3.2 MB",
    access: "Protected",
    status: "Draft",
    source: "Safe-Driving.pdf",
  },
];

function AdminDocuments() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    product: "Basic Car Maintenance",
    type: "PDF",
    access: "Protected",
    status: "Draft",
    source: "",
    file: null,
    sortOrder: 1,
  });

  const products = [
    "Basic Car Maintenance",
    "Engine & Performance",
    "Safe Driving Course",
    "Brake & ABS Systems",
  ];

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.product.toLowerCase().includes(search.toLowerCase());

    const matchesType = typeFilter === "All" || doc.type === typeFilter;

    const matchesStatus = statusFilter === "All" || doc.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const publishedCount = documents.filter(
    (doc) => doc.status === "Published",
  ).length;

  const openAddModal = () => {
    setEditingDocument(null);

    setFormData({
      title: "",
      product: products[0],
      type: "PDF",
      access: "Protected",
      status: "Draft",
      source: "",
      file: null,
      sortOrder: documents.length + 1,
    });

    setShowModal(true);
  };

  const openEditModal = (doc) => {
    setEditingDocument(doc);

    setFormData({
      title: doc.title,
      product: doc.product,
      type: doc.type,
      access: doc.access,
      status: doc.status,
      source: doc.source,
      file: null,
      sortOrder: doc.sortOrder || 1,
    });

    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop().toUpperCase();

    if (!["PDF", "DOC", "DOCX"].includes(extension)) {
      alert("Please upload PDF, DOC or DOCX files only.");
      e.target.value = "";
      return;
    }

    const size = (file.size / (1024 * 1024)).toFixed(2);

    setFormData((prev) => ({
      ...prev,
      file,
      type: extension,
      source: file.name,
      size: `${size} MB`,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.source) {
      alert("Please upload a document or provide a document URL.");
      return;
    }

    const newDocument = {
      id: editingDocument ? editingDocument.id : Date.now(),
      title: formData.title,
      product: formData.product,
      type: formData.type,
      size: formData.size || "External URL",
      access: formData.access,
      status: formData.status,
      source: formData.source,
      sortOrder: Number(formData.sortOrder),
      file: formData.file,
    };

    if (editingDocument) {
      setDocuments((current) =>
        current.map((doc) =>
          doc.id === editingDocument.id ? newDocument : doc,
        ),
      );
    } else {
      setDocuments((current) => [...current, newDocument]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this document?")) return;

    setDocuments((current) => current.filter((doc) => doc.id !== id));
  };

  const handlePreview = (doc) => {
    if (doc.file instanceof File) {
      const url = URL.createObjectURL(doc.file);
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    if (/^https?:\/\//i.test(doc.source)) {
      window.open(doc.source, "_blank", "noopener,noreferrer");
      return;
    }

    alert(
      "This is demo document data. Connect file storage in the backend phase.",
    );
  };

  const getFileIcon = (type) => {
    return type === "PDF" ? FileText : File;
  };

  return (
    <div className="admin-documents">
      {/* PAGE HEADER */}
      <div className="documents-page-header">
        <div>
          <span className="documents-eyebrow">CONTENT MANAGEMENT</span>
          <h1>Documents</h1>
          <p>Upload and manage learning materials for your products.</p>
        </div>

        <button className="documents-add-btn" onClick={openAddModal}>
          <Plus size={19} />
          Add Document
        </button>
      </div>

      {/* STATISTICS */}
      <section className="documents-stats">
        <div className="documents-stat-card">
          <div className="documents-stat-icon">
            <FileText size={22} />
          </div>
          <div>
            <span>Total Documents</span>
            <h2>{documents.length}</h2>
          </div>
        </div>

        <div className="documents-stat-card">
          <div className="documents-stat-icon">
            <Eye size={22} />
          </div>
          <div>
            <span>Published</span>
            <h2>{publishedCount}</h2>
          </div>
        </div>

        <div className="documents-stat-card">
          <div className="documents-stat-icon">
            <FileUp size={22} />
          </div>
          <div>
            <span>PDF / DOC / DOCX</span>
            <h2>
              {
                documents.filter((doc) =>
                  ["PDF", "DOC", "DOCX"].includes(doc.type),
                ).length
              }
            </h2>
          </div>
        </div>
      </section>

      {/* DOCUMENTS PANEL */}
      <section className="documents-panel">
        <div className="documents-panel-header">
          <div>
            <h2>All Documents</h2>
            <p>Manage your digital learning materials.</p>
          </div>

          <span className="documents-total">
            {filteredDocuments.length} Documents
          </span>
        </div>

        {/* TOOLBAR */}
        <div className="documents-toolbar">
          <div className="documents-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="documents-filters">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="PDF">PDF</option>
              <option value="DOC">DOC</option>
              <option value="DOCX">DOCX</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="documents-table-wrapper">
          <table className="documents-table">
            <thead>
              <tr>
                <th>DOCUMENT</th>
                <th>PRODUCT</th>
                <th>TYPE</th>
                <th>SIZE</th>
                <th>ACCESS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((doc) => {
                const Icon = getFileIcon(doc.type);

                return (
                  <tr key={doc.id}>
                    <td>
                      <div className="document-name-cell">
                        <div
                          className={`document-file-icon ${doc.type.toLowerCase()}`}
                        >
                          <Icon size={21} />
                        </div>

                        <div>
                          <strong>{doc.title}</strong>
                          <span>{doc.source}</span>
                        </div>
                      </div>
                    </td>

                    <td>{doc.product}</td>

                    <td>
                      <span
                        className={`document-type ${doc.type.toLowerCase()}`}
                      >
                        {doc.type}
                      </span>
                    </td>

                    <td>{doc.size}</td>

                    <td>
                      <span
                        className={`document-access ${doc.access === "Public Sample" ? "public" : "protected"}`}
                      >
                        {doc.access}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`document-status ${doc.status.toLowerCase()}`}
                      >
                        {doc.status}
                      </span>
                    </td>

                    <td>
                      <div className="document-actions">
                        <button
                          title="Preview"
                          onClick={() => handlePreview(doc)}
                        >
                          <Eye size={17} />
                        </button>

                        <button title="Edit" onClick={() => openEditModal(doc)}>
                          <Edit size={17} />
                        </button>

                        <button
                          title="Delete"
                          className="document-delete-btn"
                          onClick={() => handleDelete(doc.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="documents-empty">
                      <FileText size={35} />
                      <h3>No documents found</h3>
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
          className="documents-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div className="documents-modal" onClick={(e) => e.stopPropagation()}>
            <div className="documents-modal-header">
              <div>
                <h2>
                  {editingDocument ? "Edit Document" : "Add New Document"}
                </h2>
                <p>Manage your document information and access.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Document Title *
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter document title"
                  required
                />
              </label>

              <label>
                Assign Product *
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                >
                  {products.map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}
                </select>
              </label>

              <div className="documents-form-row">
                <label>
                  File Type
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="PDF">PDF</option>
                    <option value="DOC">DOC</option>
                    <option value="DOCX">DOCX</option>
                  </select>
                </label>

                <label>
                  Sort Order
                  <input
                    type="number"
                    name="sortOrder"
                    min="1"
                    value={formData.sortOrder}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="documents-upload-area">
                <FileUp size={28} />
                <strong>Upload Document</strong>
                <p>PDF, DOC or DOCX files</p>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />

                {formData.file && (
                  <span className="documents-selected-file">
                    {formData.file.name}
                  </span>
                )}
              </div>

              <div className="documents-divider">
                <span>OR ADD DOCUMENT URL</span>
              </div>

              <label>
                Document URL
                <div className="documents-url-input">
                  <LinkIcon size={17} />
                  <input
                    type="url"
                    value={
                      formData.source.startsWith("http") ? formData.source : ""
                    }
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        source: e.target.value,
                        file: null,
                        size: "External URL",
                      }))
                    }
                    placeholder="https://example.com/document.pdf"
                  />
                </div>
              </label>

              <label>
                Access Type
                <select
                  name="access"
                  value={formData.access}
                  onChange={handleChange}
                >
                  <option>Protected</option>
                  <option>Public Sample</option>
                </select>
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Draft</option>
                  <option>Published</option>
                </select>
              </label>

              <div className="documents-modal-actions">
                <button
                  type="button"
                  className="documents-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="documents-save-btn">
                  {editingDocument ? "Save Changes" : "Add Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDocuments;
