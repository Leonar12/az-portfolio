"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export default function LoaderAZ({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <motion.div
        layoutId="az-logo"
        className="relative flex items-center justify-center"
      >
        <div className="absolute h-24 w-24 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        <span className="text-white text-5xl font-bold tracking-widest">
          AZ
        </span>
      </motion.div>
    </div>
  );
}
