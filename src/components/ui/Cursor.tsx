"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Use a softer ambient glow
  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-40 hidden sm:block mix-blend-screen"
      animate={{
        x: mousePosition.x - (isHovering ? 150 : 200),
        y: mousePosition.y - (isHovering ? 150 : 200),
      }}
      transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
    >
      <div
        className="rounded-full bg-white/5 blur-[80px]"
        style={{
          width: isHovering ? 300 : 400,
          height: isHovering ? 300 : 400,
          transition: "all 0.3s ease",
        }}
      />
    </motion.div>
  );
}
