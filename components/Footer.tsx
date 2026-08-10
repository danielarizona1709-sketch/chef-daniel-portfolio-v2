import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Camera,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-yellow-500/20 bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo/navbar-emblem.png"
              alt="Chef Daniel emblem"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <h2 className="text-3xl font-bold text-yellow-500">
              Chef Daniel
            </h2>
          </div>

          <p className="mt-4 leading-7 text-gray-400">
            Professional Chef specializing in Nigerian, Continental,
            Seafood and Luxury Private Dining.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-yellow-500">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3">
            <Link href="#about" className="hover:text-yellow-500">
              About
            </Link>

            <Link href="#services" className="hover:text-yellow-500">
              Services
            </Link>

            <Link href="#experience" className="hover:text-yellow-500">
              Experience
            </Link>

            <Link href="#skills" className="hover:text-yellow-500">
              Skills
            </Link>

            <Link href="#gallery" className="hover:text-yellow-500">
              Gallery
            </Link>

            <Link href="#contact" className="hover:text-yellow-500">
              Contact
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-yellow-500">
            Contact
          </h3>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-yellow-500" />
              <span>+234 805 543 5112</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} className="text-yellow-500" />
              <span>onuabuchiarizona@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-yellow-500" />
              <span>Ajah, Lagos, Nigeria</span>
            </div>

            <a
              href="https://instagram.com/potsnpuddins"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-yellow-500"
            >
              <Camera size={18} />
              <span>@potsnpuddins</span>
            </a>

            <a
              href="https://wa.me/2348055435112"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-yellow-500"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-yellow-500/20 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Chef Daniel. All Rights Reserved.
      </div>
    </footer>
  );
}