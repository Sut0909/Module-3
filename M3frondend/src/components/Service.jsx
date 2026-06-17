import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";

const FALLBACK_SERVICES = [
  {
    title: "UI/UX\nCreative Design",
    description:
      "Design systems and user journeys that feel intuitive, clean, and conversion-focused for your customers.",
    alignClass: "lg:pr-40",
    image:
      "https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=2071&auto=format&fit=crop",
    origin: "100% 100%",
  },
  {
    title: "Visual\nGraphic Design",
    description:
      "Memorable brand visuals and marketing creatives that keep your business identity clear across all channels.",
    alignClass: "lg:pl-40",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
    origin: "0% 100%",
  },
  {
    title: "Strategy &\nDigital Marketing",
    description:
      "Data-backed campaigns and content strategy to grow visibility, leads, and long-term customer value.",
    alignClass: "lg:pr-36",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop",
    origin: "100% 0%",
  },
  {
    title: "Effective\nBusiness Growth",
    description:
      "Execution support for scaling operations, improving sales funnels, and building sustainable growth systems.",
    alignClass: "lg:pl-40",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop",
    origin: "0% 0%",
  },
];

const Service = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [services, setServices] = useState(FALLBACK_SERVICES);

  useEffect(() => {
    fetch(`${API_BASE}/api/services/`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setServices(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="service"
      className="min-h-screen px-6 py-10 text-center xl:px-0"
    >
      <span className="mx-auto mb-2 flex max-w-lg items-center justify-center gap-2 text-lg capitalize text-gray-700 dark:text-gray-300">
        what we're offering
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="h-6 w-6 text-indigo-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
          />
        </svg>
      </span>

      <h1 className="mx-auto mb-16 max-w-3xl text-4xl font-semibold leading-snug text-black dark:text-white md:text-5xl xl:text-6xl">
        Services Built Specifically for your Business
      </h1>

      <div className="mx-auto grid max-w-5xl gap-5 text-left sm:grid-cols-2">
        {services.map((service, index) => (
          <article
            key={index}
            className="group relative overflow-hidden border border-gray-300/80 p-8 shadow-sm transition-all duration-500 hover:shadow-xl dark:border-white/20"
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            onTouchStart={() => setHoveredCard(index)}
            onTouchEnd={() => setHoveredCard(null)}
          >
            <div
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `linear-gradient(140deg, rgba(34,197,114,0.85), rgba(21,128,111,0.75)), url(${service.image})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                clipPath:
                  hoveredCard === index
                    ? `circle(150% at ${service.origin})`
                    : `circle(calc(6.25rem + 7.5vw) at ${service.origin})`,
                transition: "clip-path 0.6s ease",
              }}
            />
            <div className="relative z-10">
              <div className={`relative ${service.alignClass}`}>
                <h2 className="mb-4 whitespace-pre-line text-2xl font-semibold text-black transition-colors duration-500 group-hover:text-white dark:text-white xl:text-3xl">
                  {service.title}
                </h2>
                <p className="text-gray-700 transition-colors duration-500 group-hover:text-white dark:text-gray-300">
                  {service.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Service;
