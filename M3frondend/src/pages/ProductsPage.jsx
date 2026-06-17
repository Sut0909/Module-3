import React, { useState } from "react";
import Navbar from "../components/Navbar";
import StarBackground from "../components/StarBackground";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-fixed bg-gradient-to-br from-[#FBF3E3] via-green-200 to-[#f5d0a9] transition-all duration-500 before:pointer-events-none before:fixed before:inset-0 before:bg-[radial-gradient(circle_at_20%_30%,rgba(202,255,0,0.08),transparent_40%)] before:opacity-50 dark:from-[#0a0a0f] dark:via-[#1a1a28] dark:to-[#2a1f3d]">
      {theme === "dark" && <StarBackground />}

      <div className="relative z-10 w-full">
        <Navbar theme={theme} setTheme={setTheme} />
        <ProductCard />
      </div>
    </main>
  );
};

export default ProductsPage;
