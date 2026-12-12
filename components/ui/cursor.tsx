"use client";

import { useEffect, useRef } from "react";

const TRAIL_LENGTH = 8;

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches) return;

    document.documentElement.classList.add("custom-cursor");
    if (reduceMotion.matches) {
      document.documentElement.classList.add("custom-cursor-reduced-motion");
    }

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ ...target }));
    let cursorVisible = false;
    let frame: number | null = null;
    let activeState: "default" | "hover" | "active" = "default";

    const setCursorState = (state: "default" | "hover" | "active") => {
      if (activeState !== state) {
        activeState = state;
        cursorRef.current?.setAttribute("data-state", state);
      }
    };

    const animate = () => {
      frame = null;
      const speed = reduceMotion.matches ? 1 : 0.28;
      current.x += (target.x - current.x) * speed;
      current.y += (target.y - current.y) * speed;
      let isMoving = Math.abs(target.x - current.x) > 0.1 || Math.abs(target.y - current.y) > 0.1;

      if (cursorRef.current) {
        const cursorState = cursorRef.current.dataset.state;
        const cursorSize = cursorState === "hover" ? 32 : cursorState === "active" ? 10 : 16;
        cursorRef.current.style.transform =
          `translate3d(${current.x - cursorSize / 2}px, ${current.y - cursorSize / 2}px, 0)`;
      }

      trail.forEach((point, index) => {
        const leader = index === 0 ? current : trail[index - 1];
        const easing = reduceMotion.matches ? 0.38 : 0.24 - index * 0.025;
        point.x += (leader.x - point.x) * easing;
        point.y += (leader.y - point.y) * easing;
        isMoving ||= Math.abs(leader.x - point.x) > 0.1 || Math.abs(leader.y - point.y) > 0.1;

        const dot = trailRefs.current[index];
        if (dot) {
          const size = 15 - index * 1.35;
          dot.style.transform =
            `translate3d(${point.x - size / 2}px, ${point.y - size / 2}px, 0)`;
        }
      });

      if (isMoving) frame = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;

      if (!cursorVisible) {
        cursorVisible = true;
        cursorRef.current?.setAttribute("data-visible", "true");
        trailRefs.current.forEach((dot) => dot?.setAttribute("data-visible", "true"));
      }

      const interactive = (event.target instanceof Element ? event.target : null)?.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor-hover]",
      );
      setCursorState(interactive ? "hover" : "default");
      if (frame === null) frame = window.requestAnimationFrame(animate);
    };

    const handlePointerLeave = () => {
      cursorVisible = false;
      cursorRef.current?.setAttribute("data-visible", "false");
      trailRefs.current.forEach((dot) => dot?.setAttribute("data-visible", "false"));
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    };

    const handleMouseDown = () => setCursorState("active");
    const handleMouseUp = (event: MouseEvent) => {
      const interactive = (event.target instanceof Element ? event.target : null)?.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor-hover]",
      );
      setCursorState(interactive ? "hover" : "default");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.classList.remove("custom-cursor");
      document.documentElement.classList.remove("custom-cursor-reduced-motion");
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor-main"
        data-state="default"
        data-visible="false"
        aria-hidden="true"
      />
      {Array.from({ length: TRAIL_LENGTH }).map((_, index) => (
        <div
          key={index}
          ref={(element) => {
            trailRefs.current[index] = element;
          }}
          className="custom-cursor-trail"
          data-visible="false"
          data-trail-index={index}
          style={{
            width: `${15 - index * 1.35}px`,
            height: `${15 - index * 1.35}px`,
            opacity: 0.68 - index * 0.07,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}