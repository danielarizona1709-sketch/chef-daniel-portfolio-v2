"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero"
    className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-yellow-950/30" />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <p className="mb-4 uppercase tracking-[8px] text-yellow-500">
          Luxury Culinary Experience
        </p>

        <h1 className="mb-6 text-6xl font-bold md:text-8xl">
          Chef Daniel
        </h1>

        <h2 className="mb-8 text-2xl text-gray-300">
          Professional Chef | Nigerian & Continental Cuisine
        </h2>

        <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-gray-400">
          Creating unforgettable culinary experiences with authentic Nigerian
          flavors, continental classics, and elegant presentation for private
          dining, weddings, corporate events, and luxury catering.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="/cv/Chef-Daniel-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400"
          >
            Download CV
          </a>

          <a
            href="https://wa.me/2348055435112"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-yellow-500 px-6 py-3 font-semibold text-yellow-500 transition hover:bg-yellow-500 hover:text-black"
          >
            Hire Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}