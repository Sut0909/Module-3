import { useEffect, useMemo, useRef, useState } from "react";

const API_BASE = "http://localhost:8000";

const FALLBACK_IMAGES = [
  "https://assets.codepen.io/573855/demo-raw-01.webp",
  "https://assets.codepen.io/573855/demo-raw-02.webp",
  "https://assets.codepen.io/573855/demo-raw-03.webp",
  "https://assets.codepen.io/573855/demo-raw-04.webp",
  "https://assets.codepen.io/573855/demo-raw-05.webp",
  "https://assets.codepen.io/573855/demo-raw-06.webp",
];

const FALLBACK_scenes = [
  {
    id: "s0",
    tag: "Cube Gallery - Bad Art",
    title: "WORK\nAGAINST\nTHE MODEL",
    body: "What happens when you ask AI to do the opposite of what it was built for? Break proportion. Flip symmetry. Leave the mistakes in place. Scroll to find out.",
  },
  {
    id: "s1",
    tag: "01 - Art Rebellion",
    title: "FLIP\nTHE\nPROMPT",
    body: "A cow walking a monster instead of a monster walking a cow. That inversion is enough to break template thinking. The cape ends up on the wrong body.",
  },
  {
    id: "s2",
    tag: "02 - Moo Walk",
    title: "NEITHER\nLEADS",
    body: "Clashing colors. No balance. A dance with no choreography. When the model works against itself something more genuine surfaces.",
  },
  {
    id: "s3",
    tag: "03 - Bad Art",
    title: "REVERSE\nCREATIVITY",
    body: "AI is trained to polish and regularize. The harder direction is unlearning that. A television for a head is not an error. It is the point.",
  },
  {
    id: "s4",
    tag: "04 - No Rules",
    title: "NONSENSE\nAT THE\nCENTER",
    body: "Dada and the surrealists knew this. Put the absurd at the center and the edges stop pretending. Nine heads in the branches. The sun has a face and it approves.",
  },
  {
    id: "s5",
    tag: "05 - Super Monsters",
    title: "RAW\nNOT\nPOLISHED",
    body: "Forward creativity takes a sketch and makes it real. This goes the other way. Imperfection left in place is closer to something honest.",
  },
];

const FACE_NAMES = [
  "DESCENT",
  "REBELLION",
  "MOO WALK",
  "BAD ART",
  "NO RULES",
  "SUPER",
];
const FACE_ORDER = ["top", "front", "right", "back", "left", "bottom"];
const STOPS = [
  { rx: 90, ry: 0 },
  { rx: 0, ry: 0 },
  { rx: 0, ry: -90 },
  { rx: 0, ry: -180 },
  { rx: 0, ry: -270 },
  { rx: -90, ry: -360 },
];

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

