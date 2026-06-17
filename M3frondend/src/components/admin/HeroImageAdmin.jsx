import React, { useState, useRef, useEffect } from "react";

const API_BASE = "http://localhost:8000";
const MAX_SLOTS = 8;
const MAX_SIZE_MB = 5;

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ msg, type, visible }) {
  if (!visible) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 pointer-events-none">
      <div
        className={[
          "px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap",
          type === "success"
            ? "bg-lime-500 text-black"
            : "bg-rose-600 text-white",
        ].join(" ")}
      >
        {msg}
      </div>
    </div>
  );
}

// ── Confirm Modal ─────────────────────────────────────────────────────────────
function ConfirmModal({ slotNum, onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-3xl mb-3">🗑️</div>
        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 mb-1">
          Remove image?
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5">
          Slot #{slotNum} ကို ဖျက်မည်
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

// ── DropZone ──────────────────────────────────────────────────────────────────
function DropZone({ onFile, compact = false }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(MAX_SIZE_MB + "MB ကျော်သည်");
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
        "rounded-xl border-2 border-dashed text-center cursor-pointer transition-all",
        compact ? "p-3" : "p-5",
        dragging
          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
          : "border-zinc-300 hover:border-[#557daa] dark:border-zinc-600 dark:hover:border-[#557daa]",
      ].join(" ")}
    >
      <div className={compact ? "text-xl mb-1" : "text-3xl mb-2"}>📁</div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        {compact ? "Choose new image" : "Click or drag & drop"}
      </p>
      {!compact && (
        <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
          JPG, PNG, WEBP · max {MAX_SIZE_MB}MB
        </p>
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

// ── Main Component ────────────────────────────────────────────────────────────
export default function HeroImageAdmin() {
  const [slots, setSlots] = useState(new Array(MAX_SLOTS).fill(null));
  const [slotFiles, setSlotFiles] = useState(new Array(MAX_SLOTS).fill(null));
  const [pending, setPending] = useState(null); // { file, dataUrl, name, size }
  const [replaceIdx, setReplaceIdx] = useState(null);
  const [replaceFile, setReplaceFile] = useState(null); // { file, dataUrl, name }
  const [deleteIdx, setDeleteIdx] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  function showToast(msg, type) {
    setToast({ msg, type: type || "success" });
    setTimeout(() => setToast(null), 2500);
  }

  // ── Fetch existing images ─────────────────────────────────────────────────
  useEffect(() => {
    fetch(API_BASE + "/api/hero/images/")
      .then((r) => r.json())
      .then((data) => {
        // data = [{ slot: 0, image: "/media/..." }, ...]
        const imgs = new Array(MAX_SLOTS).fill(null);
        data.forEach((item) => {
          var url = item.image || item.url || "";
          if (url && !url.startsWith("http")) url = API_BASE + url;
          imgs[item.slot] = url;
        });
        setSlots(imgs);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // ── Pending file select ───────────────────────────────────────────────────
  function handlePendingFile(file) {
    const reader = new FileReader();
    reader.onload = (e) =>
      setPending({
        file,
        dataUrl: e.target.result,
        name: file.name,
        size: file.size,
      });
    reader.readAsDataURL(file);
  }

  // ── Add → Django POST ─────────────────────────────────────────────────────
  async function handleAdd() {
    const emptyIdx = slots.indexOf(null);
    if (emptyIdx === -1) {
      showToast("Slots 8 ပြည့်ပြီ", "error");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", pending.file);
      fd.append("slot", emptyIdx);

      const res = await fetch(API_BASE + "/api/hero/images/upload/", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      var url = data.image || data.url || "";
      if (url && !url.startsWith("http")) url = API_BASE + url;

      const next = [...slots];
      next[emptyIdx] = url;
      setSlots(next);
      setPending(null);
      showToast("Slot " + (emptyIdx + 1) + " added");
    } catch {
      showToast("Upload failed", "error");
    } finally {
      setUploading(false);
    }
  }

  // ── Replace file select ───────────────────────────────────────────────────
  function handleReplaceFile(file) {
    const reader = new FileReader();
    reader.onload = (e) =>
      setReplaceFile({ file, dataUrl: e.target.result, name: file.name });
    reader.readAsDataURL(file);
  }

  // ── Replace → Django PATCH ────────────────────────────────────────────────
  async function handleReplace() {
    if (!replaceFile) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", replaceFile.file);
      fd.append("slot", replaceIdx);

      const res = await fetch(API_BASE + "/api/hero/images/upload/", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      var url = data.image || data.url || "";
      if (url && !url.startsWith("http")) url = API_BASE + url;

      const next = [...slots];
      next[replaceIdx] = url;
      setSlots(next);
      showToast("Slot " + (replaceIdx + 1) + " updated");
      setReplaceIdx(null);
      setReplaceFile(null);
    } catch {
      showToast("Upload failed", "error");
    } finally {
      setUploading(false);
    }
  }

  // ── Delete → Django DELETE ────────────────────────────────────────────────
  async function handleDelete() {
    try {
      const res = await fetch(
        API_BASE + "/api/hero/images/delete/" + deleteIdx + "/",
        { method: "DELETE" },
      );
      if (!res.ok) throw new Error();
      const next = [...slots];
      next[deleteIdx] = null;
      setSlots(next);
      showToast("Slot " + (deleteIdx + 1) + " deleted", "error");
    } catch {
      showToast("Delete failed", "error");
    } finally {
      setDeleteIdx(null);
    }
  }

  const filled = slots.filter(Boolean).length;

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white shadow dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-700">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Image Ring
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            {filled} / {MAX_SLOTS} images uploaded
          </p>
        </div>
        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className="h-2 w-28 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
            <div
              className="h-full bg-[#557daa] rounded-full transition-all duration-500"
              style={{ width: (filled / MAX_SLOTS) * 100 + "%" }}
            />
          </div>
          <span className="text-xs font-mono text-zinc-500">
            {Math.round((filled / MAX_SLOTS) * 100)}%
          </span>
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-zinc-400">
            Loading...
          </div>
        ) : (
          <div className="flex flex-col gap-0 md:flex-row md:gap-0 md:min-h-0">
            {/* Left — Slot list */}
            <div className="flex-1 border-b border-zinc-200 dark:border-zinc-700 md:border-b-0 md:border-r px-4 py-4 overflow-y-auto md:max-h-[calc(100vh-200px)]">
              <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
                Image Slots
              </p>
              <div className="space-y-1">
                {slots.map((src, i) => (
                  <div
                    key={i}
                    className={[
                      "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                      "hover:bg-zinc-50 dark:hover:bg-zinc-800/60",
                    ].join(" ")}
                  >
                    {/* Number */}
                    <span className="w-5 text-center text-xs font-mono text-zinc-400 shrink-0">
                      {i + 1}
                    </span>

                    {/* Thumb */}
                    {src ? (
                      <img
                        src={src}
                        alt={"Slot " + (i + 1)}
                        className="h-12 w-9 rounded-md object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                      />
                    ) : (
                      <div className="flex h-12 w-9 items-center justify-center rounded-md border border-dashed border-zinc-300 dark:border-zinc-600 shrink-0 text-zinc-400 text-xs">
                        ✕
                      </div>
                    )}

                    <span className="flex-1 text-xs font-mono truncate text-zinc-500 dark:text-zinc-400">
                      {src ? "image_" + (i + 1) : "empty"}
                    </span>

                    {/* Replace */}
                    <button
                      onClick={() => {
                        setReplaceIdx(i);
                        setReplaceFile(null);
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 text-zinc-500 hover:border-[#557daa] hover:text-[#557daa] dark:border-zinc-600 dark:text-zinc-400 text-xs shrink-0"
                      title="Replace"
                    >
                      ↩
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => src && setDeleteIdx(i)}
                      disabled={!src}
                      className={[
                        "flex h-7 w-7 items-center justify-center rounded-md border text-xs shrink-0 transition-colors",
                        src
                          ? "border-rose-300 text-rose-500 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-900/20 cursor-pointer"
                          : "border-zinc-200 text-zinc-300 dark:border-zinc-700 dark:text-zinc-600 cursor-not-allowed",
                      ].join(" ")}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Upload / Replace / Preview */}
            <div className="w-full md:w-72 shrink-0 flex flex-col gap-4 px-4 py-4 overflow-y-auto md:max-h-[calc(100vh-200px)]">
              {/* Upload panel */}
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50 p-4">
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                  Upload Image
                </p>
                {!pending ? (
                  <DropZone onFile={handlePendingFile} />
                ) : (
                  <div>
                    <div className="flex items-center gap-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 mb-3">
                      <img
                        src={pending.dataUrl}
                        alt="preview"
                        className="h-12 w-9 rounded object-cover shrink-0"
                      />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-xs text-zinc-700 dark:text-zinc-200 truncate">
                          {pending.name}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {(pending.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                      <button
                        onClick={() => setPending(null)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-xs px-1"
                      >
                        ✕
                      </button>
                    </div>
                    <button
                      onClick={handleAdd}
                      disabled={uploading}
                      className="w-full rounded-lg bg-[#557daa] py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-40"
                    >
                      {uploading ? "Uploading..." : "+ Add to Ring"}
                    </button>
                  </div>
                )}
              </div>

              {/* Replace panel */}
              {replaceIdx !== null && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-900/10 p-4">
                  <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-3">
                    Replace Slot #{replaceIdx + 1}
                  </p>
                  {!replaceFile ? (
                    <DropZone compact onFile={handleReplaceFile} />
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 mb-3">
                        <img
                          src={replaceFile.dataUrl}
                          alt="replace preview"
                          className="h-10 w-8 rounded object-cover shrink-0"
                        />
                        <p className="text-xs text-zinc-700 dark:text-zinc-200 flex-1 truncate">
                          {replaceFile.name}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={handleReplace}
                          disabled={uploading}
                          className="rounded-lg bg-[#557daa] py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-40"
                        >
                          {uploading ? "..." : "Update"}
                        </button>
                        <button
                          onClick={() => {
                            setReplaceIdx(null);
                            setReplaceFile(null);
                          }}
                          className="rounded-lg border border-zinc-300 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Preview strip */}
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50 p-4">
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                  Ring Preview
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {slots.filter(Boolean).length ? (
                    slots
                      .filter(Boolean)
                      .map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={"img " + i}
                          className="h-10 w-8 rounded object-cover border border-zinc-200 dark:border-zinc-700"
                        />
                      ))
                  ) : (
                    <p className="text-xs text-zinc-400">No images yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {deleteIdx !== null && (
        <ConfirmModal
          slotNum={deleteIdx + 1}
          onConfirm={handleDelete}
          onCancel={() => setDeleteIdx(null)}
        />
      )}
      <Toast msg={toast?.msg} type={toast?.type} visible={!!toast} />
    </div>
  );
}
