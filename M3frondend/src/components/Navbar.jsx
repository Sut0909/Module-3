import React from "react";
import { useState } from "react";
import DarkLight from "./DarkLight";
import Burger from "./Burger";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ theme, setTheme }) => {
  const [lang, setLang] = useState("EN");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center backdrop-blur-md bg-black/10 border-b border-white/10 ">
      <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 font-mono font-bold text-lg tracking-wide dark:text-white"
        >
          <span className="w-8 h-8 bg-lime-400 rounded flex items-center justify-center">
            <svg viewBox="0 0 18 18" className="w-4 h-4">
              <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" fill="#0A0A0F" />
              <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#CAFF00" />
            </svg>
          </span>
          S-One
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
          <li>
            <Link
              to="/"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-4 py-2 rounded-full hover:text-white hover:bg-lime-500 dark:text-white"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="px-4 py-2 rounded-full hover:text-white hover:bg-lime-500 dark:text-white"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/", { state: { scrollTo: "service" } });
              }}
              className="px-4 py-2 rounded-full hover:text-white hover:bg-lime-500 dark:text-white"
            >
              Service
            </Link>
          </li>
          <li>
            <Link
              to="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/", { state: { scrollTo: "contact" } });
              }}
              className="px-4 py-2 rounded-full hover:text-white hover:bg-lime-500 dark:text-white"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Buttons */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4">
            {/*  Search Bar */}
            <div className="hidden lg:flex items-center relative">
              <input
                type="text"
                placeholder="Search..."
                className="bg-white/80 border border-lime-600 rounded-full py-1.5 px-4 pl-10 text-sm focus:outline-none focus:border-lime-600/50 w-48 transition-all focus:w-64"
              />
              <svg
                className="w-4 h-4 absolute left-3.5 text-lime-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Language */}
            <div className="flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-lime-400">
              <button
                onClick={() => setLang("EN")}
                className={`px-2 py-1 text-[10px] font-semibold rounded-full transition-all
              ${
                lang === "EN"
                  ? "bg-lime-500 text-black shadow"
                  : "text-gray-300 hover:text-white"
              }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("MM")}
                className={`px-2 py-1 text-[10px] font-semibold rounded-full transition-all
              ${
                lang === "MM"
                  ? "bg-lime-500 text-black shadow"
                  : "text-gray-300 hover:text-white"
              }`}
              >
                MM
              </button>
            </div>

            <DarkLight theme={theme} setTheme={setTheme} />

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
              {isOpen ? (
                <span className="text-2xl font-light  dark:text-white ">✕</span>
              ) : (
                <span className="text-3xl dark:text-white">☰</span>
              )}
            </button>
            <Burger isOpen={isOpen} setIsOpen={setIsOpen} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
