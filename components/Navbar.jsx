"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex items-center">
      <motion.span
        layoutId="az-logo"
        className="text-xl font-bold tracking-widest"
      >
        AZ
      </motion.span>
    </nav>
  );
}
