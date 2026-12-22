"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/catalog";
import styles from "./CategoryScroll.module.css";

const IMAGE_DIR = "/circlecarosel";
const CATEGORY_IMAGES = categories.map((category, index) => ({
  ...category,
  image: `${IMAGE_DIR}/${String(index + 1).padStart(2, "0")}.png`,
}));
const TICKS = Array.from({ length: 180 }, (_, index) => index * 2);

export default function CategoryScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ticksRef = useRef<SVGGElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const ticks = ticksRef.current;
    const stage = stageRef.current;
    if (!section || !ticks || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const distance = height - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0;
      const filled = Math.round(progress * TICKS.length);

      Array.from(ticks.children).forEach((tick, index) => {
        (tick as SVGLineElement).style.opacity = index < filled ? "1" : "0.1";
      });

      const scaled = progress * CATEGORY_IMAGES.length;
      const index = Math.min(CATEGORY_IMAGES.length - 1, Math.floor(scaled));
      setActive(index);

      const local = Math.min(1, scaled - index);
      stage.style.transform = reduceMotion.matches
        ? "none"
        : `rotate(${(local - 0.5) * 24}deg) scale(${0.96 + Math.sin(local * Math.PI) * 0.06})`;
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const { top, height } = section.getBoundingClientRect();
    const distance = height - window.innerHeight;
    window.scrollTo({
      top: window.scrollY + top + ((index + 0.5) / CATEGORY_IMAGES.length) * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <div ref={sectionRef} className={styles.section}>
      <div className={styles.sticky}>
        <div className={styles.left}>
          <p className={styles.label}>Categories</p>
          <ul className={styles.list}>
            {CATEGORY_IMAGES.map((category, index) => (
              <li key={category.slug}>
                <button
                  type="button"
                  className={styles.name}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.circle}>
          <svg viewBox="0 0 616 616" className={styles.ring} aria-hidden="true">
            <g ref={ticksRef}>
              {TICKS.map((angle) => (
                <line key={angle} x1="308" y1="1" x2="308" y2="14" transform={`rotate(${angle} 308 308)`} />
              ))}
            </g>
          </svg>
          <div ref={stageRef} className={styles.stage}>
            {CATEGORY_IMAGES.map((category, index) => (
              <Image
                key={category.slug}
                src={category.image}
                alt={index === active ? category.name : ""}
                fill
                sizes="(max-width: 767px) 50vw, 25vw"
                loading={index === active ? "eager" : "lazy"}
                className={styles.image}
                data-active={index === active}
              />
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <Link
            href={`/products/${CATEGORY_IMAGES[active].slug}`}
            aria-label={`Browse products in ${CATEGORY_IMAGES[active].name}`}
          >
            Browse Category
          </Link>
        </div>
      </div>
    </div>
  );
}
