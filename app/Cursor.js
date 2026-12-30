"use client";
import { useEffect, useRef } from "react";
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const over = (e) => {
      el.classList.toggle("grow", !!e.target.closest("a,button,.chip"));
    };
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      el.style.left = cx + "px"; el.style.top = cy + "px";
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor-dot" aria-hidden="true" />;
}
