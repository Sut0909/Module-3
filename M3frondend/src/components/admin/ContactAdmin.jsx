import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";

const INIT = {
  address: "1010 Avenue, sw 54321, chandigarh",
  phone: "9876543210 0",
  email: "mail@info.com",
  about:
    "Lorem ipsum dolor sit amet, consec tetur adipisicing elit, sed do eiusmod tempor incididuntut consec tetur adipisicing elit, Lorem ipsum dolor sit amet.",
  logo_url: "https://i.ibb.co/QDy827D/ak-logo.png",
  facebook: "#",
  twitter: "#",
  google: "#",
  copyright_name: "Anup",
  copyright_url: "https://codepen.io/anupkumar92/",
  useful_links:
    "Home,about,services,portfolio,Contact,About us,Our Services,Expert Team,Contact us,Latest News",
  footer_links: "Home,Terms,Privacy,Policy,Contact",
};

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 pointer-events-none">
      <div
        className={[
          "px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap",
          toast.type === "success"
            ? "bg-lime-500 text-black"
            : toast.type === "error"
              ? "bg-rose-600 text-white"
              : "bg-zinc-800 text-white dark:bg-zinc-100 dark:text-black",
        ].join(" ")}
      >
        {toast.msg}
      </div>
    </div>
  );
}

// ── Section Title ─────────────────────────────────────────────────────────────
function SectionTitle({ icon, title }) {
  return (
    <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-700 pb-3 mb-4">
      <span className="text-lg">{icon}</span>
      <h3 className="text-sm font-bold text-zinc-700 dark:text-zinc-200 uppercase tracking-wider">
        {title}
      </h3>
    </div>
  );
}

// ── Field ─────────────────────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100";
const textareaCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 resize-none";

