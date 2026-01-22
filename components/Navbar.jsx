"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ backgroundColor: "rgba(0, 0, 0, 0)" }}
      animate={{
        backgroundColor: scrolled ? "rgba(0, 0, 0, 0.95)" : "rgba(0, 0, 0, 0)",
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 w-full z-40 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.span
          layoutId="az-logo"
          className="text-xl font-bold tracking-widest text-white"
        >
          AZ
        </motion.span>

        <ul className="hidden md:flex items-center gap-8 text-white" style={{ fontFamily: 'Candara, sans-serif', fontWeight: 300 }}>
          <li>
            <a href="#home" className="hover:text-gray-300 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="hover:text-gray-300 transition-colors"
            >
              Services
            </a>
          </li>
          <li>
            <a href="#resumen" className="hover:text-gray-300 transition-colors">
              Resumen
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-gray-300 transition-colors">
              Skills
            </a>
          </li>
          <li>
            <a href="#project" className="hover:text-gray-300 transition-colors">
              Project
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-300 transition-colors">
              Contact Me
            </a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}