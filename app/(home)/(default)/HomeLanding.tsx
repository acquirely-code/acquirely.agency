"use client";

import { useEffect, useRef } from "react";
import { ecomBody, ecomDisplay } from "@/lib/fonts";
import useLandingScripts from "@/app/ecommerce/useLandingScripts";
import markup from "./markup";
import "@/app/ecommerce/ecommerce.css";
import "@/app/ecommerce/home.css";
import "@/app/ecommerce/ecommerce-dark.css";

// The acquirely.in homepage.
export default function HomeLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  useLandingScripts(rootRef);

  // Creative carousel: the curve (flat scale on phones) follows the scroll; mouse drag and arrow buttons.
  useEffect(() => {
    const root = rootRef.current;
    const stage = root?.querySelector<HTMLElement>(".cr-stage");
    if (!root || !stage) return;
    const tiles = Array.from(stage.querySelectorAll<HTMLElement>(".cr-tile"));
    const prev = root.querySelector<HTMLButtonElement>(".cr-prev");
    const next = root.querySelector<HTMLButtonElement>(".cr-next");
    const step = () => (tiles[0] && tiles[1] ? tiles[1].offsetLeft - tiles[0].offsetLeft : stage.clientWidth);
    const centreOf = (t: HTMLElement) => t.offsetLeft + t.offsetWidth / 2 - stage.clientWidth / 2;

    let frame = 0;
    const update = () => {
      frame = 0;
      const s = step();
      tiles.forEach((t) => {
        const o = (centreOf(t) - stage.scrollLeft) / s;
        t.style.setProperty("--o", o.toFixed(3));
        t.style.setProperty("--a", Math.abs(o).toFixed(3));
      });
      if (prev) prev.disabled = stage.scrollLeft <= 2;
      if (next) next.disabled = stage.scrollLeft >= stage.scrollWidth - stage.clientWidth - 2;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Start with the middle tile centred.
    const centre = () => {
      const mid = tiles[Math.floor(tiles.length / 2)];
      if (!mid) return;
      stage.scrollLeft = centreOf(mid);
      update();
    };
    centre();

    const go = (dir: number) => stage.scrollBy({ left: dir * step(), behavior: "smooth" });
    const onPrev = () => go(-1);
    const onNext = () => go(1);
    prev?.addEventListener("click", onPrev);
    next?.addEventListener("click", onNext);

    // Mouse drag to scroll. A drag of more than a few pixels swallows the click, so it doesn't open or play a tile.
    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScroll = stage.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        stage.classList.add("is-dragging");
      }
      if (moved) stage.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) return;
      // Settle on the tile nearest the centre.
      const target = tiles.reduce((best, t) =>
        Math.abs(centreOf(t) - stage.scrollLeft) < Math.abs(centreOf(best) - stage.scrollLeft) ? t : best
      );
      stage.classList.remove("is-dragging");
      stage.scrollTo({ left: centreOf(target), behavior: "smooth" });
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    };

    stage.addEventListener("scroll", schedule, { passive: true });
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    stage.addEventListener("click", onClickCapture, true);
    stage.addEventListener("keydown", onKey);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      prev?.removeEventListener("click", onPrev);
      next?.removeEventListener("click", onNext);
      stage.removeEventListener("scroll", schedule);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      stage.removeEventListener("click", onClickCapture, true);
      stage.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`ecom hm ${ecomDisplay.variable} ${ecomBody.variable}`}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
