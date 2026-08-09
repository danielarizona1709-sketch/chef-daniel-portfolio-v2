const testimonials = [
  {
    name: "Private Client",
    role: "Birthday Event",
    message:
      "Chef Daniel exceeded our expectations. The food was delicious, beautifully presented, and every guest was impressed.",
  },
  {
    name: "Private Client",
    role: "Family Dinner",
    message:
      "Professional from start to finish. Excellent communication, outstanding dishes, and exceptional service.",
  },
  {
    name: "Private Client",
    role: "Home Dining Experience",
    message:
      "Every meal was thoughtfully prepared and beautifully presented. Our family still talks about it.",
  },
];

export default function Testimonials() {
  return (
   <section id="testimonials">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            What Clients Say
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name + item.role}
              className="rounded-3xl border border-yellow-500/20 bg-neutral-900 p-8"
            >
              <p className="mb-6 leading-8 text-gray-400">
                "{item.message}"
              </p>

              <h3 className="text-xl font-semibold text-yellow-500">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}