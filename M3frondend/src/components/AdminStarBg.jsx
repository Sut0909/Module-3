import React, { useEffect, useRef } from "react";

const AdminStarBg = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const count = 80;

    for (let i = 0; i < count; i++) {
      const s = document.createElement("div");
      s.className = "star";
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const isStatic = Math.random() < 0.3;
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
    }

    return () => {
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

export default AdminStarBg;
