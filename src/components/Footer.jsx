import { ArrowUpRight, ArrowUp } from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#243954] bg-[#080D18] px-6 pb-8 pt-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="/"
              className="text-3xl font-normal tracking-tight text-[#EAF3FF]"
            >
              Dev Miracle<span className="text-[#00D5FF]">{" </>"}</span>
            </a>

            <p className="mt-5 max-w-sm leading-7 text-[#A9B9CF]">
              Turning ideas into digital experiences. Thoughtfully designed,
              purposefully built and made to stand out.
            </p>

            <div className="mt-7 flex gap-3">
              <a
                href="https://github.com/Mhiracul"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243954] text-[#A9B9CF] transition hover:border-[#00D5FF] hover:text-[#00D5FF]"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243954] text-[#A9B9CF] transition hover:border-[#00D5FF] hover:text-[#00D5FF]"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a
                href="https://www.instagram.com/mimiora.x"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243954] text-[#A9B9CF] transition hover:border-[#00D5FF] hover:text-[#00D5FF]"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="mailto:milesedgee@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243954] text-[#A9B9CF] transition hover:border-[#00D5FF] hover:text-[#00D5FF]"
              >
                <FaEnvelope size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#EAF3FF]">Explore</h3>
            <ul className="mt-5 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A9B9CF] transition hover:text-[#00D5FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#EAF3FF]">
              Let's work together
            </h3>
            <p className="mt-5 text-sm leading-7 text-[#A9B9CF]">
              Have a project in mind? I'd love to hear about it.
            </p>

            <a
              href="/#contact"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-[#00D5FF] transition hover:gap-4"
            >
              Start a project <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-[#243954] pt-7 text-sm text-[#73869F] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DevMiracle. All rights reserved.</p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 transition hover:text-[#00D5FF]"
          >
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
