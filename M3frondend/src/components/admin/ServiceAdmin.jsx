import React, { useState, useRef, useEffect } from "react";

const API_BASE = "http://localhost:8000";
const MAX_SIZE_MB = 5;

const INIT_SERVICES = [
  {
    id: 1,
    title: "UI/UX\nCreative Design",
    description:
      "Design systems and user journeys that feel intuitive, clean, and conversion-focused for your customers.",
    alignClass: "lg:pr-40",
    image:
      "https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=2071&auto=format&fit=crop",
    origin: "100% 100%",
  },
  {
    id: 2,
    title: "Visual\nGraphic Design",
    description:
      "Memorable brand visuals and marketing creatives that keep your business identity clear across all channels.",
    alignClass: "lg:pl-40",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
    origin: "0% 100%",
  },
  {
    id: 3,
    title: "Strategy &\nDigital Marketing",
    description:
      "Data-backed campaigns and content strategy to grow visibility, leads, and long-term customer value.",
    alignClass: "lg:pr-36",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop",
    origin: "100% 0%",
  },
  {
    id: 4,
    title: "Effective\nBusiness Growth",
    description:
      "Execution support for scaling operations, improving sales funnels, and building sustainable growth systems.",
    alignClass: "lg:pl-40",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop",
    origin: "0% 0%",
  },
];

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

