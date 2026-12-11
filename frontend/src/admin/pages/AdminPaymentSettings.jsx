import { useRef, useState } from "react";

import {
  Settings,
  CreditCard,
  Upload,
  Image as ImageIcon,
  Save,
  Eye,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  X,
  ShieldCheck,
  DollarSign,
} from "lucide-react";

import "./AdminPaymentSettings.css";

const initialBanks = [
  {
    id: "aba",
    name: "ABA Bank",
    accountName: "Car Care Garden",
    accountNumber: "000 000 000",
    qrImage: "",
    qrFileName: "",
    enabled: true,
    description: "Accept payments through ABA Bank QR.",
  },
  {
    id: "acleda",
    name: "ACLEDA Bank",
    accountName: "Car Care Garden",
    accountNumber: "000 000 000",
    qrImage: "",
    qrFileName: "",
    enabled: true,
    description: "Accept payments through ACLEDA Bank QR.",
  },
];

function AdminPaymentSettings() {
  // =====================================
  // STATE
  // =====================================

  const [banks, setBanks] = useState(initialBanks);
  const [currency, setCurrency] = useState("USD");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [previewBank, setPreviewBank] = useState(null);

  // =====================================
  // FILE REFS
  // =====================================

  const abaFileRef = useRef(null);
  const acledaFileRef = useRef(null);

  const fileRefs = {
    aba: abaFileRef,
    acleda: acledaFileRef,
  };

  // =====================================
  // UPDATE BANK
  // =====================================

  const updateBank = (id, field, value) => {
    setBanks((current) =>
      current.map((bank) =>
        bank.id === id ? { ...bank, [field]: value } : bank,
      ),
    );

    setSaved(false);
  };

  // =====================================
  // QR CODE UPLOAD
  // =====================================

  const handleQRUpload = (id, file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("QR image must be smaller than 5MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setBanks((current) =>
      current.map((bank) => {
        if (bank.id !== id) return bank;

        // Release previous temporary image URL.
        if (bank.qrImage?.startsWith("blob:")) {
          URL.revokeObjectURL(bank.qrImage);
        }

        return {
          ...bank,
          qrImage: imageUrl,
          qrFileName: file.name,
        };
      }),
    );

    setSaved(false);
  };

  // =====================================
  // REMOVE QR CODE
  // =====================================

  const handleRemoveQR = (id) => {
    setBanks((current) =>
      current.map((bank) => {
        if (bank.id !== id) return bank;

        if (bank.qrImage?.startsWith("blob:")) {
          URL.revokeObjectURL(bank.qrImage);
        }

        return {
          ...bank,
          qrImage: "",
          qrFileName: "",
        };
      }),
    );

    setSaved(false);
  };

  // =====================================
  // SAVE SETTINGS
  // =====================================

  const handleSave = () => {
    if (saving) return;

    const invalidBank = banks.find(
      (bank) =>
        bank.enabled &&
        (!bank.accountName.trim() || !bank.accountNumber.trim()),
    );

    if (invalidBank) {
      alert(`Please complete the account information for ${invalidBank.name}.`);
      return;
    }

    setSaving(true);
    setSaved(false);

    // Demo only: backend persistence will be added later.
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 800);
  };

  // =====================================
  // STATISTICS
  // =====================================

  const enabledCount = banks.filter((bank) => bank.enabled).length;

  // =====================================
  // RENDER
  // =====================================

  return (
    <div className="admin-payment-settings">
      {/* PAGE HEADER */}

      <div className="payment-settings-header">
        <div>
          <span className="payment-settings-eyebrow">CONFIGURATION</span>

          <h1>Payment Settings</h1>

          <p>Manage payment methods and bank account information.</p>
        </div>

        <div className="payment-settings-header-icon">
          <Settings size={23} />
        </div>
      </div>

      {/* STATUS CARDS */}

      <section className="payment-settings-stats">
        <div className="payment-settings-stat-card">
          <div className="payment-settings-stat-icon">
            <CreditCard size={21} />
          </div>

          <div>
            <span>Payment Methods</span>
            <h2>{banks.length}</h2>
          </div>
        </div>

        <div className="payment-settings-stat-card">
          <div className="payment-settings-stat-icon">
            <CheckCircle size={21} />
          </div>

          <div>
            <span>Active Methods</span>
            <h2>{enabledCount}</h2>
          </div>
        </div>

        <div className="payment-settings-stat-card">
          <div className="payment-settings-stat-icon">
            <DollarSign size={21} />
          </div>

          <div>
            <span>Payment Currency</span>
            <h2>{currency}</h2>
          </div>
        </div>
      </section>

      {/* PAYMENT CONFIGURATION */}

      <section className="payment-settings-panel">
        <div className="payment-settings-panel-header">
          <div>
            <h2>Payment Configuration</h2>
            <p>Configure your bank accounts and QR payment details.</p>
          </div>

          <span className="payment-settings-badge">
            <ShieldCheck size={14} />
            Secure Configuration
          </span>
        </div>

        <div className="payment-settings-bank-list">
          {banks.map((bank) => (
            <div className="payment-bank-card" key={bank.id}>
              {/* BANK HEADER */}

              <div className="payment-bank-header">
                <div className="payment-bank-title">
                  <div className={`payment-bank-logo ${bank.id}`}>
                    {bank.id === "aba" ? "ABA" : "ACLEDA"}
                  </div>

                  <div>
                    <h3>{bank.name}</h3>
                    <p>{bank.description}</p>
                  </div>
                </div>

                <label className="payment-toggle">
                  <input
                    type="checkbox"
                    checked={bank.enabled}
                    onChange={(e) =>
                      updateBank(bank.id, "enabled", e.target.checked)
                    }
                  />

                  <span className="payment-toggle-slider"></span>
                </label>
              </div>

              {/* BANK CONTENT */}

              <div className="payment-bank-content">
                {/* ACCOUNT INFORMATION */}

                <div className="payment-bank-form">
                  <div className="payment-form-group">
                    <label>Account Name</label>

                    <input
                      type="text"
                      value={bank.accountName}
                      onChange={(e) =>
                        updateBank(bank.id, "accountName", e.target.value)
                      }
                      placeholder="Enter account name"
                    />
                  </div>

                  <div className="payment-form-group">
                    <label>Account Number</label>

                    <input
                      type="text"
                      value={bank.accountNumber}
                      onChange={(e) =>
                        updateBank(bank.id, "accountNumber", e.target.value)
                      }
                      placeholder="Enter account number"
                    />
                  </div>

                  <div className="payment-bank-status">
                    <span
                      className={
                        bank.enabled
                          ? "payment-status-active"
                          : "payment-status-disabled"
                      }
                    >
                      <span></span>
                      {bank.enabled ? "Enabled" : "Disabled"}
                    </span>

                    <span className="payment-bank-currency">USD Only</span>
                  </div>
                </div>

                {/* QR UPLOAD */}

                <div className="payment-qr-section">
                  <div className="payment-qr-header">
                    <div>
                      <h4>Bank QR Code</h4>
                      <p>Upload your official bank QR image.</p>
                    </div>

                    <ImageIcon size={19} />
                  </div>

                  <div className="payment-qr-preview">
                    {bank.qrImage ? (
                      <img src={bank.qrImage} alt={`${bank.name} QR Code`} />
                    ) : (
                      <div className="payment-qr-placeholder">
                        <ImageIcon size={35} />
                        <span>No QR Code Uploaded</span>
                        <small>PNG, JPG or WEBP</small>
                      </div>
                    )}
                  </div>

                  {bank.qrFileName && (
                    <p className="payment-qr-filename">{bank.qrFileName}</p>
                  )}

                  <input
                    ref={fileRefs[bank.id]}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    hidden
                    onChange={(e) => {
                      handleQRUpload(bank.id, e.target.files?.[0]);

                      // Allow selecting the same file again.
                      e.target.value = "";
                    }}
                  />

                  <div className="payment-qr-actions">
                    <button
                      type="button"
                      className="payment-upload-btn"
                      onClick={() => fileRefs[bank.id].current?.click()}
                    >
                      <Upload size={15} />

                      {bank.qrImage ? "Change QR" : "Upload QR"}
                    </button>

                    {bank.qrImage && (
                      <>
                        <button
                          type="button"
                          className="payment-preview-btn"
                          onClick={() => setPreviewBank(bank)}
                        >
                          <Eye size={15} />
                          Preview
                        </button>

                        <button
                          type="button"
                          className="payment-remove-qr-btn"
                          onClick={() => handleRemoveQR(bank.id)}
                        >
                          <X size={15} />
                          Remove
                        </button>
                      </>
                    )}
                  </div>

                  <small className="payment-qr-hint">
                    Maximum file size: 5MB
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GENERAL SETTINGS */}

      <section className="payment-general-panel">
        <div className="payment-settings-panel-header">
          <div>
            <h2>General Payment Settings</h2>
            <p>Configure your store payment preferences.</p>
          </div>

          <Settings size={20} />
        </div>

        <div className="payment-general-form">
          <div className="payment-form-group">
            <label>Store Currency</label>

            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value);
                setSaved(false);
              }}
            >
              <option value="USD">USD - US Dollar</option>
            </select>

            <small>Car Care Garden currently accepts USD only.</small>
          </div>

          <div className="payment-general-info">
            <ShieldCheck size={19} />

            <div>
              <strong>Manual Payment Verification</strong>

              <p>
                Customers submit payment proof. Admin must verify the actual
                bank transaction before confirming payment and granting product
                access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SAVE ACTIONS */}

      <div className="payment-settings-footer">
        <div className="payment-save-message">
          {saved ? (
            <>
              <CheckCircle size={17} />
              <span>Settings saved successfully (demo).</span>
            </>
          ) : (
            <>
              <AlertCircle size={17} />
              <span>Remember to save your changes.</span>
            </>
          )}
        </div>

        <button
          className="payment-save-btn"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? (
            <>
              <RefreshCw size={17} className="payment-spinning" />
              Saving...
            </>
          ) : (
            <>
              <Save size={17} />
              Save Settings
            </>
          )}
        </button>
      </div>

      {/* QR PREVIEW MODAL */}

      {previewBank && (
        <div
          className="payment-preview-overlay"
          onClick={() => setPreviewBank(null)}
        >
          <div
            className="payment-preview-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="payment-preview-modal-header">
              <div>
                <span>PAYMENT QR PREVIEW</span>
                <h3>{previewBank.name}</h3>
              </div>

              <button
                onClick={() => setPreviewBank(null)}
                aria-label="Close preview"
              >
                <X size={21} />
              </button>
            </div>

            <div className="payment-preview-image">
              <img
                src={previewBank.qrImage}
                alt={`${previewBank.name} QR Code`}
              />
            </div>

            <div className="payment-preview-account">
              <span>Account Name</span>
              <strong>{previewBank.accountName}</strong>

              <span>Account Number</span>
              <strong>{previewBank.accountNumber}</strong>
            </div>

            <button
              className="payment-preview-close-btn"
              onClick={() => setPreviewBank(null)}
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPaymentSettings;
