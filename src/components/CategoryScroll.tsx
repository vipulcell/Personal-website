"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/catalog";
import styles from "./CategoryScroll.module.css";

const CategoryModelCanvas = dynamic(() => import("./CategoryModelCanvas"), {
  ssr: false,
  loading: () => (
    <p className={styles.modelStatus} role="status">
      Loading 3D preview...
    </p>
  ),
});

const MODEL_DIR = "/category-models";
const CATEGORY_MODELS = categories.map((category) => ({
  ...category,
  model: `${MODEL_DIR}/${category.slug}.glb`,
}));
const CATEGORY_WEIGHTS = CATEGORY_MODELS.map(({ slug }) =>
  ["food", "industrial", "reagents", "shellac"].includes(slug) ? 1.5 : 1,
);
const TOTAL_CATEGORY_WEIGHT = CATEGORY_WEIGHTS.reduce((total, weight) => total + weight, 0);
const TICKS = Array.from({ length: 180 }, (_, index) => index * 2);

function getCategoryProgress(progress: number) {
  let weightedProgress = progress * TOTAL_CATEGORY_WEIGHT;

  for (let index = 0; index < CATEGORY_WEIGHTS.length; index += 1) {
    const weight = CATEGORY_WEIGHTS[index];
    if (weightedProgress < weight || index === CATEGORY_WEIGHTS.length - 1) {
      return {
        index,
        localProgress: Math.min(1, Math.max(0, weightedProgress / weight)),
      };
    }
    weightedProgress -= weight;
  }

  return { index: CATEGORY_WEIGHTS.length - 1, localProgress: 1 };
}

export default function CategoryScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ticksRef = useRef<SVGGElement>(null);
  const activeRef = useRef<number | null>(null);
  const rotationRef = useRef({ angle: 0, previousAngle: 0 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const ticks = ticksRef.current;
    if (!section || !ticks) return;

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

      const { index, localProgress } = getCategoryProgress(progress);
      const angle = localProgress * Math.PI * 2;

      if (activeRef.current === null) {
        activeRef.current = index;
        rotationRef.current.angle = angle;
        setActive(index);
      } else if (activeRef.current !== index) {
        rotationRef.current.previousAngle = index > activeRef.current ? Math.PI * 2 : 0;
        rotationRef.current.angle = angle;
        activeRef.current = index;
        setActive(index);
      } else {
        rotationRef.current.angle = angle;
      }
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
    const precedingWeight = CATEGORY_WEIGHTS.slice(0, index).reduce((total, weight) => total + weight, 0);
    const categoryProgress =
      (precedingWeight + CATEGORY_WEIGHTS[index] / 2) / TOTAL_CATEGORY_WEIGHT;
    window.scrollTo({
      top: window.scrollY + top + categoryProgress * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <div ref={sectionRef} className={styles.section}>
      <div className={styles.sticky}>
        <div className={styles.left}>
          <p className={styles.label}>Categories</p>
          <ul className={styles.list}>
            {CATEGORY_MODELS.map((category, index) => (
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
          <CategoryModelCanvas
            src={CATEGORY_MODELS[active].model}
            label={CATEGORY_MODELS[active].name}
            rotation={rotationRef}
          />
        </div>

        <div className={styles.right}>
          <Link
            href={`/products/${CATEGORY_MODELS[active].slug}`}
            aria-label={`Browse products in ${CATEGORY_MODELS[active].name}`}
          >
            Browse Category
          </Link>
        </div>
      </div>
    </div>
  );
}
