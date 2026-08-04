const experiences = [
  {
    year: "2022 - 2024",
    role: "Kitchen Assistant",
    company: "Bellefull Restaurant & Fast Food",
    description:
      "Prepared ingredients, maintained food hygiene standards, supported chefs during service, and learned commercial kitchen operations.",
  },
  {
    year: "2025 - 2026",
    role: "Assistant Chef",
    company: "Blueroom by Reality",
    description:
      "Prepared Nigerian and Continental dishes, reduced food waste through proper storage, maintained quality standards, and collaborated with the kitchen team.",
  },
  {
    year: "2026",
    role: "Head Cook & Manager",
    company: "Pots & Puddins",
    description:
      "Managed daily kitchen operations, supervised food production, developed menus, maintained inventory, and ensured consistent customer satisfaction.",
  },
  {
    year: "Present",
    role: "Professional Chef",
    company: "Available for Private Dining, Catering & Events",
    description:
      "Providing premium culinary experiences for private clients, celebrations, corporate events, and special occasions.",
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