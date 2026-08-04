export default function Certificates() {
  const certificates = [
    "Level 2 Food Safety & Hygiene",
    "Food Handler Medical Certificate",
    "IRINDU Catering & Confectionery Certificate",
  ];

  return (
    <section
      id="certificates"
      className="bg-black py-24 border-t border-yellow-500/20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white mb-6">
          Certifications
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Professional qualifications supporting my culinary expertise.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {certificates.map((certificate) => (
            <div
              key={certificate}
              className="rounded-2xl border border-yellow-500/20 bg-neutral-900 p-8 text-center"
            >
              <div className="text-5xl mb-4">🏅</div>

              <h3 className="text-xl font-semibold text-white">
                {certificate}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}