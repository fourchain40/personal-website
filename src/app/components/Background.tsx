"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Sky orb — top right */}
      <motion.div
        className="absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full bg-sky-300/25 blur-3xl dark:bg-sky-500/10"
        animate={{ x: [0, 50, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Violet orb — bottom left */}
      <motion.div
        className="absolute -bottom-48 -left-48 h-[550px] w-[550px] rounded-full bg-violet-300/20 blur-3xl dark:bg-indigo-600/10"
        animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Center pulse */}
      <motion.div
        className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-slate-300/20 blur-3xl dark:bg-slate-600/10"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
