const skills = [
  "Nigerian Cuisine",
  "Continental Cuisine",
  "Private Chef Services",
  "Event Catering",
  "Fine Dining",
  "Food Presentation",
  "Menu Development",
  "Kitchen Management",
  "Inventory Control",
  "Food Cost Control",
  "Team Leadership",
  "Food Safety & Hygiene Level 2",
];

const certificates = [
  "Food Safety & Hygiene Level 2",
  "Food Handler Medical Certificate",
  "IRINDU Catering & Confectionery Certification",
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Skills & Certifications
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Professional Expertise
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <h3 className="mb-6 text-3xl font-bold text-yellow-500">
              Skills
            </h3>

            <div className="flex flex-wrap gap-4">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-yellow-500 px-5 py-3"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-3xl font-bold text-yellow-500">
              Certifications
            </h3>

            <div className="space-y-4">
              {certificates.map((certificate) => (
                <div
                  key={certificate}
                  className="rounded-xl bg-black p-5 border border-yellow-500/20"
                >
                  {certificate}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}