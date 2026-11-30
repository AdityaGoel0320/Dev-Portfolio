import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { BriefcaseBusiness, FileText, FolderOpen, House, Mail, Plus, UserRound } from "lucide-react";

const menuItems = [
  { title: "Contact", icon: Mail, route: "/contact" },
  { title: "Resume", icon: FileText, route: "/resume" },
  { title: "Projects", icon: FolderOpen, route: "/projects" },
  { title: "Experience", icon: BriefcaseBusiness, route: "/experience" },
  { title: "About me", icon: UserRound, route: "/about" },
  { title: "Home", icon: House, route: "/" },
];

const FloatingRadialMenu = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const radius = 140; // Perfect spatial gap to keep layout readable without clipping screen edges

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleNavigate = (route) => {
    navigate(route);
    setOpen(false);
    setSearch("");
    window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
  };

  return (
    <>
      {/* Premium Backdrop Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[998] bg-[#432431]/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setOpen(false);
              setSearch("");
            }}
          />
        )}
      </AnimatePresence>

      {/* Main Trigger Anchor Control */}
      <div className="fixed right-6 bottom-[50vh] translate-y-1/2 z-[9999]">
        
        {/* Radial Generated Cluster Elements */}
        <AnimatePresence>{open && filteredItems.map((item, index) => {
          const total = filteredItems.length;

          // =========================================================================
          // TRUE 180-DEGREE SEMI-CIRCLE ARC PROJECTION (LEFT-FACING CHASSIS)
          // 90 degrees = Pointing straight up, 270 degrees = Pointing straight down
          // =========================================================================
          const startAngle = 90;
          const endAngle = 270;

          const angle =
            total === 1
              ? 180
              : startAngle + (index * (endAngle - startAngle)) / (total - 1);

          const rad = (angle * Math.PI) / 180;

          // Cartesian positioning coordinates shifting clean relative vectors out to the left
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;

          const active = location.pathname === item.route;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.route}
              onClick={() => handleNavigate(item.route)}
              aria-current={active ? "page" : undefined}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
              animate={{
                x: x,
                y: y,
                opacity: 1,
                scale: 1,
              }}
              exit={{
                x: 0,
                y: 0,
                opacity: 0,
                scale: 0.3,
              }}
              transition={{
                type: "spring",
                stiffness: 450,
                damping: 26,
                delay: index * 0.015,
              }}
              whileHover={{ scale: 1.1 }}
              className="absolute left-1/2 top-1/2 -ml-10 -mt-7 flex h-14 w-20 flex-col items-center justify-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91d60]"
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-md transition-colors ${
                  active
                    ? "bg-[#b91d60] text-[#ffffff] border-[#b91d60]"
                    : "bg-[#ffffff] text-[#542a3c] border-[#e8d5dd]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span className="rounded bg-[#ffffff] px-1.5 py-0.5 text-xs font-semibold leading-none text-[#542a3c] shadow-sm">
                {item.title}
              </span>
            </motion.button>
          );
        })}</AnimatePresence>

        {/* Ambient Under-Glow Halo */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1.5 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="absolute inset-0 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Main Floating Neon Action Switcher */}
        <motion.button
          onClick={() => setOpen(!open)}
          whileTap={{ scale: 0.92 }}
          animate={{ rotate: open ? 135 : 0 }}
          transition={{ type: "spring", stiffness: 600, damping: 25 }}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="relative w-10 h-10 rounded-full bg-[#b91d60] text-[#ffffff] flex items-center justify-center shadow-[0_8px_24px_rgba(185,29,96,0.25)] border border-white/20 focus:outline-none z-500"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
        
      </div>
    </>
  );
};

export default FloatingRadialMenu;