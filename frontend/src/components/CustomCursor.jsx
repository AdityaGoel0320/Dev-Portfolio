import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Raw mouse matrix coordinate points
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Physics spring mappings for the smooth lag-less trailing neon dot
  const springConfig = { stiffness: 450, damping: 25, mass: 0.35 };
  const trailingX = useSpring(cursorX, springConfig);
  const trailingY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable completely on mobile touch interfaces to conserve memory structures
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (event) => {
      setIsHovered(
        event.target instanceof Element &&
          Boolean(event.target.closest('a, button, [role="button"], input, select, textarea, .group, iframe, video'))
      );
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* =========================================================================
          1. RADICAL NEON CROSSHAIR STRUCTURE (ANCHORED EXACTLY ON CURSOR LOCATION)
          ========================================================================= */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[999999] flex items-center justify-center"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
      >
        {/* Horizontal Laser Line Axis */}
        <motion.div
          className="absolute bg-cyan-400"
          animate={{
            width: isClicked ? 4 : isHovered ? 40 : 20,
            height: isHovered ? 2 : 1.5,
            boxShadow: isHovered 
              ? "0 0 12px #a32158, 0 0 4px #a32158" 
              : "0 0 6px #a32158",
            backgroundColor: isClicked ? "#bc3d29" : isHovered ? "#b91d60" : "#a32158"
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />

        {/* Vertical Laser Line Axis */}
        <motion.div
          className="absolute bg-cyan-400"
          animate={{
            height: isClicked ? 4 : isHovered ? 40 : 20,
            width: isHovered ? 2 : 1.5,
            boxShadow: isHovered 
              ? "0 0 12px #a32158, 0 0 4px #a32158" 
              : "0 0 6px #a32158",
            backgroundColor: isClicked ? "#bc3d29" : isHovered ? "#b91d60" : "#a32158"
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </motion.div>

      {/* =========================================================================
          2. THE ANIMATED HIGH-SPRING NEON SPARK (FLUIDLY TRAILING THE CROSSHAIR)
          ========================================================================= */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[999998]"
        style={{ x: trailingX, y: trailingY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: isClicked ? 6 : isHovered ? 3.5 : 1.5,
          backgroundColor: isClicked ? "#bc3d29" : isHovered ? "#b91d60" : "#a32158",
          boxShadow: isClicked
            ? "0 0 25px #bc3d29, 0 0 10px #bc3d29"
            : isHovered
            ? "0 0 20px #b91d60, 0 0 8px #b91d60"
            : "0 0 10px #a32158, 0 0 4px #a32158"
        }}
        transition={{ type: "tween", duration: 0.05 }}
      />
    </>
  );
};

export default CustomCursor;