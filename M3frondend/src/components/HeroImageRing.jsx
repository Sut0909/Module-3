import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1603320284370-d33c0e5ff086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDYxNDB8&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1633871771924-380d6123659b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDU3ODl8&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1571928002685-15aeba39a2d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDYxNjV8&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1605643362116-ccf4302f9453?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDYxNzV8&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1634473117419-92371b2bf457?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDU5MTF8&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1697375805257-a5220aa18c55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDU5NzB8&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1698831695020-2e94ebfdfed7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjIyMDU5Nzl8&ixlib=rb-4.1.0&q=80&w=400",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQISSPNe371BmlvZybCsta-ZHTCDvQQdb8_MaNB2j80Kw9xcljuYSPMpUo&s",
];

const HeroImageRing = () => {
  const [images, setImages] = useState(FALLBACK_IMAGES);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/hero/images/`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        const urls = data
          .sort((a, b) => a.slot - b.slot)
          .map((item) => item.image)
          .filter(Boolean);
        if (urls.length > 0) setImages(urls);
      } catch {
        // fallback images ကိုပဲ သုံးတယ်
      }
    };
    fetchImages();
  }, []);

  return (
    <div className="relative mx-auto h-[180px] w-[110px] [perspective:1400px] sm:h-[230px] sm:w-[140px] lg:h-[280px] lg:w-[170px]">
      <div className="relative h-full w-full animate-[heroRing_30s_linear_infinite] [transform-style:preserve-3d] [transform:rotateY(-1100deg)_rotateX(-120deg)]">
        {images.map((src, index) => (
          <div
            key={src}
            className="absolute inset-0 m-auto h-full w-full [transform-style:preserve-3d]"
            style={{
              transform: `rotateY(${(index + 1) * (360 / images.length)}deg) translateX(150%)`,
            }}
          >
            <img
              src={src}
              alt={`Gallery ${index + 1}`}
              className="h-full w-full rounded-[14px] object-contain [filter:grayscale(0.2)] [transform:rotateY(90deg)]"
            />
            {/* <img
              src={src}
              alt={`Gallery ${index + 1}`}
              className="h-full w-full object-cover mix-blend-multiply dark:mix-blend-screen"
            /> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroImageRing;
