export default function About() {
  return (
    <section id="about"
      className="bg-neutral-950 py-24 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">

        {/* Left Side */}
        <div>
          <p className="mb-3 uppercase tracking-[6px] text-yellow-500">
            About Me
          </p>

          <h2 className="mb-6 text-5xl font-bold">
            Passion for Exceptional Cuisine
          </h2>

          <p className="mb-6 leading-8 text-gray-400">
            I am Chef Daniel, a professional chef with experience in Nigerian
            and Continental cuisine. I specialize in creating memorable dining
            experiences through premium ingredients, beautiful presentation,
            and exceptional customer service.
          </p>

          <p className="leading-8 text-gray-400">
            Whether it's private dining, meal preparation, or event catering,
            my goal is to deliver meals that leave a lasting impression.
          </p>

          <a
            href="/cv/Chef-Daniel-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:bg-yellow-400"
          >
            Download CV
          </a>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="flex h-[500px] w-[380px] items-center justify-center rounded-3xl border border-yellow-500/30 bg-gradient-to-br from-yellow-500/10 to-black text-center">
            <span className="text-gray-500">
              Chef Photo Coming Soon
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}