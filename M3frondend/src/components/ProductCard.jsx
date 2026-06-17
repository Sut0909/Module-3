import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";
const maxNo = 10;
const sizeOptions = ["38", "39", "40", "41", "42", "43", "44", "45"];

const ProductCard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeSlides, setActiveSlides] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedNos, setSelectedNos] = useState([]);
  const [loading, setLoading] = useState(false);

  // ========================
  // FETCH
  // ========================
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productRes, categoryRes] = await Promise.all([
          fetch(`${API_BASE}/api/products/`),
          fetch(`${API_BASE}/api/categories/`),
        ]);
        const productData = await productRes.json();
        const categoryData = await categoryRes.json();

        const productList = Array.isArray(productData)
          ? productData
          : productData.results || [];
        const categoryList = Array.isArray(categoryData)
          ? categoryData
          : categoryData.results || [];

        setProducts(productList);
        setCategories(categoryList);

        // products အရေအတွက်ပေါ်မူတည်ပြီး state တွေ initialize
        setActiveSlides(productList.map(() => 0));
        setSelectedSizes(productList.map(() => "40"));
        setSelectedNos(productList.map(() => 1));
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ========================
  // FILTER
  // ========================
  const filteredProducts =
    selectedCategory === "All" 
      ? products
      : products.filter((p) => p.category === selectedCategory);
  const ITEMS_PER_PAGE = 8;
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const pagedProducts = filteredProducts.slice(
    (activePage - 1) * ITEMS_PER_PAGE,
    activePage * ITEMS_PER_PAGE,
  );

  // ========================
  // HANDLERS
  // ========================
  const changeSlide = (cardIndex, slideIndex) => {
    setActiveSlides((prev) =>
      prev.map((active, i) => (i === cardIndex ? slideIndex : active)),
    );
  };

  const changeSize = (cardIndex, size) => {
    setSelectedSizes((prev) =>
      prev.map((s, i) => (i === cardIndex ? size : s)),
    );
  };

  const increaseNo = (cardIndex) => {
    setSelectedNos((prev) =>
      prev.map((no, i) => (i === cardIndex ? Math.min(no + 1, maxNo) : no)),
    );
  };

  const decreaseNo = (cardIndex) => {
    setSelectedNos((prev) =>
      prev.map((no, i) => (i === cardIndex ? Math.max(no - 1, 1) : no)),
    );
  };

  // ========================
  // RENDER
  // ========================
  if (loading) {
    return (
      <section className="mx-auto w-full max-w-6xl px-6 pt-28 text-center">
        <p className="text-zinc-500">Loading...</p>
      </section>
    );
  }

  return (
    <section
      id="products"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-6 pb-16 pt-28"
    >
      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory("All");
            setActivePage(1); // ✅ ထည့်
          }}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            selectedCategory === "All"
              ? "border-lime-500 bg-lime-500 text-black"
              : "border-black/15 bg-white/80 text-zinc-700 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-200"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setSelectedCategory(cat.name);
              setActivePage(1); // ✅ ထည့်
            }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === cat.name
                ? "border-lime-500 bg-lime-500 text-black"
                : "border-black/15 bg-white/80 text-zinc-700 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-200"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pagedProducts.map((product, cardIndex) => {
          const slides = (product.images || []).map((img) => ({
            image: img.url,
            color: img.color || "#557daa",
          }));

          const activeSlide = activeSlides[cardIndex] ?? 0;
          const currentSlide = slides[activeSlide];
          const selectedSize = selectedSizes[cardIndex] ?? "40";
          const selectedNo = selectedNos[cardIndex] ?? 1;

          return (
            <div
              key={product.id}
              className="flex flex-col w-full rounded-2xl border border-black/10 bg-zinc-100 p-4 shadow-xl dark:border-white/10 dark:bg-zinc-900"
            >
              {/* Category badge */}
              <span className="self-center rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                {product.category}
              </span>

              {/* Name */}
              <h3 className="mt-2 text-base font-extrabold uppercase text-zinc-900 dark:text-white line-clamp-1 text-center">
                {product.name}
              </h3>
              {/* Image */}
              <figure className="mt-3 overflow-hidden rounded-xl">
                {currentSlide?.image ? (
                  <img
                    src={currentSlide.image}
                    alt={product.name}
                    className="h-40 w-full object-cover transition-all duration-500"
                  />
                ) : (
                  <div className="flex h-40 items-center justify-center text-sm text-zinc-400 bg-zinc-200 dark:bg-zinc-800 rounded-xl">
                    No Image
                  </div>
                )}
              </figure>

              {/* Color dots */}
              {slides.length > 0 && (
                <div className="mt-3 flex items-center justify-center gap-2">
                  {slides.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => changeSlide(cardIndex, index)}
                      className={`h-3 w-3 rounded-full transition ${
                        activeSlide === index
                          ? "scale-125 ring-2 ring-lime-500/60"
                          : "opacity-60"
                      }`}
                      style={{ backgroundColor: item.color }}
                      aria-label={`Color ${index + 1}`}
                    />
                  ))}
                </div>
              )}

              {/* Size + Quantity */}
              <div className="mt-3 flex items-center justify-between gap-2">
                {/* Size */}
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-zinc-800 dark:text-zinc-100">
                    Size
                  </span>
                  <select
                    value={selectedSize}
                    onChange={(e) => changeSize(cardIndex, e.target.value)}
                    className="w-14 rounded-md border border-zinc-300 bg-white px-1 py-1 text-xs font-bold text-zinc-800 outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                  >
                    {sizeOptions.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => decreaseNo(cardIndex)}
                    disabled={selectedNo === 1}
                    className="h-7 w-7 rounded-md border border-zinc-300 bg-white text-sm font-bold text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                  >
                    -
                  </button>
                  <span className="inline-flex h-7 w-8 items-center justify-center rounded-md border border-zinc-300 bg-white text-xs font-bold dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100">
                    {selectedNo}
                  </span>
                  <button
                    type="button"
                    onClick={() => increaseNo(cardIndex)}
                    disabled={selectedNo === maxNo}
                    className="h-7 w-7 rounded-md border border-zinc-300 bg-white text-sm font-bold text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price + Cart */}
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xl font-black text-lime-500">
                  $ {product.price}
                </p>
                <button
                  type="button"
                  className="rounded-full border border-lime-500 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-lime-500 transition hover:bg-lime-500 hover:text-black"
                >
                  Add to cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-1">
          {/* < */}
          <button
            type="button"
            onClick={() => setActivePage((prev) => Math.max(prev - 1, 1))}
            disabled={activePage === 1}
            className="h-9 w-9 rounded-md border text-sm font-semibold transition disabled:opacity-40 border-black/15 bg-white/80 text-zinc-700 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-200"
          >
            {"<"}
          </button>

          {/* 5 ခုပဲ ပြ — sliding window */}
          {(() => {
            const windowSize = 5;
            let start = Math.max(1, activePage - Math.floor(windowSize / 2));
            let end = start + windowSize - 1;

            // နောက်ဆုံး page ကျော်သွားရင် ပြန်ချိန်
            if (end > totalPages) {
              end = totalPages;
              start = Math.max(1, end - windowSize + 1);
            }

            return Array.from(
              { length: end - start + 1 },
              (_, i) => start + i,
            ).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setActivePage(page)}
                className={`h-9 w-9 rounded-md border text-sm font-semibold transition ${
                  activePage === page
                    ? "border-lime-500 bg-lime-500 text-black"
                    : "border-black/15 bg-white/80 text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-200"
                }`}
              >
                {page}
              </button>
            ));
          })()}

          {/* > */}
          <button
            type="button"
            onClick={() =>
              setActivePage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={activePage === totalPages}
            className="h-9 w-9 rounded-md border text-sm font-semibold transition disabled:opacity-40 border-black/15 bg-white/80 text-zinc-700 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-200"
          >
            {">"}
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductCard;
