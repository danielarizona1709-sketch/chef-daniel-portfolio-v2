export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-neutral-950 py-24 border-t border-yellow-500/20"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold text-white mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-12">
          Ready to book a private chef, catering service, or collaborate?
          Let's talk.
        </p>

        <div className="space-y-6 text-lg">
          <p>
            📧{" "}
            <a
              href="mailto:onuabuchiarizona@gmail.com"
              className="text-yellow-500"
            >
              onuabuchiarizona@gmail.com
            </a>
          </p>

          <p>
            📱{" "}
            <a
              href="tel:+2348055435112"
              className="text-yellow-500"
            >
              +234 805 543 5112
            </a>
          </p>

          <p>
            📷 Instagram:{" "}
            <a
              href="https://instagram.com/potsnpuddins"
              target="_blank"
              className="text-yellow-500"
            >
              @potsnpuddins
            </a>
          </p>

          <p>
            🎵 TikTok:{" "}
            <a
              href="https://tiktok.com/@potsnpuddins"
              target="_blank"
              className="text-yellow-500"
            >
              @potsnpuddins
            </a>
          </p>

          <p className="text-gray-300">
            📍 Ajah, Lagos, Nigeria
          </p>
        </div>
      </div>
    </section>
  );
}