import {
  ChefHat,
  UtensilsCrossed,
  PartyPopper,
  Building2,
  CookingPot,
  ClipboardList,
} from "lucide-react";

const services = [
  {
    title: "Private Chef",
    description:
      "Luxury private dining experiences tailored to your taste.",
    icon: ChefHat,
  },
  {
    title: "Wedding Catering",
    description:
      "Elegant wedding menus with unforgettable presentation.",
    icon: PartyPopper,
  },
  {
    title: "Corporate Events",
    description:
      "Professional catering for meetings and company events.",
    icon: Building2,
  },
  {
    title: "Meal Preparation",
    description:
      "Healthy, delicious meals prepared for your lifestyle.",
    icon: CookingPot,
  },
  {
    title: "Menu Development",
    description:
      "Custom menu creation for restaurants and lounges.",
    icon: ClipboardList,
  },
  {
    title: "Event Catering",
    description:
      "Premium Nigerian & Continental cuisine for every occasion.",
    icon: UtensilsCrossed,
  },
];

export default function Services() {
  return (
    <section id="services"
      className="bg-black py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Services
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            What I Offer
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-yellow-500/20 bg-neutral-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500"
              >
                <Icon
                  size={42}
                  className="mb-6 text-yellow-500"
                />

                <h3 className="mb-4 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="leading-7 text-gray-400">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}