// ── Main Component ────────────────────────────────────────────────────────────
export default function ContactAdmin() {
  const [form, setForm] = useState({ ...INIT });
  const [saved, setSaved] = useState({ ...INIT });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(INIT.logo_url);

  function showToast(msg, type) {
    setToast({ msg, type: type || "success" });
    setTimeout(() => setToast(null), 2500);
  }

  function set(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  // ── Fetch ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    fetch(API_BASE + "/api/contact/")
      .then((r) => r.json())
      .then((data) => {
        setForm(data);
        setSaved(data);
        if (data.logo_url)
          setLogoPreview(
            data.logo_url.startsWith("http")
              ? data.logo_url
              : API_BASE + data.logo_url,
          );
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // ── Logo file ─────────────────────────────────────────────────────────────
  function handleLogoFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setLogoPreview(e.target.result);
    reader.readAsDataURL(file);
  }

  // ── Save ──────────────────────────────────────────────────────────────────
  async function handleSave() {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach((k) => fd.append(k, form[k]));
      if (logoFile) fd.append("logo", logoFile);

      const res = await fetch(API_BASE + "/api/contact/update/", {
        method: "PUT",
        body: fd,
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setForm(data);
      setSaved(data);
      setLogoFile(null);
      showToast("Contact info saved");
    } catch {
      showToast("Failed to save", "error");
    } finally {
      setSaving(false);
    }
  }

  // ── Reset ─────────────────────────────────────────────────────────────────
  function handleReset() {
    setForm({ ...saved });
    setLogoFile(null);
    setLogoPreview(saved.logo_url || INIT.logo_url);
  }

  const hasChanges =
    JSON.stringify(form) !== JSON.stringify(saved) || !!logoFile;

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white shadow dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-700 sticky top-0 bg-white dark:bg-zinc-900 z-10">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Contact & Footer
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">Footer section</p>
        </div>
        <div className="flex gap-2">
          {hasChanges && (
            <button
              onClick={handleReset}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Reset
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={!hasChanges || saving}
            className="rounded-lg bg-lime-500 px-4 py-2 text-sm font-bold text-black hover:bg-lime-400 disabled:opacity-40"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-zinc-400">
            Loading...
          </div>
        ) : (
          <>
            {/* ── Contact Info ─────────────────────────────────────── */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
              <SectionTitle icon="📍" title="Contact Info" />
              <div className="space-y-3">
                <Field label="Address">
                  <input
                    value={form.address}
                    onChange={(e) => set("address", e.target.value)}
                    className={inputCls}
                    placeholder="1010 Avenue..."
                  />
                </Field>
                <Field label="Phone">
                  <input
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className={inputCls}
                    placeholder="09..."
                  />
                </Field>
                <Field label="Email">
                  <input
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    className={inputCls}
                    placeholder="mail@info.com"
                  />
                </Field>
              </div>
            </div>

            {/* ── Logo & About ─────────────────────────────────────── */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
              <SectionTitle icon="🏢" title="Logo & About" />
              <div className="space-y-3">
                <Field label="Logo Image">
                  <div className="flex items-center gap-3">
                    {logoPreview && (
                      <img
                        src={logoPreview}
                        alt="logo"
                        className="h-10 max-w-[120px] object-contain rounded border border-zinc-200 dark:border-zinc-700 bg-white p-1"
                      />
                    )}
                    <label className="cursor-pointer rounded-lg border border-zinc-300 dark:border-zinc-600 px-3 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700">
                      Choose file
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleLogoFile(e.target.files[0])}
                      />
                    </label>
                  </div>
                </Field>
                <Field label="About Text">
                  <textarea
                    value={form.about}
                    onChange={(e) => set("about", e.target.value)}
                    rows={3}
                    className={textareaCls}
                    placeholder="About description..."
                  />
                </Field>
              </div>
            </div>

            {/* ── Social Links ─────────────────────────────────────── */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
              <SectionTitle icon="🔗" title="Social Links" />
              <div className="space-y-3">
                <Field label="Facebook URL">
                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3B5998] text-white text-sm font-bold">
                      f
                    </span>
                    <input
                      value={form.facebook}
                      onChange={(e) => set("facebook", e.target.value)}
                      className={inputCls}
                      placeholder="https://facebook.com/..."
                    />
                  </div>
                </Field>
                <Field label="Twitter URL">
                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#55ACEE] text-white text-sm font-bold">
                      t
                    </span>
                    <input
                      value={form.twitter}
                      onChange={(e) => set("twitter", e.target.value)}
                      className={inputCls}
                      placeholder="https://twitter.com/..."
                    />
                  </div>
                </Field>
                <Field label="Google+ URL">
                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lime-600 text-white text-sm font-bold">
                      g
                    </span>
                    <input
                      value={form.google}
                      onChange={(e) => set("google", e.target.value)}
                      className={inputCls}
                      placeholder="https://plus.google.com/..."
                    />
                  </div>
                </Field>
              </div>
            </div>

            {/* ── Useful Links ─────────────────────────────────────── */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
              <SectionTitle icon="🔖" title="Useful Links" />
              <Field label="Links (comma separated)">
                <textarea
                  value={form.useful_links}
                  onChange={(e) => set("useful_links", e.target.value)}
                  rows={2}
                  className={textareaCls}
                  placeholder="Home,About,Services,Contact"
                />
              </Field>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {form.useful_links
                  .split(",")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .map((l, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-zinc-200 dark:bg-zinc-700 px-2.5 py-0.5 text-xs text-zinc-600 dark:text-zinc-300"
                    >
                      {l}
                    </span>
                  ))}
              </div>
            </div>

            {/* ── Copyright ────────────────────────────────────────── */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
              <SectionTitle icon="©️" title="Copyright" />
              <div className="space-y-3">
                <Field label="Copyright Name">
                  <input
                    value={form.copyright_name}
                    onChange={(e) => set("copyright_name", e.target.value)}
                    className={inputCls}
                    placeholder="Anup"
                  />
                </Field>
                <Field label="Copyright URL">
                  <input
                    value={form.copyright_url}
                    onChange={(e) => set("copyright_url", e.target.value)}
                    className={inputCls}
                    placeholder="https://..."
                  />
                </Field>
                <Field label="Footer Links (comma separated)">
                  <input
                    value={form.footer_links}
                    onChange={(e) => set("footer_links", e.target.value)}
                    className={inputCls}
                    placeholder="Home,Terms,Privacy,Policy,Contact"
                  />
                </Field>
                <div className="flex flex-wrap gap-1.5">
                  {form.footer_links
                    .split(",")
                    .map((l) => l.trim())
                    .filter(Boolean)
                    .map((l, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-zinc-200 dark:bg-zinc-700 px-2.5 py-0.5 text-xs text-zinc-600 dark:text-zinc-300"
                      >
                        {l}
                      </span>
                    ))}
                </div>
              </div>
            </div>

            {/* ── Live Preview ──────────────────────────────────────── */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
              <SectionTitle icon="👁️" title="Preview" />
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-4 space-y-3">
                <div className="flex flex-wrap gap-4 text-xs text-zinc-600 dark:text-zinc-400">
                  <span>📍 {form.address || "—"}</span>
                  <span>📞 {form.phone || "—"}</span>
                  <span>✉️ {form.email || "—"}</span>
                </div>
                {logoPreview && (
                  <img
                    src={logoPreview}
                    alt="logo preview"
                    className="h-8 object-contain"
                  />
                )}
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {form.about}
                </p>
                <div className="flex gap-2">
                  {[
                    { color: "#3B5998", label: "FB" },
                    { color: "#55ACEE", label: "TW" },
                    { color: "#4ade80", label: "G+" },
                  ].map((s) => (
                    <span
                      key={s.label}
                      style={{ background: s.color }}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-white text-xs font-bold"
                    >
                      {s.label[0]}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-zinc-400">
                  Copyright © 2018 ·{" "}
                  <span className="text-lime-500">{form.copyright_name}</span>
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      <Toast toast={toast} />
    </div>
  );
}
