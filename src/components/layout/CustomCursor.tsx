"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [nearCta, setNearCta] = useState(false);
  const [isTouch, setIsTouch] = useState(true);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const ctaElements = document.querySelectorAll("[data-magnetic], [data-cursor-cta]");
      let nearAny = false;
      ctaElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist < 120) nearAny = true;
      });
      setNearCta(nearAny);
    };

    const handleOver = (e: MouseEvent) => {
      const target = (e.target as Element).closest(
        "a, button, [data-cursor-hover], [data-magnetic], [data-hero-button]"
      );
      setHovering(!!target);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    document.body.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.body.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (isTouch) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full bg-amber"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovering ? 5 : 9,
          height: hovering ? 5 : 9,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[9998] rounded-full border-[1.5px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovering ? 56 : nearCta ? 52 : 44,
          height: hovering ? 56 : nearCta ? 52 : 44,
          borderColor: hovering
            ? "rgba(226, 123, 60, 0.85)"
            : nearCta
              ? "rgba(226, 123, 60, 0.7)"
              : "rgba(226, 123, 60, 0.45)",
          opacity: visible ? 1 : 0,
        }}
        animate={
          nearCta
            ? { scale: [1, 1.08, 1] }
            : { scale: 1 }
        }
        transition={
          nearCta
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      />
    </>
  );
}
