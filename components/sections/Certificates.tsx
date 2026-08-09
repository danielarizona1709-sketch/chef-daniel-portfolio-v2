import Image from "next/image";

export default function Certificates() {
  const certificates = [
    {
      title: "Food Hygiene Level 2 Interactive",
      subtitle: "RoSPA & CPD Certified · Score 90% · 28 July 2026",
      image: "/images/certificates/food-hygiene-level2-certificate.jpg",
    },
    {
      title: "IRINDU Catering & Confectionery Graduation Certificate",
      subtitle: "15 July 2022",
      image: "/images/certificates/irindu-graduation-certificate.jpg",
    },
    {
      title: "Food Handler Medical Fitness Certificate",
      subtitle: "28 July 2026",
      image: null,
    },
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
              key={certificate.title}
              className="rounded-2xl border border-yellow-500/20 bg-neutral-900 overflow-hidden text-center"
            >
              {certificate.image ? (
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full aspect-[4/3] flex items-center justify-center text-5xl bg-neutral-900">
                  🏅
                </div>
              )}

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  {certificate.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  {certificate.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}