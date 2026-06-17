import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

// ── Mock initial data (Django API မှ fetch လုပ်ရမည်) ─────────────────────────
const INITIAL_DATA = {
  greeting: "Hi I'm Ali",
  subtitle: "A Developer Dedicated to Crafting",
  flip_words: "Secure,Modern,Scalable",
  footer_text: "Web Solutions",
};

// ── Field config ──────────────────────────────────────────────────────────────
const FIELDS = [
  { key: "greeting", label: "Greeting", placeholder: "Hi I'm Ali" },
  {
    key: "subtitle",
    label: "Subtitle",
    placeholder: "A Developer Dedicated to Crafting",
  },
  {
    key: "flip_words",
    label: "Flip Words",
    placeholder: "Secure,Modern,Scalable",
    hint: "Comma separated",
  },
  { key: "footer_text", label: "Footer Text", placeholder: "Web Solutions" },
];

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ msg, type }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        background: type === "success" ? "#22c55e" : "#ef4444",
        color: "#fff",
        padding: "10px 24px",
        borderRadius: 999,
        fontFamily: "'DM Mono', monospace",
        fontSize: 13,
        fontWeight: 600,
        boxShadow: "0 4px 24px rgba(0,0,0,.18)",
        zIndex: 9999,
        whiteSpace: "nowrap",
      }}
    >
      {msg}
    </motion.div>
  );
}

// ── Confirm Modal ─────────────────────────────────────────────────────────────
function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9000,
      }}
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#0f1117",
          border: "1px solid #2a2d3a",
          borderRadius: 16,
          padding: "32px 36px",
          maxWidth: 360,
          width: "90%",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 12 }}>🗑️</div>
        <p
          style={{
            color: "#f1f5f9",
            fontFamily: "'DM Mono', monospace",
            fontSize: 15,
            marginBottom: 6,
          }}
        >
          Delete Hero Text?
        </p>
        <p
          style={{
            color: "#64748b",
            fontSize: 13,
            fontFamily: "sans-serif",
            marginBottom: 24,
          }}
        >
          Field blank .
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <button onClick={onCancel} style={btnStyle("#1e2130", "#94a3b8")}>
            Cancel
          </button>
          <button onClick={onConfirm} style={btnStyle("#ef4444", "#fff")}>
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function btnStyle(bg, color) {
  return {
    background: bg,
    color,
    border: "none",
    borderRadius: 8,
    padding: "9px 22px",
    fontFamily: "'DM Mono', monospace",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  };
}