// ── Confirm Modal ─────────────────────────────────────────────────────────────
function ConfirmModal({ name, onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 text-3xl">🗑️</div>
        <p className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mb-1">
          Delete Service?
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5">
          <span className="font-semibold text-rose-500">"{name}"</span> ကို
          ဖျက်မည်။
        </p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Image Upload ──────────────────────────────────────────────────────────────
function ImageUpload({ src, onFile }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert("Max 5MB");
      return;
    }
    onFile(file);
  }

  return (
    <div
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files[0]);
      }}
      className={[
        "relative h-28 w-full rounded-lg overflow-hidden cursor-pointer border-2 border-dashed transition-all",
        dragging
          ? "border-lime-500 bg-lime-50 dark:bg-lime-900/20"
          : "border-zinc-300 hover:border-[#557daa] dark:border-zinc-600",
      ].join(" ")}
    >
      {src ? (
        <>
          <img src={src} alt="preview" className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/50 transition-all">
            <span className="opacity-0 hover:opacity-100 text-white text-xs font-semibold bg-black/60 px-2 py-1 rounded">
              Click to replace
            </span>
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-1 text-zinc-400">
          <span className="text-2xl">📁</span>
          <span className="text-xs">Click or drag & drop</span>
          <span className="text-xs text-zinc-400">
            JPG, PNG, WEBP · max 5MB
          </span>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}

// ── Service Form Modal ────────────────────────────────────────────────────────
function ServiceModal({ service, onSave, onCancel, uploading }) {
  const [form, setForm] = useState(
    service
      ? { ...service }
      : {
          title: "",
          description: "",
          alignClass: "lg:pr-40",
          image: "",
          origin: "100% 100%",
          imageFile: null,
        },
  );

  function handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = (e) =>
      setForm((f) => ({ ...f, image: e.target.result, imageFile: file }));
    reader.readAsDataURL(file);
  }

  const isEdit = !!service;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 backdrop-blur-sm p-0 md:items-center md:p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 max-h-[92dvh] overflow-y-auto md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-700 px-5 py-4 sticky top-0 bg-white dark:bg-zinc-900 z-10">
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
            {isEdit ? "Update Service" : "Add Service"}
          </h3>
          <button
            onClick={onCancel}
            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-lg px-1"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Title{" "}
              <span className="normal-case font-normal text-zinc-400">
                (use \n for line break)
              </span>
            </label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="UI/UX\nCreative Design"
              className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm font-mono outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              rows={3}
              placeholder="Service description..."
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 resize-none"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Image
            </label>
            <ImageUpload src={form.image} onFile={handleImageFile} />
          </div>

          {/* Align + Origin */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
                Align
              </label>
              <select
                value={form.alignClass}
                onChange={(e) =>
                  setForm((f) => ({ ...f, alignClass: e.target.value }))
                }
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              >
                <option value="lg:pr-40">Right padding (pr-40)</option>
                <option value="lg:pl-40">Left padding (pl-40)</option>
                <option value="lg:pr-36">Right padding (pr-36)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
                Hover Origin
              </label>
              <select
                value={form.origin}
                onChange={(e) =>
                  setForm((f) => ({ ...f, origin: e.target.value }))
                }
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              >
                <option value="100% 100%">Bottom Right</option>
                <option value="0% 100%">Bottom Left</option>
                <option value="100% 0%">Top Right</option>
                <option value="0% 0%">Top Left</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            <button
              onClick={onCancel}
              className="flex-1 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(form)}
              disabled={
                !form.title.trim() || !form.description.trim() || uploading
              }
              className="flex-1 rounded-lg bg-lime-500 px-4 py-2.5 text-sm font-bold text-black hover:bg-lime-400 disabled:opacity-40"
            >
              {uploading ? "Saving..." : isEdit ? "Update" : "Add Service"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ServiceAdmin() {
  const [services, setServices] = useState(
    INIT_SERVICES.map((s) => ({ ...s })),
  );
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [modal, setModal] = useState(null); // null | "add" | { service }
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  function showToast(msg, type) {
    setToast({ msg, type: type || "success" });
    setTimeout(() => setToast(null), 2500);
  }

  // ── Fetch ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    setLoading(true);
    fetch(API_BASE + "/api/services/")
      .then((r) => r.json())
      .then((data) =>
        setServices(Array.isArray(data) ? data : data.results || []),
      )
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // ── Save (Create / Update) ────────────────────────────────────────────────
  async function handleSave(form) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("alignClass", form.alignClass);
      fd.append("origin", form.origin);
      if (form.imageFile) fd.append("image", form.imageFile);

      const isEdit = !!form.id;
      const url = isEdit
        ? API_BASE + "/api/services/update/" + form.id + "/"
        : API_BASE + "/api/services/create/";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, { method, body: fd });
      if (!res.ok) throw new Error();
      const data = await res.json();

      if (isEdit) {
        setServices((prev) => prev.map((s) => (s.id === data.id ? data : s)));
        showToast("Service updated");
      } else {
        setServices((prev) => [...prev, data]);
        showToast("Service added");
      }
      setModal(null);
    } catch {
      showToast("Failed to save", "error");
    } finally {
      setUploading(false);
    }
  }

  // ── Delete ────────────────────────────────────────────────────────────────
  async function handleDelete() {
    try {
      const res = await fetch(
        API_BASE + "/api/services/delete/" + deleteTarget.id + "/",
        { method: "DELETE" },
      );
      if (!res.ok) throw new Error();
      setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      showToast("Service deleted", "error");
    } catch {
      showToast("Failed to delete", "error");
    } finally {
      setDeleteTarget(null);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white shadow dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-700 sticky top-0 bg-white dark:bg-zinc-900 z-10">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Services
            <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              {services.length}
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Service cards manage လုပ်ပါ
          </p>
        </div>
        <button
          onClick={() => setModal("add")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#557daa] px-4 py-2 text-sm font-bold text-white hover:opacity-90"
        >
          <span className="text-lg leading-none">+</span> Add Service
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-zinc-400">
            Loading...
          </div>
        ) : services.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-400">
            <span className="text-4xl mb-3">🛠️</span>
            <p className="text-sm">No services yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {services.map((svc, idx) => (
              <div
                key={svc.id}
                className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors"
              >
                {/* Number */}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#557daa]/10 text-xs font-bold text-[#557daa] dark:bg-[#557daa]/20 mt-0.5">
                  {idx + 1}
                </span>

                {/* Thumbnail */}
                {svc.image ? (
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="h-14 w-20 shrink-0 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700"
                  />
                ) : (
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed border-zinc-300 dark:border-zinc-600 text-zinc-400 text-xs">
                    No img
                  </div>
                )}

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-tight whitespace-pre-line line-clamp-2">
                    {svc.title}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                    {svc.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="rounded-full bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                      {svc.alignClass}
                    </span>
                    <span className="rounded-full bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                      {svc.origin}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 flex-col gap-1.5 ml-1">
                  <button
                    onClick={() => setModal(svc)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white text-sm text-zinc-600 hover:border-[#557daa] hover:text-[#557daa] dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:border-[#557daa] dark:hover:text-[#557daa]"
                    title="Update"
                  >
                    ✎
                  </button>
                  <button
                    onClick={() => setDeleteTarget(svc)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white text-sm text-zinc-600 hover:border-rose-500 hover:text-rose-500 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:border-rose-500 dark:hover:text-rose-500"
                    title="Delete"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {modal && (
        <ServiceModal
          service={modal === "add" ? null : modal}
          onSave={handleSave}
          onCancel={() => setModal(null)}
          uploading={uploading}
        />
      )}
      {deleteTarget && (
        <ConfirmModal
          name={deleteTarget.title.replace(/\n/g, " ")}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
      <Toast toast={toast} />
    </div>
  );
}
