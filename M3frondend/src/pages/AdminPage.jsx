// export default AdminPage;
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import AdminStarBg from "../components/AdminStarBg";
import { Link, useNavigate } from "react-router-dom";
import ProductList from "../components/admin/ProductList";
import CategoryAdmin from "../components/admin/CategoryAdmin";
import HeroTextAdmin from "../components/admin/HeroTextAdmin";
import HeroImageAdmin from "../components/admin/HeroImageAdmin";
import CubeAdmin from "../components/admin/CubeAdmin";
import ServiceAdmin from "../components/admin/ServiceAdmin";
import ContactAdmin from "../components/admin/ContactAdmin";

const API_BASE = "http://localhost:8000";

const AdminPage = () => {
  const navigate = useNavigate();

  // =========================
  // STATES
  // =========================
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(min-width: 768px)").matches;
  });
  const [openProductMenu, setOpenProductMenu] = useState(true);
  const [openAccountMenu, setOpenAccountMenu] = useState(false);
  const [activePage, setActivePage] = useState("product-list");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const adminName = "John Doe";

  // =========================
  // FETCH DATA
  // =========================
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/categories/`);
      if (!res.ok) return;
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/products/`);
      if (!res.ok) return;
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchCategories();
    fetchProducts();
  }, []);

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  };

  // =========================
  // SIDEBAR NAV ITEMS
  // =========================
  const navItems = [
    { key: "product-list", label: "Product List" },
    { key: "category-list", label: "Category List" },
    { key: "hero-text", label: "HeroText" },
    { key: "ring-image", label: "Ring Image" },
    { key: "cube", label: "Cube" },
    { key: "service", label: "Service" },
    { key: "contact", label: "Contact" },
  ];

  // =========================
  // RENDER UI
  // =========================
  return (
    <main className="relative h-screen w-full overflow-hidden bg-fixed bg-gradient-to-br from-[#FBF3E3] via-green-200 to-[#f5d0a9] transition-all duration-500 before:pointer-events-none before:fixed before:inset-0 before:bg-[radial-gradient(circle_at_20%_30%,rgba(202,255,0,0.08),transparent_40%)] before:opacity-50 dark:from-[#0a0a0f] dark:via-[#1a1a28] dark:to-[#2a1f3d]">
      {theme === "dark" && <AdminStarBg />}

      <div className="relative z-10 flex h-full w-full flex-col">
        <Navbar theme={theme} setTheme={setTheme} />

        <section className="mt-[72px] flex h-[calc(100vh-72px)] min-h-0 flex-col overflow-hidden max-md:h-[calc(100dvh-72px)]">
          <div className="relative flex min-h-0 flex-1 overflow-hidden">
            {/* Mobile sidebar backdrop */}
            {isSidebarOpen && (
              <button
                type="button"
                aria-label="Close sidebar"
                className="fixed inset-0 z-30 bg-black/40 md:hidden"
                onClick={() => setIsSidebarOpen(false)}
              />
            )}

            {/* Sidebar */}
            <aside
              className={`shrink-0 self-stretch bg-[#2A3F54] text-white transition-all duration-300 max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:h-full ${
                isSidebarOpen
                  ? "w-64 max-md:translate-x-0"
                  : "w-0 overflow-hidden max-md:pointer-events-none max-md:w-64 max-md:-translate-x-full max-md:overflow-visible"
              }`}
            >
              {/* Admin info */}
              <div className="flex items-center gap-3 border-b border-white/15 px-4 py-5">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCNOdyoIXDDBztO_GC8MFLmG_p6lZ2lTDh1ZnxSDawl1TZY_Zw"
                  alt="avatar"
                  className="h-12 w-12 rounded-full border-2 border-white object-cover"
                />
                <p className="text-sm leading-5">
                  Welcome,
                  <br />
                  <span className="font-semibold">{adminName}</span>
                </p>
              </div>

              {/* Nav */}
              <ul className="text-sm">
                <li className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setOpenProductMenu((prev) => !prev)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-white/10"
                  >
                    <span>PRODUCT</span>
                    <span>{openProductMenu ? "^" : "+"}</span>
                  </button>

                  {openProductMenu && (
                    <ul className="bg-black/20">
                      {navItems.map(({ key, label }) => (
                        <li key={key}>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setActivePage(key);
                            }}
                            className={`block px-6 py-2.5 hover:bg-white/10 ${
                              activePage === key
                                ? "border-l-2 border-lime-400 bg-white/20 font-semibold text-lime-400"
                                : ""
                            }`}
                          >
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                <li className="border-b border-white/15 px-4 py-3 hover:bg-white/10">
                  <a href="#contact" className="block w-full">
                    Sale
                  </a>
                </li>
              </ul>
            </aside>

            {/* Main content area */}
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden max-md:overflow-y-auto">
              {/* Top bar */}
              <div className="flex shrink-0 items-center justify-between border-b border-zinc-200 bg-zinc-100 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900 max-md:gap-2 max-md:px-3 max-md:py-2.5">
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen((prev) => !prev)}
                  className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-semibold text-zinc-700 dark:border-zinc-600 dark:text-zinc-100 max-md:shrink-0"
                >
                  ☰
                </button>

                <div className="relative max-md:min-w-0">
                  <button
                    type="button"
                    onClick={() => setOpenAccountMenu((prev) => !prev)}
                    className="rounded-md px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-200 dark:text-zinc-100 dark:hover:bg-zinc-800 max-md:max-w-[10rem] max-md:truncate max-md:px-2"
                  >
                    {adminName} ▼
                  </button>

                  {openAccountMenu && (
                    <ul className="absolute right-0 top-11 z-20 w-40 rounded-md border border-zinc-200 bg-white shadow-md dark:border-zinc-700 dark:bg-zinc-800 dark:text-white">
                      <li>
                        <Link
                          to="/"
                          className="block px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700"
                        >
                          View website
                        </Link>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="block w-full px-3 py-2 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700"
                          onClick={handleLogout}
                        >
                          Log out
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </div>

              {/* Page content */}
              {activePage === "product-list" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <ProductList
                    products={products}
                    categories={categories}
                    loading={loading}
                    onRefresh={fetchProducts}
                  />
                </div>
              )}

              {activePage === "category-list" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <CategoryAdmin onRefresh={fetchCategories} />
                </div>
              )}

              {activePage === "hero-text" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <HeroTextAdmin />
                </div>
              )}

              {activePage === "ring-image" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <HeroImageAdmin />
                </div>
              )}

              {activePage === "cube" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <CubeAdmin />
                </div>
              )}

              {activePage === "service" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <ServiceAdmin />
                </div>
              )}

              {activePage === "contact" && (
                <div className="flex min-h-0 flex-1 flex-col p-2 md:p-3">
                  <ContactAdmin />
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AdminPage;
