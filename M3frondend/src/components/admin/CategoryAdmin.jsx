import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <div
        className={`
        px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap
        ${
          toast.type === "success"
            ? "bg-lime-500 text-black"
            : toast.type === "error"
              ? "bg-rose-600 text-white"
              : "bg-zinc-800 text-white dark:bg-zinc-100 dark:text-black"
        }
      `}
      >
        {toast.msg}
      </div>
    </div>
  );
}

// ── Confirm Modal ─────────────────────────────────────────────────────────────
function ConfirmModal({ target, onConfirm, onCancel }) {
  if (!target) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/40">
          <span className="text-xl">🗑️</span>
        </div>
        <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
          Delete Category?
        </h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          <span className="font-semibold text-rose-500">"{target.name}"</span>{" "}
          ကို ဖျက်မည်။ ဤလုပ်ဆောင်မှုကို ပြန်မလုပ်နိုင်ပါ။
        </p>
        <div className="mt-5 flex gap-2">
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

// ── Edit Modal ────────────────────────────────────────────────────────────────
function EditModal({ target, onSave, onCancel }) {
  const [name, setName] = useState(target?.name || "");

  useEffect(() => {
    setName(target?.name || "");
  }, [target]);

  if (!target) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
        <h3 className="mb-4 text-base font-bold text-zinc-900 dark:text-zinc-100">
          Update Category
        </h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && name.trim() && onSave(name.trim())
          }
          placeholder="Category name"
          className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          autoFocus
        />
        <div className="mt-4 flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={() => name.trim() && onSave(name.trim())}
            className="flex-1 rounded-lg bg-lime-500 px-4 py-2 text-sm font-bold text-black hover:bg-lime-400 disabled:opacity-40"
            disabled={!name.trim()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function CategoryAdmin({ onRefresh }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // ── Fetch ───────────────────────────────────────────────────────────────────
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/categories/`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : data.results || []);
    } catch {
      showToast("Failed to load categories", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ── Create ──────────────────────────────────────────────────────────────────
  const handleAdd = async () => {
    if (!newName.trim()) return;
    setAdding(true);
    try {
      const res = await fetch(`${API_BASE}/api/categories/create/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName.trim() }),
      });
      if (!res.ok) throw new Error();
      setNewName("");
      await fetchCategories();
      onRefresh?.();
      showToast("Category added ✓");
    } catch {
      showToast("Failed to add category", "error");
    } finally {
      setAdding(false);
    }
  };

  // ── Update ──────────────────────────────────────────────────────────────────
  const handleUpdate = async (name) => {
    try {
      const res = await fetch(
        `${API_BASE}/api/categories/update/${editTarget.id}/`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        },
      );
      if (!res.ok) throw new Error();
      setEditTarget(null);
      await fetchCategories();
      onRefresh?.();
      showToast("Category updated ✓");
    } catch {
      showToast("Failed to update", "error");
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    try {
      const res = await fetch(
        `${API_BASE}/api/categories/delete/${deleteTarget.id}/`,
        {
          method: "DELETE",
        },
      );
      if (!res.ok) throw new Error();
      setDeleteTarget(null);
      await fetchCategories();
      onRefresh?.();
      showToast("Category deleted", "error");
    } catch {
      showToast("Failed to delete", "error");
    }
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white shadow dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-700">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          Category List
          <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            {categories.length}
          </span>
        </h2>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search…"
          className="h-9 w-40 rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 max-sm:w-full"
        />
      </div>

      {/* Add Category */}
      <div className="flex gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="New category name…"
          className="h-10 flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        />
        <button
          onClick={handleAdd}
          disabled={!newName.trim() || adding}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#557daa] px-4 text-sm font-bold text-white hover:opacity-90 disabled:opacity-40 max-sm:px-3"
        >
          <span className="text-lg leading-none">+</span>
          <span className="max-sm:hidden">Add Category</span>
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {loading && (
          <div className="flex items-center justify-center py-10 text-sm text-zinc-400">
            Loading…
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 text-zinc-400">
            <span className="text-3xl mb-2">📂</span>
            <p className="text-sm">No categories found</p>
          </div>
        )}

        <ul className="space-y-2">
          {!loading &&
            filtered.map((cat, idx) => (
              <li
                key={cat.id}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-600"
              >
                {/* Number */}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#557daa]/10 text-xs font-bold text-[#557daa] dark:bg-[#557daa]/20">
                  {idx + 1}
                </span>

                {/* Name */}
                <span className="flex-1 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  {cat.name}
                </span>

                {/* Actions */}
                <div className="flex shrink-0 gap-1.5">
                  <button
                    onClick={() => setEditTarget(cat)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white text-sm text-zinc-600 hover:border-[#557daa] hover:text-[#557daa] dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:border-[#557daa] dark:hover:text-[#557daa]"
                    title="Update"
                  >
                    ✎
                  </button>
                  <button
                    onClick={() => setDeleteTarget(cat)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white text-sm text-zinc-600 hover:border-rose-500 hover:text-rose-500 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:border-rose-500 dark:hover:text-rose-500"
                    title="Delete"
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </div>

      {/* Modals */}
      <EditModal
        target={editTarget}
        onSave={handleUpdate}
        onCancel={() => setEditTarget(null)}
      />
      <ConfirmModal
        target={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <Toast toast={toast} />
    </div>
  );
}
