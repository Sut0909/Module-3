import React, { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

const StarBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const count = 80;
    const starsData = [];

    for (let i = 0; i < count; i++) {
      const s = document.createElement("div");
      s.className = "star";
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const isStatic = Math.random() < 0.3;
      const z = isStatic ? 0 : 0.2 + Math.random() * 0.6;
      const size = isStatic ? 1 + Math.random() : 1 + Math.random() * 2;

      Object.assign(s.style, {
        position: "absolute",
        background: "white",
        borderRadius: "50%",
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        opacity: "0.8",
        animation: `twinkle ${2 + Math.random() * 4}s infinite ease-in-out`,
        animationDelay: `${Math.random() * 5}s`,
        willChange: "transform, opacity",
      });

      container.appendChild(s);
      starsData.push({ el: s, initialY: y, speed: z });
    }

    lenis.on("scroll", ({ scroll, velocity }) => {
      const stretch = Math.max(1, Math.min(1 + Math.abs(velocity) * 0.15, 4));
      starsData.forEach((star) => {
        if (star.speed === 0) return;
        let pos = (star.initialY - scroll * star.speed * 0.05) % 100;
        if (pos < 0) pos += 100;
        star.el.style.top = `${pos}%`;
        star.el.style.transform = `scaleY(${stretch})`;
      });
    });

    return () => {
      lenis.destroy();
      container.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    />
  );
};

export default StarBackground;
