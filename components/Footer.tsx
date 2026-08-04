export default function Footer() {
  return (
    <footer className="border-t border-yellow-500/20 bg-black py-10">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-2xl font-bold text-yellow-500">
          Chef Daniel
        </h2>

        <p className="mt-3 text-gray-400">
          Professional Chef | Nigerian & Continental Cuisine
        </p>

        <div className="mt-6 flex justify-center gap-6 text-gray-300">
          <a href="mailto:onuabuchiarizona@gmail.com">
            Email
          </a>

          <a
            href="https://instagram.com/potsnpuddins"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://tiktok.com/@potsnpuddins"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok
          </a>

          <a
            href="https://wa.me/2348055435112"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          © 2026 Chef Daniel. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}