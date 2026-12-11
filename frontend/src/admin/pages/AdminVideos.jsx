import { useState } from "react";
import {
  Plus,
  Search,
  Video,
  Play,
  Edit,
  Trash2,
  X,
  Link as LinkIcon,
  Clock,
  Eye,
} from "lucide-react";

import "./AdminVideos.css";

const initialVideos = [
  {
    id: 1,
    title: "Introduction to Car Maintenance",
    product: "Basic Car Maintenance",
    duration: "12:35",
    access: "Public Preview",
    status: "Published",
    source: "https://example.com/video-1",
    type: "URL",
  },
  {
    id: 2,
    title: "Understanding Your Car Engine",
    product: "Engine & Performance",
    duration: "18:20",
    access: "Protected",
    status: "Published",
    source: "engine-video.mp4",
    type: "MP4",
  },
  {
    id: 3,
    title: "Basic Safety Inspection",
    product: "Safe Driving Course",
    duration: "09:45",
    access: "Protected",
    status: "Draft",
    source: "safety-video.mp4",
    type: "MP4",
  },
];

function AdminVideos() {
  const [videos, setVideos] = useState(initialVideos);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [accessFilter, setAccessFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    product: "Basic Car Maintenance",
    duration: "",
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

  const filteredVideos = videos.filter((video) => {
    const matchesSearch =
      video.title.toLowerCase().includes(search.toLowerCase()) ||
      video.product.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || video.status === statusFilter;

    const matchesAccess =
      accessFilter === "All" || video.access === accessFilter;

    return matchesSearch && matchesStatus && matchesAccess;
  });

  const publishedCount = videos.filter(
    (video) => video.status === "Published",
  ).length;

  const openAddModal = () => {
    setEditingVideo(null);

    setFormData({
      title: "",
      product: products[0],
      duration: "",
      access: "Protected",
      status: "Draft",
      source: "",
      file: null,
      sortOrder: videos.length + 1,
    });

    setShowModal(true);
  };

  const openEditModal = (video) => {
    setEditingVideo(video);

    setFormData({
      title: video.title,
      product: video.product,
      duration: video.duration,
      access: video.access,
      status: video.status,
      source: video.source,
      file: null,
      sortOrder: video.sortOrder || 1,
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

    if (file.type !== "video/mp4") {
      alert("Please upload an MP4 video file.");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      file,
      source: file.name,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.source) {
      alert("Please upload an MP4 file or provide a video URL.");
      return;
    }

    const newVideo = {
      id: editingVideo ? editingVideo.id : Date.now(),
      title: formData.title,
      product: formData.product,
      duration: formData.duration || "Not specified",
      access: formData.access,
      status: formData.status,
      source: formData.source,
      type: formData.file ? "MP4" : "URL",
      sortOrder: Number(formData.sortOrder),
      file: formData.file,
    };

    if (editingVideo) {
      setVideos((current) =>
        current.map((video) =>
          video.id === editingVideo.id ? newVideo : video,
        ),
      );
    } else {
      setVideos((current) => [...current, newVideo]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this video?")) return;

    setVideos((current) => current.filter((video) => video.id !== id));
  };

  const handlePreview = (video) => {
    if (video.file instanceof File) {
      const url = URL.createObjectURL(video.file);
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    if (/^https?:\/\//i.test(video.source)) {
      window.open(video.source, "_blank", "noopener,noreferrer");
      return;
    }

    alert(
      "This is demo video data. Connect video storage in the backend phase.",
    );
  };

  return (
    <div className="admin-videos">
      {/* HEADER */}
      <div className="videos-page-header">
        <div>
          <span className="videos-eyebrow">CONTENT MANAGEMENT</span>
          <h1>Videos</h1>
          <p>Manage video lessons and learning content.</p>
        </div>

        <button className="videos-add-btn" onClick={openAddModal}>
          <Plus size={19} />
          Add Video
        </button>
      </div>

      {/* STATS */}
      <section className="videos-stats">
        <div className="videos-stat-card">
          <div className="videos-stat-icon">
            <Video size={22} />
          </div>
          <div>
            <span>Total Videos</span>
            <h2>{videos.length}</h2>
          </div>
        </div>

        <div className="videos-stat-card">
          <div className="videos-stat-icon">
            <Eye size={22} />
          </div>
          <div>
            <span>Published</span>
            <h2>{publishedCount}</h2>
          </div>
        </div>

        <div className="videos-stat-card">
          <div className="videos-stat-icon">
            <Play size={22} />
          </div>
          <div>
            <span>Protected Videos</span>
            <h2>
              {videos.filter((video) => video.access === "Protected").length}
            </h2>
          </div>
        </div>
      </section>

      {/* MAIN PANEL */}
      <section className="videos-panel">
        <div className="videos-panel-header">
          <div>
            <h2>All Videos</h2>
            <p>Manage your video lessons.</p>
          </div>

          <span className="videos-total">{filteredVideos.length} Videos</span>
        </div>

        {/* TOOLBAR */}
        <div className="videos-toolbar">
          <div className="videos-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search videos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="videos-filters">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>

            <select
              value={accessFilter}
              onChange={(e) => setAccessFilter(e.target.value)}
            >
              <option value="All">All Access</option>
              <option value="Protected">Protected</option>
              <option value="Public Preview">Public Preview</option>
            </select>
          </div>
        </div>

        {/* VIDEO LIST */}
        <div className="videos-table-wrapper">
          <table className="videos-table">
            <thead>
              <tr>
                <th>VIDEO</th>
                <th>PRODUCT</th>
                <th>DURATION</th>
                <th>ACCESS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredVideos.map((video) => (
                <tr key={video.id}>
                  <td>
                    <div className="video-name-cell">
                      <div className="video-thumbnail">
                        <Play size={19} fill="currentColor" />
                      </div>

                      <div>
                        <strong>{video.title}</strong>
                        <span>
                          {video.type} · {video.source}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>{video.product}</td>

                  <td>
                    <span className="video-duration">
                      <Clock size={14} />
                      {video.duration}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`video-access ${
                        video.access === "Public Preview"
                          ? "public"
                          : "protected"
                      }`}
                    >
                      {video.access}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`video-status ${video.status.toLowerCase()}`}
                    >
                      {video.status}
                    </span>
                  </td>

                  <td>
                    <div className="video-actions">
                      <button
                        title="Preview"
                        onClick={() => handlePreview(video)}
                      >
                        <Eye size={17} />
                      </button>

                      <button title="Edit" onClick={() => openEditModal(video)}>
                        <Edit size={17} />
                      </button>

                      <button
                        title="Delete"
                        className="video-delete-btn"
                        onClick={() => handleDelete(video.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredVideos.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="videos-empty">
                      <Video size={35} />
                      <h3>No videos found</h3>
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
          className="videos-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div className="videos-modal" onClick={(e) => e.stopPropagation()}>
            <div className="videos-modal-header">
              <div>
                <h2>{editingVideo ? "Edit Video" : "Add New Video"}</h2>
                <p>Configure your video lesson.</p>
              </div>

              <button type="button" onClick={() => setShowModal(false)}>
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Video Title *
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter video title"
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

              <div className="videos-form-row">
                <label>
                  Duration
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g. 12:35"
                  />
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

              <div className="videos-upload-area">
                <Video size={29} />
                <strong>Upload MP4 Video</strong>
                <p>Select your video file.</p>

                <input
                  type="file"
                  accept="video/mp4,.mp4"
                  onChange={handleFileChange}
                />

                {formData.file && <span>{formData.file.name}</span>}
              </div>

              <div className="videos-divider">
                <span>OR ADD VIDEO URL</span>
              </div>

              <label>
                Video URL
                <div className="videos-url-input">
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
                      }))
                    }
                    placeholder="https://example.com/video.mp4"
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
                  <option>Public Preview</option>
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

              <div className="videos-modal-actions">
                <button
                  type="button"
                  className="videos-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="videos-save-btn">
                  {editingVideo ? "Save Changes" : "Add Video"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminVideos;
