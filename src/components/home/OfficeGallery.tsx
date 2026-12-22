"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { mapUrl } from "@/lib/site";

const images = [
  { src: "/images/office-1.jpg", alt: "Open office with rows of workstations" },
  { src: "/images/office-2.jpg", alt: "Office interior with a green feature wall" },
  { src: "/images/office-3.jpg", alt: "Empty office with a window" },
];

export function OfficeGallery({ showLocateLink = true }: { showLocateLink?: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<boolean[]>([]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % images.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, active]);

  return (
    <div
      className="gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {images.map((image, index) => {
        const isVisible = index === active && loaded[index];
        return (
          <Image
            key={image.src}
            src={image.src}
            alt={isVisible ? image.alt : ""}
            aria-hidden={!isVisible}
            fill
            sizes="(max-width: 760px) 100vw, 560px"
            preload={index === 0}
            unoptimized
            className={isVisible ? "on" : ""}
            onLoad={() => {
              setLoaded((previous) => {
                if (previous[index]) return previous;
                const next = [...previous];
                next[index] = true;
                return next;
              });
            }}
          />
        );
      })}
      {showLocateLink ? (
        <div className="cover">
          <a className="btn" href={mapUrl} target="_blank" rel="noopener noreferrer">Locate Us</a>
        </div>
      ) : null}
      <div className="dots" role="group" aria-label="Choose image">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show image ${index + 1} of ${images.length}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
