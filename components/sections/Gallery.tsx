"use client";

import Image from "next/image";

const gallery = [
  // Signature
  { name: "Buffalo Wings", src: "/images/signature/buffalo-wings.jpg", category: "Signature" },
  { name: "Asun Rice", src: "/images/signature/asun-rice.jpg", category: "Signature" },
  { name: "Seafood Rice", src: "/images/signature/seafood-rice.jpg", category: "Signature" },
  { name: "Jollof Rice", src: "/images/signature/jollof-rice.jpg", category: "Signature" },
  { name: "Seafood Pasta", src: "/images/signature/seafood-pasta.jpg", category: "Signature" },
  { name: "Chicken Alfredo", src: "/images/signature/chicken-alfredo.jpg", category: "Signature" },

  // Continental
  { name: "Beef Stir Fry Pasta", src: "/images/continental/beef-stir-fry-pasta.jpg", category: "Continental" },
  { name: "Fish Fingers", src: "/images/continental/fish-fingers.jpg", category: "Continental" },
  { name: "Mixed Kebab", src: "/images/continental/mixed-kebab.jpg", category: "Continental" },
  { name: "Prawns Tempura", src: "/images/continental/prawns-tempura.jpg", category: "Continental" },
  { name: "Spaghetti Bolognese", src: "/images/continental/spaghetti-bolognese.jpg", category: "Continental" },

  // Drinks
  { name: "Fruit Smoothie", src: "/images/drinks/fruit-smoothie.jpg", category: "Drinks" },
  { name: "Parfait", src: "/images/drinks/parfait.jpg", category: "Drinks" },

  // Grills
  { name: "Grilled Creamy Chicken", src: "/images/grills/grilled-creamy-chicken.jpg", category: "Grills" },
  { name: "Grilled Fish", src: "/images/grills/grilled-fish.jpg", category: "Grills" },
  { name: "Ribeye Steak", src: "/images/grills/ribeye-steak.jpg", category: "Grills" },

  // Nigerian
  { name: "Fried Rice", src: "/images/nigerian/fried-rice.jpg", category: "Nigerian" },
  { name: "Eforiro Soup", src: "/images/nigerian/eforiro-soup.jpg", category: "Nigerian" },
  { name: "Egusi Soup", src: "/images/nigerian/egusi-soup.jpg", category: "Nigerian" },
  { name: "Goatmeat Stew", src: "/images/nigerian/goatmeat-stew.jpg", category: "Nigerian" },
  { name: "Mini Platter", src: "/images/nigerian/mini-platter.jpg", category: "Nigerian" },
  { name: "Noodles", src: "/images/nigerian/noodles.jpg", category: "Nigerian" },
  { name: "Ogbono Soup", src: "/images/nigerian/ogbono-soup.jpg", category: "Nigerian" },
  { name: "Oha Soup", src: "/images/nigerian/oha-soup.jpg", category: "Nigerian" },
  { name: "Peppered Snail", src: "/images/nigerian/peppered-snail.jpg", category: "Nigerian" },
  { name: "Vegetable Soup", src: "/images/nigerian/vegetable-soup.jpg", category: "Nigerian" },
  { name: "White Soup", src: "/images/nigerian/white-soup.jpg", category: "Nigerian" },

  // Seafood
  { name: "Seafood Kebab", src: "/images/seafood/seafood-kebab.jpg", category: "Seafood" },
  { name: "Seafood Okra", src: "/images/seafood/seafood-okra.jpg", category: "Seafood" },
  { name: "Seafood Salad", src: "/images/seafood/seafood-salad.jpg", category: "Seafood" },
];

export default function Gallery() {
  return (
    <section id="gallery" 
    className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white mb-12">
          Food Gallery
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-2xl border border-yellow-500/20 bg-neutral-900"
            >
              <div className="relative h-72">
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-semibold text-white">
                  {item.name}
                </h3>

                <p className="text-yellow-500 mt-2">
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