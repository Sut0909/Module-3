import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./index.css";
import Navbar from "./components/Navbar";
import StarBackground from "./components/StarBackground";
import HeroText from "./components/HeroText";
import Cube from "./components/Cube";
import Contact from "./components/Contact";
import Service from "./components/Service";

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const location = useLocation();
  const navigate = useNavigate();

  // Navbar ကနေ navigate("/", { state: { scrollTo: "service" } }) ဆိုပြီး ပို့လာရင်
  // ဒီ component mount/update ဖြစ်ပြီးနောက်မှာ scroll ဆင်းပေးမယ်
  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    let attempts = 0;
    let lastTop = null;
    let stableCount = 0;
    const maxAttempts = 60; // 60 x 150ms = 9 စက္ကန့်အထိ ကြိုးစားမယ်

    // "element ရှိရင် scroll" ဆိုတာ မလုံလောက်ပါ — Cube/Service ထဲက ပုံများ
    // နောက်ကျမှ load ဖြစ်ပြီး layout shift ဖြစ်နေသေးရင် scroll target ရဲ့
    // position က ပြောင်းနေသေးတာဖြစ်တယ်။ ဒါကြောင့် position ကို 150ms ခြားပြီး
    // ဆက်တိုက်ချိန်ကြည့်မယ်၊ ၃ ကြိမ်ဆက်တိုက် မပြောင်းတော့မှ (layout stable
    // ဖြစ်ပြီလို့ ယူဆနိုင်မှ) scroll လုပ်မယ်
    const tryScroll = () => {
      const element = document.getElementById(targetId);
      attempts += 1;

      if (element) {
        const currentTop = element.getBoundingClientRect().top;

        if (lastTop !== null && Math.abs(currentTop - lastTop) < 2) {
          stableCount += 1;
        } else {
          stableCount = 0;
        }
        lastTop = currentTop;

        if (stableCount >= 3) {
          element.scrollIntoView({ behavior: "smooth" });
          // scroll တစ်ခါပြီးရင် state ကို ရှင်းလိုက်မယ် —
          // ဒါမှ နောက်ပြန်/ထပ်ပြန် navigate လုပ်တဲ့အခါ ဒီ scroll ထပ်ပြန်မဖြစ်တော့ဘူး
          navigate(location.pathname, { replace: true, state: {} });
          return;
        }
      }

      if (attempts < maxAttempts) {
        setTimeout(tryScroll, 150);
      }
    };

    tryScroll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  return (
    <main
      className="relative min-h-screen w-full transition-all duration-500 overflow-x-hidden
      /* ၁။ bg-fixed ထည့်လိုက်ရင် scroll ဆွဲလည်း gradient က screen အပြည့် ဖြစ်နေပါလိမ့်မယ် */
      bg-fixed 
      bg-gradient-to-br from-[#FBF3E3] via-green-200 to-[#f5d0a9] 
      
      /* Dark Mode Gradient */
      dark:from-[#0a0a0f] dark:via-[#1a1a28] dark:to-[#2a1f3d] 
      
      /* ၂။ Glow Effect ကို fixed ပြောင်းလိုက်ရင် scroll လုပ်လည်း အပေါ်မှာပဲ ငြိမ်နေမှာပါ */
      before:fixed before:inset-0 
      before:bg-[radial-gradient(circle_at_20%_30%,rgba(202,255,0,0.08),transparent_40%)] 
      before:opacity-50
      before:pointer-events-none"
    >
      {/* ၃။ Theme dark ဖြစ်တဲ့အခါမှ Star Background ကို ထည့်မယ် */}
      {theme === "dark" && <StarBackground />}

      {/* ၄။ Content Wrapper - z-index ပေးထားမှ button တွေ နှိပ်လို့ရပါမယ် */}
      <div className="relative z-10 w-full ">
        <Navbar theme={theme} setTheme={setTheme} />
        <div className="pt-24 md:pt-28 lg:pt-32">
          <HeroText />
        </div>

        <div className=" pt-20 md:pt-0">
          <Cube />
        </div>
        <div className="-mt-10 md:mt-10">
          <Service />
        </div>
        <Contact />
      </div>
    </main>
  );
};

export default App;
