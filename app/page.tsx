"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoaderAZ from "@/components/LoaderAZ";
import Navbar from "@/components/Navbar";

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

      <main className="flex min-h-screen items-center justify-center">
        <h1 className="text-4xl font-bold">
          Portafolio en construcción...🚀
        </h1>
      </main>
    </>
  );
}