export default function Cube() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isInCubeSection, setIsInCubeSection] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [imageSrcs, setImageSrcs] = useState(FALLBACK_IMAGES);
  const [scenes, setscenes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch images
    fetch(`${API_BASE}/api/cube/images/`)
      .then((r) => r.json())
      .then((data) => {
        const sorted = data.sort((a, b) => a.slot - b.slot);
        const urls = sorted.map((item) => item.image).filter(Boolean);
        if (urls.length > 0) setImageSrcs(urls);
      })
      .catch(() => {});

    // Fetch scenes
    fetch(`${API_BASE}/api/cube/scenes/`)
      .then((r) => r.json())
      .then((data) => {
        if (data.length > 0) {
          const sorted = data
            .sort((a, b) => a.slot - b.slot)
            .map((s) => ({
              id: `s${s.slot}`,
              tag: s.tag,
              title: s.title,
              body: s.body,
            }));
          setscenes(sorted);
        } else {
          setscenes(FALLBACK_scenes);
        }
      })
      .catch(() => {
        setscenes(FALLBACK_scenes);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const sectionHeight = sectionRef.current.offsetHeight;
      const start = sectionTop;
      const end = sectionTop + sectionHeight - window.innerHeight;
      const max = Math.max(1, end - start);
      const p = Math.max(0, Math.min(1, (window.scrollY - start) / max));
      setProgress(p);

      // Show cube only while the cube storyline cards are on screen.
      const lastScene = sectionRef.current.querySelector("#s5");
      const lastSceneBottom = lastScene
        ? window.scrollY + lastScene.getBoundingClientRect().bottom
        : sectionTop + sectionHeight;

      const showStart = sectionTop - window.innerHeight * 0.12;
      const showEnd = lastSceneBottom - window.innerHeight * 0.92;
      const y = window.scrollY;
      setIsInCubeSection(y >= showStart && y <= showEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const activeScene = Math.min(
    scenes.length - 1,
    Math.floor(progress * (scenes.length - 1) + 0.0001),
  );
  const percent = Math.round(progress * 100);

  const cubeTransform = useMemo(() => {
    const t = progress * (STOPS.length - 1);
    const i = Math.min(Math.floor(t), STOPS.length - 2);
    const f = easeInOut(t - i);
    const a = STOPS[i];
    const b = STOPS[i + 1];
    const rx = a.rx + (b.rx - a.rx) * f;
    const ry = a.ry + (b.ry - a.ry) * f;
    return `rotateX(${rx}deg) rotateY(${ry}deg)`;
  }, [progress]);

  const cubeSize = isMobile ? "250px" : "360px";
  const faceTransformMap = {
    front: `translateZ(calc(${cubeSize} / 2))`,
    back: `rotateY(180deg) translateZ(calc(${cubeSize} / 2))`,
    right: `rotateY(90deg) translateZ(calc(${cubeSize} / 2))`,
    left: `rotateY(-90deg) translateZ(calc(${cubeSize} / 2))`,
    top: `rotateX(-90deg) translateZ(calc(${cubeSize} / 2))`,
    bottom: `rotateX(90deg) translateZ(calc(${cubeSize} / 2))`,
  };

  const titleWithBreaks = (title) =>
    title.split("\n").map((line, idx) => (
      <span key={`${line}-${idx}`} className="block">
        {line}
      </span>
    ));

  const scrollToScene = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // loading ဆိုရင် null ပြ
  if (loading) return null;

  return (
    <section ref={sectionRef} className="relative z-10 mt-0 w-full md:-mt-23">
      <div
        className={`pointer-events-none fixed inset-0 z-10 flex items-center justify-center [perspective:1100px] transition-opacity duration-300 ${
          isInCubeSection ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className="relative translate-y-24 md:translate-y-20 [transform-style:preserve-3d] will-change-transform"
          style={{
            width: cubeSize,
            height: cubeSize,
            transform: cubeTransform,
          }}
        >
          {FACE_ORDER.map((face, idx) => (
            <div
              key={face}
              className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
              style={{
                transform: faceTransformMap[face],
              }}
            >
              <img
                src={imageSrcs[idx]}
                alt={face}
                className="h-full w-full object-container"
              />
              <span className="absolute bottom-3 left-3 text-sm tracking-[0.2em] text-white/20 md:text-lg">
                {face.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`fixed right-6 top-24 z-20 text-right text-[10px] uppercase tracking-[0.2em] text-[#8a7b6e] transition-opacity duration-300 ${
          isInCubeSection ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div>{String(percent).padStart(3, "0")}%</div>
        <div className="ml-auto mt-2 h-px w-24 bg-[#8a7b6e]/70">
          <div className="h-px bg-[#d4a84b]" style={{ width: `${percent}%` }} />
        </div>
        <div className="mt-2 text-[#d4a84b]">{FACE_NAMES[activeScene]}</div>
      </div>

      <div
        className={`fixed left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-300 md:flex ${
          isInCubeSection ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {scenes.map((scene, idx) => (
          <button
            key={scene.id}
            type="button"
            onClick={() => scrollToScene(scene.id)}
            className={`h-1.5 w-1.5 rounded-full transition ${idx === activeScene ? "scale-[1.8] bg-[#d4a84b]" : "bg-[#8a7b6e]"}`}
            aria-label={`Go to ${scene.id}`}
          />
        ))}
      </div>

      <div
        className={`pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 text-center transition-opacity duration-300 ${
          isInCubeSection ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="text-[10px] uppercase tracking-[0.28em] text-[#d4a84b]">
          {String(activeScene + 1).padStart(2, "0")}
        </div>
        <div className="text-2xl tracking-[0.12em] text-[#8a7b6e]/70 md:text-4xl">
          {FACE_NAMES[activeScene]}
        </div>
      </div>

      <div className="relative z-30">
        {scenes.map((scene, idx) => (
          <section
            id={scene.id}
            key={scene.id}
            className={`flex ${idx === 0 ? "min-h-[78vh] md:min-h-screen" : "min-h-[92vh] md:min-h-screen"} items-start md:items-center px-5 py-10 md:px-20 md:py-16 ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
          >
            <article
              className={`relative z-40 w-full max-w-[420px] -translate-y-4 rounded-md bg-transparent p-3 backdrop-blur-0 md:translate-y-14 md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-0 ${idx % 2 ? "text-right" : "text-left"}`}
            >
              <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#d4a84b]">
                {scene.tag}
              </p>
              <h3 className="text-4xl font-bold uppercase leading-[0.9] text-[#1f1f1f] dark:text-[#ede8df] md:text-5xl">
                {titleWithBreaks(scene.title)}
              </h3>
              <p className="mt-5 text-sm leading-7 text-[#2b2b2b]/80 dark:text-[#ede8df]/70">
                {scene.body}
              </p>
              <div
                className={`mt-6 flex gap-3 ${idx % 2 ? "justify-end" : "justify-start"}`}
              >
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={() => scrollToScene(`s${idx - 1}`)}
                    className="border border-[#8a7b6e]/80 px-4 py-2 text-[11px] uppercase tracking-[0.18em] dark:text-white"
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    scrollToScene(`s${idx === scenes.length - 1 ? 0 : idx + 1}`)
                  }
                  className="border border-[#d4a84b] px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#d4a84b] hover:bg-[#d4a84b] hover:text-[#1c1814]"
                >
                  {idx === scenes.length - 1 ? "Begin Again" : "Turn"}
                </button>
              </div>
            </article>
          </section>
        ))}
      </div>
    </section>
  );
}
