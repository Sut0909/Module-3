import React, { useState } from "react";

const API_BASE = "http://localhost:8000";

const resolveMediaUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http") || url.startsWith("blob:")) return url;
  return `${API_BASE}${url.startsWith("/") ? url : `/${url}`}`;
};

const getProductVariants = (product) => {
  if (product.variants?.length > 0) {
    return product.variants.slice(0, 4).map((variant) => ({
      id: variant.id,
      url: resolveMediaUrl(variant.image || variant.url),
      color: variant.color_code || variant.color || "",
    }));
  }
  if (product.images?.length > 0) {
    return product.images.slice(0, 4).map((img) => ({
      id: img.id,
      url: resolveMediaUrl(img.image || img.url),
      color: img.color_code || img.color || "",
    }));
  }
  if (product.image) {
    return [{ id: null, url: resolveMediaUrl(product.image), color: "" }];
  }
  return [];
};

const getCategoryName = (product) => {
  if (product.category_name) return product.category_name;
  if (product.category && typeof product.category === "object") {
    return product.category.name || "";
  }
  if (typeof product.category === "string") return product.category;
  return "";
};

// =========================
// PHOTO FIELD COMPONENT
// =========================
const PhotoField = ({
  photoObj,
  index,
  totalPhotos,
  onPhotoChange,
  onColorChange,
  onRemove,
}) => (
  <div className="rounded-lg border border-zinc-300 p-2 dark:border-zinc-600 space-y-2">
    <div className="relative h-28 w-full overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
      {photoObj.url ? (
        <>
          <img
            src={photoObj.url}
            alt={`Preview ${index + 1}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white backdrop-blur-sm">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: photoObj.color }}
            />
            <span>{photoObj.color}</span>
          </div>
        </>
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-zinc-500">
          No photo
        </div>
      )}
    </div>

    <div className="flex items-center gap-2">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => onPhotoChange(index, e.target.files?.[0])}
        className="w-full text-xs text-zinc-600 file:mr-2 file:rounded file:border-0 file:bg-zinc-200 file:px-2 file:py-1 file:text-xs dark:text-zinc-300 dark:file:bg-zinc-700"
      />
      <button
        type="button"
        onClick={() => onRemove(index)}
        disabled={totalPhotos <= 1}
        className="rounded bg-rose-600 px-2 py-1 text-xs text-white disabled:opacity-40"
      >
        Remove
      </button>
    </div>

    <div className="flex items-center gap-2 border-t pt-2 border-zinc-200 dark:border-zinc-700">
      <span className="text-xs text-zinc-500">Color:</span>
      <div className="flex h-8 flex-1 items-center gap-2 rounded border border-zinc-300 px-2 dark:border-zinc-600 dark:bg-zinc-800">
        <input
          type="color"
          value={photoObj.color}
          onChange={(e) => onColorChange(index, e.target.value)}
          className="h-5 w-7 cursor-pointer rounded border-none bg-transparent p-0"
        />
        <span className="text-xs font-mono text-zinc-700 dark:text-zinc-200">
          {photoObj.color}
        </span>
      </div>
    </div>
  </div>
);

// =========================
// PRODUCT FORM MODAL
// =========================
const ProductFormModal = ({
  title,
  formData,
  categories,
  onClose,
  onSubmit,
  onPhotoChange,
  onColorChange,
  onAddPhoto,
  onRemovePhoto,
  onFieldChange,
  submitLabel,
}) => (
  <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm max-md:items-end max-md:p-0">
    <div className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 max-md:max-h-[92dvh] max-md:overflow-y-auto max-md:rounded-t-2xl max-md:rounded-b-none max-md:p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-2 py-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
              Category
            </span>
            <select
              value={formData.category}
              onChange={(e) => onFieldChange("category", e.target.value)}
              className="h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="">-- Category --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
              Name
            </span>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => onFieldChange("name", e.target.value)}
              placeholder="Nike Air Zoom"
              className="h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
            Price
          </span>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => onFieldChange("price", e.target.value)}
            placeholder="100"
            className="h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          />
        </label>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
              Photos (1 to 4)
            </p>
            <button
              type="button"
              onClick={onAddPhoto}
              disabled={formData.photos.length >= 4}
              className="rounded-md bg-[#557daa] px-3 py-1 text-xs font-semibold text-white disabled:opacity-40"
            >
              + Add Photo
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {formData.photos.map((photoObj, index) => (
              <PhotoField
                key={photoObj.id ?? `photo-${index}`}
                photoObj={photoObj}
                index={index}
                totalPhotos={formData.photos.length}
                onPhotoChange={onPhotoChange}
                onColorChange={onColorChange}
                onRemove={onRemovePhoto}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 dark:border-zinc-600 dark:text-zinc-200"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-md bg-lime-500 px-4 py-2 text-sm font-bold text-black hover:bg-lime-400"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  </div>
);

// =========================
// DELETE CONFIRM MODAL
// =========================
const DeleteModal = ({ target, onCancel, onConfirm }) => (
  <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm max-md:items-end max-md:p-3">
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 max-md:p-4">
      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
        Confirm Delete
      </h3>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        Are you sure you want to delete{" "}
        <span className="font-semibold text-rose-500">{target.name}</span>? This
        action cannot be undone.
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 dark:border-zinc-600 dark:text-zinc-200"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

// =========================
// MAIN PRODUCT LIST
// =========================
const EMPTY_PHOTOS = [
  { url: "", color: "#557daa", file: null },
  { url: "", color: "#557daa", file: null },
];

const INITIAL_FORM = {
  no: "",
  category: "",
  name: "",
  price: "",
  photos: EMPTY_PHOTOS,
  deletedImages: [],
};

const getCategoryId = (product) => {
  if (product.category_id != null) return String(product.category_id);
  if (product.category && typeof product.category === "object")
    return String(product.category.id);
  if (product.category != null) return String(product.category);
  return "";
};

const ProductList = ({ products, categories, loading, onRefresh }) => {
  const [selectedImageById, setSelectedImageById] = useState({});
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");

  // products list ကို filter လုပ်
  const filteredProducts = products.filter((item) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      item.name?.toLowerCase().includes(term) ||
      getCategoryName(item).toLowerCase().includes(term) ||
      String(item.price).includes(term);

    const itemDate = (item.date || "").slice(0, 10);
    const matchesDate = !filterDate || itemDate === filterDate;

    return matchesSearch && matchesDate;
  });

  // ---------- helpers ----------
  const resetForm = () => setFormData(INITIAL_FORM);

  const handleFieldChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  // ---------- photo handlers ----------
  const handlePhotoChange = (index, file) => {
    if (!file) return;
    const next = [...formData.photos];
    if (next[index]?.url?.startsWith("blob:"))
      URL.revokeObjectURL(next[index].url);
    next[index] = { ...next[index], url: URL.createObjectURL(file), file };
    setFormData((prev) => ({ ...prev, photos: next }));
  };

  const handleColorChange = (index, color) => {
    const next = [...formData.photos];
    next[index] = { ...next[index], color };
    setFormData((prev) => ({ ...prev, photos: next }));
  };

  const addPhotoField = () => {
    if (formData.photos.length >= 4) return;
    setFormData((prev) => ({
      ...prev,
      photos: [...prev.photos, { url: "", color: "#557daa", file: null }],
    }));
  };

  const removePhotoField = (index) => {
    if (formData.photos.length <= 1) return;
    const removed = formData.photos[index];
    if (removed.url?.startsWith("blob:")) URL.revokeObjectURL(removed.url);
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
      deletedImages:
        removed.id && !prev.deletedImages.includes(removed.id)
          ? [...prev.deletedImages, removed.id]
          : prev.deletedImages,
    }));
  };

  // ---------- CREATE ----------
  const handleSaveProduct = async () => {
    const fd = new FormData();
    fd.append("name", formData.name);
    if (formData.no !== "" && formData.no != null) fd.append("no", formData.no);
    fd.append("category", formData.category);
    fd.append("price", formData.price);

    let i = 0;
    formData.photos.forEach((photo) => {
      if (photo.file) {
        fd.append(`image_${i}`, photo.file);
        fd.append(`color_code_${i}`, photo.color);
        i++;
      }
    });

    try {
      const res = await fetch(`${API_BASE}/api/products/create/`, {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        onRefresh();
        setIsCreateOpen(false);
        resetForm();
      } else {
        const err = await res.json();
        alert("Error: " + (err.message || "Create failed"));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to create product");
    }
  };

  // ---------- UPDATE ----------
  const openUpdateModal = (product) => {
    setEditingProductId(product.id);
    const variants = getProductVariants(product);
    setFormData({
      no: product.no ?? "",
      category: getCategoryId(product),
      name: product.name || "",
      price: product.price || "",
      photos:
        variants.length > 0
          ? variants.map((v) => ({
              id: v.id,
              url: v.url,
              color: v.color || "#557daa",
              file: null,
            }))
          : [{ url: "", color: "#557daa", file: null }],
      deletedImages: [],
    });
    setIsUpdateOpen(true);
  };

  const closeUpdateModal = () => {
    setIsUpdateOpen(false);
    setEditingProductId(null);
    resetForm();
  };

  const handleUpdateProduct = async () => {
    if (!editingProductId) return;
    const fd = new FormData();
    if (formData.no !== "" && formData.no != null) fd.append("no", formData.no);
    fd.append("name", formData.name);
    fd.append("category", formData.category);
    fd.append("price", formData.price);
    formData.deletedImages.forEach((id) => fd.append("deleted_images", id));

    let slot = 0;
    formData.photos.forEach((photo) => {
      if (!photo.file && !photo.id) return;
      if (photo.file) fd.append(`image_${slot}`, photo.file);
      fd.append(`color_code_${slot}`, photo.color);
      if (photo.id) fd.append(`image_id_${slot}`, photo.id);
      slot++;
    });

    try {
      const res = await fetch(
        `${API_BASE}/api/products/update/${editingProductId}/`,
        {
          method: "PUT",
          body: fd,
        },
      );
      if (res.ok) {
        onRefresh();
        closeUpdateModal();
      } else {
        const err = await res.json();
        alert("Error: " + (err.message || "Update failed"));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  // ---------- DELETE ----------
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch(
        `${API_BASE}/api/products/delete/${deleteTarget.id}/`,
        {
          method: "DELETE",
        },
      );
      if (res.ok) {
        onRefresh();
        setDeleteTarget(null);
      } else {
        const err = await res.json();
        alert("Error: " + (err.message || "Delete failed"));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  // ---------- RENDER ----------
  return (
    <>
      <article className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white p-4 shadow dark:border-zinc-700 dark:bg-zinc-900 max-md:p-3">
        {/* Header */}
        <div className="mb-4 flex shrink-0 flex-wrap items-center justify-between gap-3 max-md:flex-col max-md:items-stretch">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Product List
            </h2>
            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#557daa] text-lg font-bold text-white hover:opacity-90"
              aria-label="Create product"
            >
              +
            </button>
          </div>
          <div className="flex items-center gap-2 max-md:w-full max-md:flex-col">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-9 w-40 rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 max-md:w-full"
            />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="h-9 rounded-md border border-zinc-300 bg-white px-2 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 max-md:w-full"
            />
          </div>
        </div>

        {/* Table */}
        <div className="h-0 flex-1 overflow-y-auto overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700 max-md:h-auto max-md:max-h-[min(55dvh,28rem)] max-md:flex-none">
          <table className="min-w-full border-collapse text-sm max-md:min-w-[640px]">
            <thead className="sticky top-0 z-10 bg-[#557daa] text-white shadow-sm dark:bg-zinc-800">
              <tr>
                <th className="px-3 py-2 text-left">No</th>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Category</th>
                <th className="px-3 py-2 text-left">Image</th>
                <th className="px-3 py-2 text-left">Price</th>
                <th className="px-3 py-2 text-left">Date</th>
                <th className="px-3 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              {loading && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-3 py-6 text-center text-zinc-500"
                  >
                    Loading...
                  </td>
                </tr>
              )}
              {!loading && filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-3 py-6 text-center text-zinc-500"
                  >
                    No products found
                  </td>
                </tr>
              )}
              {!loading &&
                filteredProducts.map((item, index) => {
                  const variants = getProductVariants(item);
                  const selectedIdx = selectedImageById[item.id] ?? 0;
                  const previewUrl = variants[selectedIdx]?.url || "";

                  return (
                    <tr
                      key={item.id}
                      className="border-b border-zinc-200 even:bg-zinc-50 dark:border-zinc-700 dark:even:bg-zinc-800/60"
                    >
                      <td className="px-3 py-2">{item.no ?? index + 1}</td>
                      <td className="px-3 py-2">{item.name}</td>
                      <td className="px-3 py-2">{getCategoryName(item)}</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          {previewUrl ? (
                            <img
                              src={previewUrl}
                              alt={item.name}
                              className="h-10 w-10 rounded object-cover border"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded border text-[10px] text-zinc-400">
                              N/A
                            </div>
                          )}
                          {variants.length > 0 && (
                            <select
                              value={selectedIdx}
                              onChange={(e) =>
                                setSelectedImageById((prev) => ({
                                  ...prev,
                                  [item.id]: Number(e.target.value),
                                }))
                              }
                              className="h-8 rounded border border-zinc-300 bg-white px-2 text-xs dark:border-zinc-600 dark:bg-zinc-800"
                            >
                              {variants.map((v, i) => (
                                <option key={`${item.id}-${i}`} value={i}>
                                  Image {i + 1} {v.color ? `(${v.color})` : ""}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-2 font-semibold text-lime-600">
                        ${item.price}
                      </td>
                      <td className="px-3 py-2">
                        {/* {item.date || item.created_at || "-"} */}
                        {item.date
                          ? item.date.split("-").reverse().join("-")
                          : "-"}
                      </td>
                      <td className="px-2 py-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => openUpdateModal(item)}
                            className="rounded bg-[#557daa] px-2 py-1 text-white hover:opacity-90"
                            aria-label={`Update ${item.name}`}
                          >
                            ✎
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            className="rounded bg-rose-600 px-2 py-1 text-white hover:opacity-90"
                            aria-label={`Delete ${item.name}`}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </article>

      {/* Create Modal */}
      {isCreateOpen && (
        <ProductFormModal
          title="Create Product"
          formData={formData}
          categories={categories}
          onClose={() => {
            setIsCreateOpen(false);
            resetForm();
          }}
          onSubmit={handleSaveProduct}
          onPhotoChange={handlePhotoChange}
          onColorChange={handleColorChange}
          onAddPhoto={addPhotoField}
          onRemovePhoto={removePhotoField}
          onFieldChange={handleFieldChange}
          submitLabel="Save Product"
        />
      )}

      {/* Update Modal */}
      {isUpdateOpen && (
        <ProductFormModal
          title="Update Product"
          formData={formData}
          categories={categories}
          onClose={closeUpdateModal}
          onSubmit={handleUpdateProduct}
          onPhotoChange={handlePhotoChange}
          onColorChange={handleColorChange}
          onAddPhoto={addPhotoField}
          onRemovePhoto={removePhotoField}
          onFieldChange={handleFieldChange}
          submitLabel="Update Product"
        />
      )}

      {/* Delete Modal */}
      {deleteTarget && (
        <DeleteModal
          target={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </>
  );
};

export default ProductList;
