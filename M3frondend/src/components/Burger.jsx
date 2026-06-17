// import React from "react";
// import { Link } from "react-router-dom";

// const MobileMenu = ({ isOpen, setIsOpen }) => {
//   if (!isOpen) return null;

//   return (
//     <div
//       className="md:hidden absolute top-[72px] right-3 w-45
//             bg-white/95 backdrop-blur-xl border border-white/10
//             rounded-2xl shadow-2xl p-4 z-50 dark:text-black"
//     >
//       <div className="mb-3 flex items-center gap-2 rounded-xl bg-zinc-100 px-3 py-2">
//         <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-500 text-black">
//           <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
//             <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4z" />
//           </svg>
//         </div>
//         <p className="text-xs font-semibold text-zinc-700">Welcome </p>
//       </div>

//       <ul className="flex flex-col gap-1">
//         <li>
//           <Link
//             to="/"
//             onClick={() => setIsOpen(false)}
//             className="block px-4 py-3 text-sm font-medium hover:text-white hover:bg-lime-500 rounded-xl transition-colors"
//           >
//             Home
//           </Link>
//         </li>
//         <li>
//           <Link
//             to="/products"
//             onClick={() => setIsOpen(false)}
//             className="block px-4 py-3 text-sm font-medium hover:text-white hover:bg-lime-500  rounded-xl transition-colors"
//           >
//             Products
//           </Link>
//         </li>
//         <li>
//           <Link
//             to="/admin"
//             onClick={() => setIsOpen(false)}
//             className="block px-4 py-3 text-sm font-medium hover:text-white hover:bg-lime-500 rounded-xl transition-colors"
//           >
//             Service
//           </Link>
//         </li>
//         <li>
//           <a
//             href="#tokens"
//             onClick={() => setIsOpen(false)}
//             className="block px-4 py-3 text-sm font-medium hover:text-white hover:bg-lime-500 rounded-xl transition-colors"
//           >
//             Contact
//           </a>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default MobileMenu;
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Burger = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  // Link တစ်ခုခုကို နှိပ်လိုက်ရင် Menu ပိတ်သွားစေဖို့နဲ့ Scroll လုပ်ဖို့ Function
  const handleLinkClick = (e, target, isScroll = false) => {
    setIsOpen(false); // Menu ကို ပိတ်လိုက်မယ်

    if (isScroll) {
      e.preventDefault();
      navigate("/", { state: { scrollTo: target } });
    }
  };

  return (
    <div
      className="md:hidden absolute top-[72px] right-6 w-48
            bg-white/90 dark:bg-black/90 backdrop-blur-xl 
            border border-zinc-200/50 dark:border-white/10 
            rounded-2xl shadow-2xl p-4 z-50 text-black dark:text-white"
    >
      {/* Welcome Section */}
      <div className="mb-3 flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-white/5 px-3 py-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-lime-400 text-black">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4z" />
          </svg>
        </div>
        <p className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-500 dark:text-lime-400">
          Welcome
        </p>
      </div>

      {/* Menu Links */}
      <ul className="flex flex-col gap-1 text-sm font-semibold uppercase tracking-wide">
        <li>
          <Link
            to="/"
            onClick={(e) => {
              handleLinkClick(e);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="block px-4 py-2.5 rounded-xl hover:text-black hover:bg-lime-400 dark:hover:text-black transition-colors"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/products"
            onClick={(e) => handleLinkClick(e)}
            className="block px-4 py-2.5 rounded-xl hover:text-black hover:bg-lime-400 dark:hover:text-black transition-colors"
          >
            Products
          </Link>
        </li>
        <li>
          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, "service", true)}
            className="block px-4 py-2.5 rounded-xl hover:text-black hover:bg-lime-400 dark:hover:text-black transition-colors"
          >
            Service
          </Link>
        </li>
        <li>
          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, "contact", true)}
            className="block px-4 py-2.5 rounded-xl hover:text-black hover:bg-lime-400 dark:hover:text-black transition-colors"
          >
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Burger;
