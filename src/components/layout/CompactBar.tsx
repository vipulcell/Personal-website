"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { MenuButton } from "./MenuButton";
import { site } from "@/lib/site";

const THRESHOLD = 80;

const subscribe = (callback: () => void) => {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
};
const getSnapshot = () => window.scrollY > THRESHOLD;
const getServerSnapshot = () => false;

export function CompactBar() {
  const on = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <div className={`compact${on ? " on" : ""}`} aria-hidden={!on}>
      <div className="w">
        <Link className="mark" href="/" tabIndex={on ? 0 : -1}>{site.name}</Link>
        <MenuButton iconOnly />
      </div>
    </div>
  );
}
