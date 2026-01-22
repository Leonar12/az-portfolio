"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoaderAZ from "@/components/LoaderAZ";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoaderAZ key="loader" onFinish={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && <Navbar />}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.jpg"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
            quality={100}
            unoptimized
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ fontFamily: '"Tw Cen MT", sans-serif', fontWeight: 900 }}>
              Hi, I&apos;m Leonardo.
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8" style={{ fontFamily: 'Candara, sans-serif', fontWeight: 300 }}>
              Frontend & Full-Stack Web Developer
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 border-2 border-white text-white rounded hover:bg-white hover:text-black transition-all duration-300" style={{ fontFamily: 'Tw Cen MT, sans-serif' }}>
                View Projects
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded hover:bg-white hover:text-black transition-all duration-300" style={{ fontFamily: 'Tw Cen MT, sans-serif' }}>
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Otras secciones */}
      <section id="services" className="min-h-screen bg-gray-900 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-white">Services Section</h2>
      </section>

      <section id="resumen" className="min-h-screen bg-gray-800 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-white">Resumen Section</h2>
      </section>

      <section id="skills" className="min-h-screen bg-gray-900 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-white">Skills Section</h2>
      </section>

      <section id="project" className="min-h-screen bg-gray-800 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-white">Projects Section</h2>
      </section>

      {/* Contact Form */}
      <ContactForm />
      
      {/* Footer */}
      <Footer />
    </>
  );
}