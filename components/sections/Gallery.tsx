"use client";

import { useState } from "react";
import Image from "next/image";
import { gallery } from "@/data/gallery";

const categories = [
  "All",
  "Signature",
  "Nigerian",
  "Continental",
  "Seafood",
  "Grills",
  "Drinks",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredGallery =
    activeCategory === "All"
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Portfolio
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Food Gallery
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            A collection of my Nigerian, Continental, Seafood, Grill and
            Signature dishes.
          </p>
        </div>

        {/* Category Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 transition ${
                activeCategory === category
                  ? "bg-yellow-500 text-black font-semibold"
                  : "border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-2xl border border-yellow-500/20 bg-neutral-900 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20"
            >
              <div className="relative h-72">
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-semibold text-white">
                  {item.name}
                </h3>

                <p className="mt-2 text-yellow-500">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}