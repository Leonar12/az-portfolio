"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative h-screen w-full"
    >
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("/images/hero.jpg")' }}
      />

      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenido */}
      <div className="relative z-10 flex h-full items-center px-16">
        <div className="max-w-xl text-white">
          <h1 className="text-5xl font-bold mb-4">
            Hi, I’m Leonardo.
          </h1>
          <p className="text-lg opacity-90 mb-8">
            Frontend & Full-Stack Web Developer
          </p>

          <div className="flex gap-4">
            <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition">
              View Projects
            </button>
            <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition">
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
