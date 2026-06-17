// import React, { useState, useRef } from "react";

// const INIT_IMAGES = [
//   "https://assets.codepen.io/573855/demo-raw-01.webp",
//   "https://assets.codepen.io/573855/demo-raw-02.webp",
//   "https://assets.codepen.io/573855/demo-raw-03.webp",
//   "https://assets.codepen.io/573855/demo-raw-04.webp",
//   "https://assets.codepen.io/573855/demo-raw-05.webp",
//   "https://assets.codepen.io/573855/demo-raw-06.webp",
// ];

// const INIT_SCENES = [
//   {
//     id: "s0",
//     tag: "Cube Gallery - Bad Art",
//     title: "WORK\nAGAINST\nTHE MODEL",
//     body: "What happens when you ask AI to do the opposite of what it was built for? Break proportion. Flip symmetry. Leave the mistakes in place.",
//   },
//   {
//     id: "s1",
//     tag: "01 - Art Rebellion",
//     title: "FLIP\nTHE\nPROMPT",
//     body: "A cow walking a monster instead of a monster walking a cow. That inversion is enough to break template thinking.",
//   },
//   {
//     id: "s2",
//     tag: "02 - Moo Walk",
//     title: "NEITHER\nLEADS",
//     body: "Clashing colors. No balance. A dance with no choreography.",
//   },
//   {
//     id: "s3",
//     tag: "03 - Bad Art",
//     title: "REVERSE\nCREATIVITY",
//     body: "AI is trained to polish and regularize. The harder direction is unlearning that.",
//   },
//   {
//     id: "s4",
//     tag: "04 - No Rules",
//     title: "NONSENSE\nAT THE\nCENTER",
//     body: "Dada and the surrealists knew this. Put the absurd at the center and the edges stop pretending.",
//   },
//   {
//     id: "s5",
//     tag: "05 - Super Monsters",
//     title: "RAW\nNOT\nPOLISHED",
//     body: "Forward creativity takes a sketch and makes it real. This goes the other way.",
//   },
// ];

// const FACE_LABELS = ["Top", "Front", "Right", "Back", "Left", "Bottom"];

// function Toast({ toast }) {
//   if (!toast) return null;
//   return (
//     <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 pointer-events-none">
//       <div
//         className={[
//           "px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap",
//           toast.type === "success"
//             ? "bg-lime-500 text-black"
//             : toast.type === "error"
//               ? "bg-rose-600 text-white"
//               : "bg-zinc-800 text-white dark:bg-zinc-100 dark:text-black",
//         ].join(" ")}
//       >
//         {toast.msg}
//       </div>
//     </div>
//   );
// }

