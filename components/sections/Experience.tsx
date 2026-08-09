const experiences = [
  {
    year: "2021 - 2022",
    role: "Kitchen Assistant",
    company: "Bellefull Restaurant & Fast Food, Ekwulobia",
    description:
      "Prepared ingredients, maintained food hygiene standards, supported chefs during service, and learned commercial kitchen operations.",
  },
  {
    year: "2024 - 2025",
    role: "Head Cook",
    company: "Pots & Puddins Restaurant, Ajah, Lagos",
    description:
      "Supervised daily kitchen operations, trained junior kitchen staff, maintained food quality and timely service, and assisted with menu planning and stock control.",
  },
  {
    year: "2025 - 2026",
    role: "Assistant Chef",
    company: "Blueroom by Reality, Surulere, Lagos",
    description:
      "Prepared Nigerian and Continental dishes, assisted with menu preparation and presentation, maintained hygiene standards, and supported inventory management.",
  },
  {
    year: "June 2026 - July 2026",
    role: "Chef",
    company: "Platinum Gee Hotel & Lounge, Surulere, Lagos",
    description:
      "Prepared premium Nigerian, Continental, and grilled dishes, maintained food quality and presentation, ensured compliance with hygiene standards, and supported high-volume service.",
  },
  {
    year: "July 2026 - Present",
    role: "Private Therapeutic Chef",
    company: "Golden Park Estate, Ajah, Lagos",
    description:
      "Preparing meals suited to diabetic, hypertensive, and post-stroke dietary requirements, supporting daily wellbeing and maintaining accurate meal and care records for a private client.",
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Experience
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            My Culinary Journey
          </h2>
        </div>

        <div className="space-y-10">
          {experiences.map((job) => (
            <div
              key={job.role}
              className="rounded-3xl border border-yellow-500/20 bg-black p-8"
            >
              <p className="text-yellow-500">{job.year}</p>

              <h3 className="mt-2 text-2xl font-bold">
                {job.role}
              </h3>

              <p className="mb-4 text-lg text-gray-300">
                {job.company}
              </p>

              <p className="leading-8 text-gray-400">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}