// ── Preview ───────────────────────────────────────────────────────────────────
function Preview({ data }) {
  const words = data.flip_words
    .split(",")
    .map((w) => w.trim())
    .filter(Boolean);
  return (
    <div
      style={{
        background: "#060810",
        border: "1px solid #1e2130",
        borderRadius: 14,
        padding: "24px 28px",
      }}
    >
      <p
        style={{
          fontSize: 11,
          color: "#475569",
          fontFamily: "'DM Mono', monospace",
          textTransform: "uppercase",
          letterSpacing: ".1em",
          marginBottom: 14,
        }}
      >
        Live Preview
      </p>

      <p
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "#f8fafc",
          fontFamily: "'DM Mono', monospace",
          margin: "0 0 4px",
        }}
      >
        {data.greeting || "—"}
      </p>
      <p
        style={{
          fontSize: 15,
          color: "#94a3b8",
          margin: "0 0 12px",
          fontFamily: "sans-serif",
        }}
      >
        {data.subtitle || "—"}
      </p>

      <div
        style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}
      >
        {words.length ? (
          words.map((w) => (
            <span
              key={w}
              style={{
                background: "#1e3a5f",
                color: "#60a5fa",
                padding: "3px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontFamily: "'DM Mono', monospace",
                fontWeight: 600,
              }}
            >
              {w}
            </span>
          ))
        ) : (
          <span style={{ color: "#334155", fontSize: 12 }}>No flip words</span>
        )}
      </div>

      <p
        style={{
          fontSize: 15,
          color: "#94a3b8",
          margin: 0,
          fontFamily: "sans-serif",
        }}
      >
        {data.footer_text || "—"}
      </p>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function HeroTextAdmin() {
  const [form, setForm] = useState({ ...INITIAL_DATA });
  const [saved, setSaved] = useState({ ...INITIAL_DATA });
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState(null);
  const [showConfirm, setConfirm] = useState(false);
  const [saving, setSaving] = useState(false);

  const API_BASE = "http://localhost:8000";

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const handleChange = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setDirty(true);
  };

  useEffect(() => {
    const fetchHeroText = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/hero-text/`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setForm(data);
        setSaved(data);
      } catch {
        showToast("Failed to load hero text", "error");
      }
    };
    fetchHeroText();
  }, []);

  // ── Update ─────────────────────────────────────────────────────────────────
  const handleUpdate = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/hero-text/update/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSaved({ ...form });
      setDirty(false);
      showToast("✓ Hero text updated");
    } catch {
      showToast("Update failed", "error");
    } finally {
      setSaving(false);
    }
  };
  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    setConfirm(false);
    try {
      const res = await fetch(`${API_BASE}/api/hero-text/delete/`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      const blank = {
        greeting: "",
        subtitle: "",
        flip_words: "",
        footer_text: "",
      };
      setForm(blank);
      setSaved(blank);
      setDirty(false);
      showToast("Hero text deleted", "error");
    } catch {
      showToast("Delete failed", "error");
    }
  };

  const hasChanges = JSON.stringify(form) !== JSON.stringify(saved);

  return (
    <>
      {/* Google Font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;600&display=swap');`}</style>

      <div
        style={{
          minHeight: "100vh",
          background: "#080b12",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "48px 16px",
          fontFamily: "'DM Mono', monospace",
        }}
      >
        <div style={{ width: "100%", maxWidth: 760 }}>
          {/* Header */}
          <div
            style={{
              marginBottom: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 11,
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: ".12em",
                  margin: "0 0 4px",
                }}
              >
                Admin Panel
              </p>
              <h1
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  color: "#f1f5f9",
                  margin: 0,
                }}
              >
                Hero Text
              </h1>
            </div>
            {hasChanges && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: "#1c2a1c",
                  color: "#4ade80",
                  border: "1px solid #166534",
                  borderRadius: 999,
                  fontSize: 11,
                  padding: "4px 12px",
                }}
              >
                Unsaved changes
              </motion.span>
            )}
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
          >
            {/* Left — Form */}
            <div
              style={{
                background: "#0d1017",
                border: "1px solid #1e2130",
                borderRadius: 14,
                padding: "28px 24px",
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: ".1em",
                  marginBottom: 20,
                }}
              >
                Edit Fields
              </p>

              {FIELDS.map(({ key, label, placeholder, hint }) => (
                <div key={key} style={{ marginBottom: 18 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 11,
                      color: "#64748b",
                      textTransform: "uppercase",
                      letterSpacing: ".08em",
                      marginBottom: 6,
                    }}
                  >
                    {label}
                    {hint && (
                      <span
                        style={{
                          color: "#334155",
                          marginLeft: 6,
                          textTransform: "none",
                        }}
                      >
                        ({hint})
                      </span>
                    )}
                  </label>
                  <input
                    value={form[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                    placeholder={placeholder}
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      background: "#060810",
                      border: `1px solid ${form[key] !== saved[key] ? "#3b82f6" : "#1e2130"}`,
                      borderRadius: 8,
                      padding: "10px 12px",
                      color: "#e2e8f0",
                      fontSize: 13,
                      fontFamily: "'DM Mono', monospace",
                      outline: "none",
                      transition: "border-color .2s",
                    }}
                  />
                </div>
              ))}

              {/* Buttons */}
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleUpdate}
                  disabled={!hasChanges || saving}
                  style={{
                    flex: 1,
                    background: hasChanges && !saving ? "#2563eb" : "#1e2130",
                    color: hasChanges && !saving ? "#fff" : "#334155",
                    border: "none",
                    borderRadius: 8,
                    padding: "11px 0",
                    fontSize: 13,
                    fontWeight: 600,
                    fontFamily: "'DM Mono', monospace",
                    cursor: hasChanges && !saving ? "pointer" : "not-allowed",
                    transition: "background .2s, color .2s",
                  }}
                >
                  {saving ? "Saving…" : "Update"}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setConfirm(true)}
                  style={{
                    flex: 1,
                    background: "#1a0d0d",
                    color: "#f87171",
                    border: "1px solid #3f1515",
                    borderRadius: 8,
                    padding: "11px 0",
                    fontSize: 13,
                    fontWeight: 600,
                    fontFamily: "'DM Mono', monospace",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </motion.button>
              </div>
            </div>

            {/* Right — Preview */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Preview data={form} />

              {/* Field diff */}
              {hasChanges && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    background: "#0d1017",
                    border: "1px solid #1e3a5f",
                    borderRadius: 12,
                    padding: "16px 18px",
                  }}
                >
                  <p
                    style={{
                      fontSize: 11,
                      color: "#3b82f6",
                      textTransform: "uppercase",
                      letterSpacing: ".1em",
                      marginBottom: 10,
                    }}
                  >
                    Changed Fields
                  </p>
                  {FIELDS.filter((f) => form[f.key] !== saved[f.key]).map(
                    (f) => (
                      <div key={f.key} style={{ marginBottom: 8 }}>
                        <span style={{ fontSize: 11, color: "#475569" }}>
                          {f.label}
                        </span>
                        <div
                          style={{
                            fontSize: 12,
                            color: "#94a3b8",
                            marginTop: 2,
                          }}
                        >
                          <span
                            style={{
                              color: "#ef4444",
                              textDecoration: "line-through",
                            }}
                          >
                            {saved[f.key] || "—"}
                          </span>
                          <span style={{ color: "#64748b", margin: "0 6px" }}>
                            →
                          </span>
                          <span style={{ color: "#4ade80" }}>
                            {form[f.key] || "—"}
                          </span>
                        </div>
                      </div>
                    ),
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      <AnimatePresence>
        {showConfirm && (
          <ConfirmModal
            onConfirm={handleDelete}
            onCancel={() => setConfirm(false)}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && <Toast msg={toast.msg} type={toast.type} />}
      </AnimatePresence>
    </>
  );
}
