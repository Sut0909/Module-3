import React, { useState, useEffect } from "react";
import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";
import HeroImageRing from "./HeroImageRing";

const API_BASE = "http://localhost:8000";

const HeroText = () => {
  const [heroData, setHeroData] = useState({
    greeting: "Hi I'm Ali",
    subtitle: "A Developer Dedicated to Crafting",
    flip_words: "Secure,Modern,Scalable",
    footer_text: "Web Solutions",
  });

  useEffect(() => {
    const fetchHeroText = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/hero-text/`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (data.greeting) setHeroData(data);
      } catch {
        console.error("Failed to load hero text");
      }
    };
    fetchHeroText();
  }, []);

  const words = heroData.flip_words
    .split(",")
    .map((w) => w.trim())
    .filter(Boolean);

  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div
      id="home"
      className="z-20 mt-10 grid scroll-mt-[88px] items-center gap-8 px-5 text-center md:mt-16 md:grid-cols-2 md:px-10 lg:px-16"
    >
      <div className="flex flex-col text-center md:text-left c-space">
        <motion.p
          className="text-4xl font-medium text-black dark:text-white"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          {heroData.greeting}
        </motion.p>

        <motion.p
          className="text-5xl font-medium text-black dark:text-neutral-300 md:text-4xl"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
        >
          {heroData.subtitle}
        </motion.p>

        <div className="w-full p-0 dark:text-neutral-300">
          <motion.div
            className="text-4xl font-medium text-black dark:text-white"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 2 }}
          >
            <FlipWords
              words={words}
              className="font-black text-7xl text-black dark:text-white md:text-8xl"
            />
          </motion.div>
        </div>

        <motion.p
          className="w-full text-4xl font-medium text-black dark:text-neutral-300"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 2.5 }}
        >
          {heroData.footer_text}
        </motion.p>
        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 3 }}
          className="mt-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#557daa] to-[#6a9fd8] px-7 py-3 text-base font-bold text-white shadow-lg shadow-[#557daa]/30 transition-all duration-300 hover:scale-105 hover:shadow-[#557daa]/50 hover:shadow-xl"
          >
            <span>Let's Go Together</span>
            <span className="text-lg">→</span>
          </a>
        </motion.div>
      </div>

      <div className="flex w-full justify-center md:justify-end">
        <HeroImageRing />
      </div>
    </div>
  );
};

export default HeroText;