// function ConfirmModal({ msg, onConfirm, onCancel }) {
//   return (
//     <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
//       <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
//         <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/40 text-xl">
//           ⚠️
//         </div>
//         <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 mb-5">
//           {msg}
//         </p>
//         <div className="flex gap-2">
//           <button
//             onClick={onCancel}
//             className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onConfirm}
//             className="flex-1 rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500"
//           >
//             Confirm
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function TabBtn({ active, onClick, children }) {
//   return (
//     <button
//       onClick={onClick}
//       className={[
//         "px-4 py-2 text-sm font-semibold rounded-lg transition-all",
//         active
//           ? "bg-[#557daa] text-white shadow"
//           : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100",
//       ].join(" ")}
//     >
//       {children}
//     </button>
//   );
// }

// function SceneCard({ scene, idx, onChange, onReset }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 overflow-hidden">
//       <button
//         onClick={() =>
//           setOpen(function (o) {
//             return !o;
//           })
//         }
//         className="flex w-full items-center justify-between px-4 py-3 text-left"
//       >
//         <div className="flex items-center gap-3">
//           <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#557daa]/10 text-xs font-bold text-[#557daa] dark:bg-[#557daa]/20">
//             {idx}
//           </span>
//           <div>
//             <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-tight">
//               {scene.tag}
//             </p>
//             <p className="text-xs text-zinc-400 font-mono truncate max-w-[200px]">
//               {scene.title.replace(/\n/g, " / ")}
//             </p>
//           </div>
//         </div>
//         <span className="text-zinc-400 text-sm">{open ? "▲" : "▼"}</span>
//       </button>
//       {open && (
//         <div className="border-t border-zinc-200 dark:border-zinc-700 px-4 py-4 space-y-3">
//           <div>
//             <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
//               Tag
//             </label>
//             <input
//               value={scene.tag}
//               onChange={function (e) {
//                 onChange(idx - 1, "tag", e.target.value);
//               }}
//               className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
//               Title{" "}
//               <span className="normal-case font-normal text-zinc-400">
//                 (use \n for line break)
//               </span>
//             </label>
//             <input
//               value={scene.title}
//               onChange={function (e) {
//                 onChange(idx - 1, "title", e.target.value);
//               }}
//               className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm font-mono outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
//               Body
//             </label>
//             <textarea
//               value={scene.body}
//               onChange={function (e) {
//                 onChange(idx - 1, "body", e.target.value);
//               }}
//               rows={3}
//               className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 resize-none"
//             />
//           </div>
//           <div className="flex justify-end">
//             <button
//               onClick={function () {
//                 onReset(idx - 1);
//               }}
//               className="text-xs text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
//             >
//               Reset to default
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function ImageSlot({ idx, src, onFile, onDelete }) {
//   var inputRef = useRef(null);
//   function handleFile(file) {
//     if (!file || !file.type.startsWith("image/")) return;
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Max 5MB");
//       return;
//     }
//     var reader = new FileReader();
//     reader.onload = function (e) {
//       onFile(idx, e.target.result);
//     };
//     reader.readAsDataURL(file);
//   }
//   return (
//     <div className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 overflow-hidden">
//       <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-200 dark:border-zinc-700">
//         <div className="flex items-center gap-2">
//           <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#557daa]/10 text-xs font-bold text-[#557daa]">
//             {idx + 1}
//           </span>
//           <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
//             {FACE_LABELS[idx]} face
//           </span>
//         </div>
//         <button
//           onClick={function () {
//             onDelete(idx);
//           }}
//           className="text-xs text-zinc-400 hover:text-rose-500 transition-colors"
//           title="Remove"
//         >
//           🗑
//         </button>
//       </div>
//       <div
//         className="relative h-28 w-full cursor-pointer group"
//         onClick={function () {
//           inputRef.current.click();
//         }}
//         onDragOver={function (e) {
//           e.preventDefault();
//         }}
//         onDrop={function (e) {
//           e.preventDefault();
//           handleFile(e.dataTransfer.files[0]);
//         }}
//       >
//         {src ? (
//           <>
//             <img
//               src={src}
//               alt={"Face " + (idx + 1)}
//               className="h-full w-full object-cover"
//             />
//             <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all">
//               <span className="opacity-0 group-hover:opacity-100 text-white text-xs font-semibold">
//                 Click to replace
//               </span>
//             </div>
//           </>
//         ) : (
//           <div className="flex h-full flex-col items-center justify-center gap-1 text-zinc-400">
//             <span className="text-2xl">📁</span>
//             <span className="text-xs">Click or drop image</span>
//           </div>
//         )}
//         <input
//           ref={inputRef}
//           type="file"
//           accept="image/*"
//           className="hidden"
//           onChange={function (e) {
//             handleFile(e.target.files[0]);
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// export default function CubeAdmin() {
//   var [tab, setTab] = useState("scenes");
//   var [scenes, setScenes] = useState(
//     INIT_SCENES.map(function (s) {
//       return Object.assign({}, s);
//     }),
//   );
//   var [images, setImages] = useState(INIT_IMAGES.slice());
//   var [toast, setToast] = useState(null);
//   var [confirm, setConfirm] = useState(null);
//   var [saving, setSaving] = useState(false);

//   function showToast(msg, type) {
//     setToast({ msg: msg, type: type || "success" });
//     setTimeout(function () {
//       setToast(null);
//     }, 2500);
//   }

//   function handleSceneChange(idx, field, val) {
//     setScenes(function (prev) {
//       return prev.map(function (s, i) {
//         return i === idx ? Object.assign({}, s, { [field]: val }) : s;
//       });
//     });
//   }

//   function handleSceneReset(idx) {
//     setConfirm({
//       msg: "Scene " + (idx + 1) + " will be reset to default.",
//       onConfirm: function () {
//         setScenes(function (prev) {
//           return prev.map(function (s, i) {
//             return i === idx ? Object.assign({}, INIT_SCENES[idx]) : s;
//           });
//         });
//         setConfirm(null);
//         showToast("Scene reset");
//       },
//     });
//   }

//   function handleSave() {
//     setSaving(true);
//     setTimeout(function () {
//       setSaving(false);
//       showToast("Saved successfully");
//       // Django API:
//       // fetch("/api/cube/scenes/update/", { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ scenes }) })
//       // fetch("/api/cube/images/update/", { method:"PATCH", body: formData })
//     }, 600);
//   }

//   function handleImageFile(idx, dataUrl) {
//     setImages(function (prev) {
//       return prev.map(function (s, i) {
//         return i === idx ? dataUrl : s;
//       });
//     });
//     showToast("Face " + (idx + 1) + " image updated");
//   }

//   function handleImageDelete(idx) {
//     setConfirm({
//       msg:
//         "Face " +
//         (idx + 1) +
//         " (" +
//         FACE_LABELS[idx] +
//         ") image will be removed.",
//       onConfirm: function () {
//         setImages(function (prev) {
//           return prev.map(function (s, i) {
//             return i === idx ? "" : s;
//           });
//         });
//         setConfirm(null);
//         showToast("Face " + (idx + 1) + " deleted", "error");
//       },
//     });
//   }

//   return (
//     <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white shadow dark:border-zinc-700 dark:bg-zinc-900">
//       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-700">
//         <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
//           Cube Admin
//           <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
//             6 faces · 6 scenes
//           </span>
//         </h2>
//         <button
//           onClick={handleSave}
//           disabled={saving}
//           className="rounded-lg bg-lime-500 px-4 py-2 text-sm font-bold text-black hover:bg-lime-400 disabled:opacity-40"
//         >
//           {saving ? "Saving..." : "Save Changes"}
//         </button>
//       </div>

//       <div className="flex gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
//         <TabBtn
//           active={tab === "scenes"}
//           onClick={function () {
//             setTab("scenes");
//           }}
//         >
//           Scenes ({scenes.length})
//         </TabBtn>
//         <TabBtn
//           active={tab === "images"}
//           onClick={function () {
//             setTab("images");
//           }}
//         >
//           Face Images ({images.filter(Boolean).length}/6)
//         </TabBtn>
//       </div>

//       <div className="flex-1 overflow-y-auto px-4 py-4">
//         {tab === "scenes" && (
//           <div className="space-y-3">
//             {scenes.map(function (scene, i) {
//               return (
//                 <SceneCard
//                   key={scene.id}
//                   scene={scene}
//                   idx={i + 1}
//                   onChange={handleSceneChange}
//                   onReset={handleSceneReset}
//                 />
//               );
//             })}
//           </div>
//         )}
//         {tab === "images" && (
//           <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
//             {images.map(function (src, idx) {
//               return (
//                 <ImageSlot
//                   key={idx}
//                   idx={idx}
//                   src={src}
//                   onFile={handleImageFile}
//                   onDelete={handleImageDelete}
//                 />
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {confirm && (
//         <ConfirmModal
//           msg={confirm.msg}
//           onConfirm={confirm.onConfirm}
//           onCancel={function () {
//             setConfirm(null);
//           }}
//         />
//       )}
//       <Toast toast={toast} />
//     </div>
//   );
// }

import React, { useState, useRef } from "react";

const INIT_IMAGES = [
  "https://assets.codepen.io/573855/demo-raw-01.webp",
  "https://assets.codepen.io/573855/demo-raw-02.webp",
  "https://assets.codepen.io/573855/demo-raw-03.webp",
  "https://assets.codepen.io/573855/demo-raw-04.webp",
  "https://assets.codepen.io/573855/demo-raw-05.webp",
  "https://assets.codepen.io/573855/demo-raw-06.webp",
];

const INIT_SCENES = [
  {
    id: "s0",
    tag: "Cube Gallery - Bad Art",
    title: "WORK\nAGAINST\nTHE MODEL",
    body: "What happens when you ask AI to do the opposite of what it was built for? Break proportion. Flip symmetry. Leave the mistakes in place.",
  },
  {
    id: "s1",
    tag: "01 - Art Rebellion",
    title: "FLIP\nTHE\nPROMPT",
    body: "A cow walking a monster instead of a monster walking a cow. That inversion is enough to break template thinking.",
  },
  {
    id: "s2",
    tag: "02 - Moo Walk",
    title: "NEITHER\nLEADS",
    body: "Clashing colors. No balance. A dance with no choreography.",
  },
  {
    id: "s3",
    tag: "03 - Bad Art",
    title: "REVERSE\nCREATIVITY",
    body: "AI is trained to polish and regularize. The harder direction is unlearning that.",
  },
  {
    id: "s4",
    tag: "04 - No Rules",
    title: "NONSENSE\nAT THE\nCENTER",
    body: "Dada and the surrealists knew this. Put the absurd at the center and the edges stop pretending.",
  },
  {
    id: "s5",
    tag: "05 - Super Monsters",
    title: "RAW\nNOT\nPOLISHED",
    body: "Forward creativity takes a sketch and makes it real. This goes the other way.",
  },
];

const FACE_LABELS = ["Top", "Front", "Right", "Back", "Left", "Bottom"];

const API_BASE = "http://localhost:8000";

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 pointer-events-none">
      <div
        className={[
          "px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap",
          toast.type === "success"
            ? "bg-lime-500 text-black"
            : toast.type === "error"
              ? "bg-rose-600 text-white"
              : "bg-zinc-800 text-white dark:bg-zinc-100 dark:text-black",
        ].join(" ")}
      >
        {toast.msg}
      </div>
    </div>
  );
}

function ConfirmModal({ msg, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/40 text-xl">
          ⚠️
        </div>
        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 mb-5">
          {msg}
        </p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-4 py-2 text-sm font-semibold rounded-lg transition-all",
        active
          ? "bg-[#557daa] text-white shadow"
          : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function SceneCard({ scene, idx, onChange, onReset }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 overflow-hidden">
      <button
        onClick={() =>
          setOpen(function (o) {
            return !o;
          })
        }
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#557daa]/10 text-xs font-bold text-[#557daa] dark:bg-[#557daa]/20">
            {idx}
          </span>
          <div>
            <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-tight">
              {scene.tag}
            </p>
            <p className="text-xs text-zinc-400 font-mono truncate max-w-[200px]">
              {scene.title.replace(/\n/g, " / ")}
            </p>
          </div>
        </div>
        <span className="text-zinc-400 text-sm">{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="border-t border-zinc-200 dark:border-zinc-700 px-4 py-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
              Tag
            </label>
            <input
              value={scene.tag}
              onChange={function (e) {
                onChange(idx - 1, "tag", e.target.value);
              }}
              className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
              Title{" "}
              <span className="normal-case font-normal text-zinc-400">
                (use \n for line break)
              </span>
            </label>
            <input
              value={scene.title.replace(/\n/g, "\\n")}
              onChange={function (e) {
                onChange(
                  idx - 1,
                  "title",
                  e.target.value.replace(/\\n/g, "\n"),
                );
              }}
              className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm font-mono outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
              Body
            </label>
            <textarea
              value={scene.body}
              onChange={function (e) {
                onChange(idx - 1, "body", e.target.value);
              }}
              rows={3}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-lime-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 resize-none"
            />
          </div>
          <div className="flex justify-end">
            <button
              onClick={function () {
                onReset(idx - 1);
              }}
              className="text-xs text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
            >
              Reset to default
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Image Slot — file upload ──────────────────────────────────────────────────
function ImageSlot({ idx, src, uploading, onFile, onDelete }) {
  var inputRef = useRef(null);

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Max 5MB");
      return;
    }
    onFile(idx, file);
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-200 dark:border-zinc-700">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#557daa]/10 text-xs font-bold text-[#557daa]">
            {idx + 1}
          </span>
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            {FACE_LABELS[idx]} face
          </span>
        </div>
        {src && (
          <button
            onClick={function () {
              onDelete(idx);
            }}
            className="text-xs text-zinc-400 hover:text-rose-500 transition-colors"
            title="Remove"
          >
            🗑
          </button>
        )}
      </div>

      <div
        className="relative h-28 w-full cursor-pointer group"
        onClick={function () {
          if (!uploading) inputRef.current.click();
        }}
        onDragOver={function (e) {
          e.preventDefault();
        }}
        onDrop={function (e) {
          e.preventDefault();
          handleFile(e.dataTransfer.files[0]);
        }}
      >
        {uploading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-6 w-6 rounded-full border-2 border-[#557daa] border-t-transparent animate-spin" />
          </div>
        ) : src ? (
          <>
            <img
              src={src}
              alt={"Face " + (idx + 1)}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/50 transition-all">
              <span className="opacity-0 group-hover:opacity-100 text-white text-xs font-semibold bg-black/60 px-2 py-1 rounded">
                Click to replace
              </span>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-zinc-400 border-2 border-dashed border-zinc-300 dark:border-zinc-600 m-2 rounded-lg hover:border-[#557daa] transition-colors">
            <span className="text-2xl">📁</span>
            <span className="text-xs text-center px-2">
              Click or drag & drop
            </span>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={function (e) {
            handleFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function CubeAdmin() {
  var [tab, setTab] = useState("scenes");
  var [scenes, setScenes] = useState(
    INIT_SCENES.map(function (s) {
      return Object.assign({}, s);
    }),
  );
  var [images, setImages] = useState(INIT_IMAGES.slice());
  var [uploading, setUploading] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  var [toast, setToast] = useState(null);
  var [confirm, setConfirm] = useState(null);
  var [saving, setSaving] = useState(false);

  React.useEffect(function () {
    // Scenes
    fetch(API_BASE + "/api/cube/scenes/")
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        if (data && data.length) {
          setScenes(
            data.map(function (s) {
              return { id: "s" + s.slot, ...s };
            }),
          );
        }
      })
      .catch(function () {
        console.warn("Scenes load failed, using defaults.");
      });

    // Images
    fetch(API_BASE + "/api/cube/images/")
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        if (data && data.length) {
          var imgs = ["", "", "", "", "", ""];
          data.forEach(function (img) {
            imgs[img.slot] = img.image || "";
          });
          setImages(imgs);
        }
      })
      .catch(function () {
        console.warn("Images load failed, using defaults.");
      });
  }, []);

  function showToast(msg, type) {
    setToast({ msg: msg, type: type || "success" });
    setTimeout(function () {
      setToast(null);
    }, 2500);
  }

  function handleSceneChange(idx, field, val) {
    setScenes(function (prev) {
      return prev.map(function (s, i) {
        return i === idx ? Object.assign({}, s, { [field]: val }) : s;
      });
    });
  }

  function handleSceneReset(idx) {
    setConfirm({
      msg: "Scene " + (idx + 1) + " will be reset to default.",
      onConfirm: function () {
        setScenes(function (prev) {
          return prev.map(function (s, i) {
            return i === idx ? Object.assign({}, INIT_SCENES[idx]) : s;
          });
        });
        setConfirm(null);
        showToast("Scene reset");
      },
    });
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/cube/scenes/update/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenes: scenes.map((s, i) => ({
            slot: i,
            tag: s.tag,
            title: s.title,
            body: s.body,
          })),
        }),
      });
      if (!res.ok) throw new Error();
      showToast("Saved successfully");
    } catch {
      showToast("Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  // ── file upload → Django ──────────────────────────────────────────────────
  function handleImageFile(idx, file) {
    // 1. preview ချက်ချင်းပြပါ
    var reader = new FileReader();
    reader.onload = function (e) {
      setImages(function (prev) {
        return prev.map(function (s, i) {
          return i === idx ? e.target.result : s;
        });
      });
    };
    reader.readAsDataURL(file);

    // 2. Django API upload
    setUploading(function (prev) {
      return prev.map(function (v, i) {
        return i === idx ? true : v;
      });
    });

    var fd = new FormData();
    fd.append("image", file);
    fd.append("slot", idx);

    fetch(API_BASE + "/api/cube/images/upload/", { method: "POST", body: fd })
      .then(function (r) {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(function (data) {
        var url = data.image || data.url || "";
        if (url && !url.startsWith("http")) url = API_BASE + url;
        setImages(function (prev) {
          return prev.map(function (s, i) {
            return i === idx ? url : s;
          });
        });
        showToast("Face " + (idx + 1) + " uploaded");
      })
      .catch(function () {
        showToast("Upload failed", "error");
      })
      .finally(function () {
        setUploading(function (prev) {
          return prev.map(function (v, i) {
            return i === idx ? false : v;
          });
        });
      });
  }

  function handleImageDelete(idx) {
    setConfirm({
      msg:
        "Face " +
        (idx + 1) +
        " (" +
        FACE_LABELS[idx] +
        ") image will be removed.",
      onConfirm: function () {
        fetch(API_BASE + "/api/cube/images/delete/" + idx + "/", {
          method: "DELETE",
        })
          .then(function (r) {
            if (!r.ok) throw new Error();
          })
          .then(function () {
            setImages(function (prev) {
              return prev.map(function (s, i) {
                return i === idx ? "" : s;
              });
            });
            showToast("Face " + (idx + 1) + " deleted", "error");
          })
          .catch(function () {
            showToast("Delete failed", "error");
          });
        setConfirm(null);
      },
    });
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-zinc-200 bg-white shadow dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-700">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          Cube Admin
          <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            6 faces · 6 scenes
          </span>
        </h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-lg bg-lime-500 px-4 py-2 text-sm font-bold text-black hover:bg-lime-400 disabled:opacity-40"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="flex gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <TabBtn
          active={tab === "scenes"}
          onClick={function () {
            setTab("scenes");
          }}
        >
          Scenes ({scenes.length})
        </TabBtn>
        <TabBtn
          active={tab === "images"}
          onClick={function () {
            setTab("images");
          }}
        >
          Face Images ({images.filter(Boolean).length}/6)
        </TabBtn>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {tab === "scenes" && (
          <div className="space-y-3">
            {scenes.map(function (scene, i) {
              return (
                <SceneCard
                  key={scene.id}
                  scene={scene}
                  idx={i + 1}
                  onChange={handleSceneChange}
                  onReset={handleSceneReset}
                />
              );
            })}
          </div>
        )}
        {tab === "images" && (
          <div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">
              Click or drag & drop to upload. JPG, PNG, WEBP. Max 5MB per image.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {images.map(function (src, idx) {
                return (
                  <ImageSlot
                    key={idx}
                    idx={idx}
                    src={src}
                    uploading={uploading[idx]}
                    onFile={handleImageFile}
                    onDelete={handleImageDelete}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      {confirm && (
        <ConfirmModal
          msg={confirm.msg}
          onConfirm={confirm.onConfirm}
          onCancel={function () {
            setConfirm(null);
          }}
        />
      )}
      <Toast toast={toast} />
    </div>
  );
}
