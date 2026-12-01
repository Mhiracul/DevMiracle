import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "EgogoLoveStory",
    slug: "egogolovestory",
    category: "Wedding Website",
    description:
      "A beautiful digital wedding experience featuring event details, RSVP, and a gifting registry.",
    image: "/images/projects/egogo.png",
    link: "https://egogolovestory.vercel.app/",
    stack: ["React", "Tailwind CSS", "Paystack", "Supabase"],
    number: "01",
  },
  {
    name: "Cherish Ayo",
    slug: "cherish-ayo",
    category: "Birthday Website",
    description:
      "A personalised celebration website created to make a special milestone memorable.",
    image: "/images/projects/cherish-ayo.png",
    link: "https://cherishayo.vercel.app/",
    stack: ["React", "Tailwind CSS", "Supabase"],
    number: "02",
  },
  {
    name: "AsSuch Global",
    slug: "assuch-global",
    category: "Business Website",
    description:
      "A professional online presence designed to communicate a brand's services and identity.",
    image: "/images/projects/assuch-global.png",
    link: "https://assuchglobal.com/",
    stack: ["React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    number: "03",
  },
  {
    name: "NAMA",
    slug: "nama",
    category: "Organisation Website",
    description:
      "A digital platform for the Nigerian Airspace Management Agency.",
    image: "/images/projects/nama.png",
    link: "https://nama.gov.ng/",
    stack: ["React", "JavaScript", "Responsive Design"],
    number: "04",
  },
  {
    name: "Aurelle Beauty",
    slug: "aurelle-beauty",
    category: "Beauty Website",
    description:
      "A stylish online presence for a makeup artist brand, designed to showcase its identity and services.",
    image: "/images/projects/aurelle-beauty.png",
    link: "https://aurelle-beautys.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "05",
  },
  {
    name: "Kacha Auto",
    slug: "kacha-auto",
    category: "Automotive Website",
    description:
      "A digital automotive platform designed to showcase vehicles and provide an online experience for car enthusiasts and buyers.",
    image: "/images/projects/kacha-auto.png",
    link: "https://kacha-auto.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "06",
  },
  {
    name: "Vacancy.ng",
    slug: "vacancy-ng",
    category: "Job Platform",
    description:
      "A digital platform connecting job seekers with employment opportunities.",
    image: "/images/projects/vacancy.png",
    link: "https://vacancy.ng/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "07",
  },
  {
    name: "AlphaPip Network",
    slug: "alpha-pip-network",
    category: "Cryptocurrency & FinTech Website",
    description:
      "A financial services platform presented around cryptocurrency, digital asset security, and investment management.",
    image: "/images/projects/alpha-pip-network.png",
    link: "https://alphapipnetwork.com/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "08",
  },
  {
    name: "Frey Digitals",
    slug: "frey-digitals",
    category: "Affiliate Marketing Website",
    description:
      "A digital platform for an affiliate marketer, designed to showcase digital products, promote offers, and connect visitors with opportunities.",
    image: "/images/projects/shop-with-frey.png",
    link: "https://shop-with-frey.vercel.app/",
    stack: ["React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    number: "09",
  },
  {
    name: "GIDPMI",
    slug: "gidpmi",
    category: "Church Website",
    description:
      "A digital platform created to establish an online presence for the organisation.",
    image: "/images/projects/gidpmi.png",
    link: "https://gidpmi.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "10",
  },
  {
    name: "JJ & Veey 4Ever",
    slug: "jj-veey-4ever",
    category: "Wedding Website",
    description:
      "A personalised digital experience created to celebrate a special story and memorable moments.",
    image: "/images/projects/jjveey.png",
    link: "https://jjveey4ever.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "11",
  },
];

const categories = [
  "All",
  "Business",
  "Birthday",
  "Wedding",
  "Beauty",
  "Automotive",
  "Job Platform",
  "Organisation",
  "Church",
  "FinTech",
  "Affiliate Marketing",
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) =>
          project.category.toLowerCase().includes(activeCategory.toLowerCase()),
        );

  return (
    <main className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6">
        {/* Page Introduction */}
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            Selected Work
          </p>

          <h1 className="text-4xl font-bold leading-tight text-[#EAF3FF] sm:text-6xl">
            Ideas brought to life,
            <span className="text-[#00D5FF]"> one project at a time.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#A9B9CF] sm:text-lg">
            Every project is an opportunity to solve a problem, create something
            meaningful, and deliver an experience worth remembering. Here's a
            look at some of my work.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                activeCategory === category
                  ? "border-[#00D5FF] bg-[#00D5FF] text-[#080D18]"
                  : "border-white/10 bg-[#14243A]/50 text-[#A9B9CF] hover:border-[#00D5FF] hover:text-[#00D5FF]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Cards */}

        {/* Portfolio Statistics */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#14243A]/50 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#00D5FF]">11+</h3>
            <p className="mt-2 text-sm text-[#A9B9CF]">Projects Showcased</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#14243A]/50 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#00D5FF]">
              Frontend & Full-stack
            </h3>
            <p className="mt-2 text-sm text-[#A9B9CF]">
              Development Experience
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#14243A]/50 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#00D5FF]">Multiple</h3>
            <p className="mt-2 text-sm text-[#A9B9CF]">Industries Served</p>
          </div>
        </div>

        {/* Project Cards */}

        {/* Project Count */}
        <div className="mt-10 mb-5 flex items-center justify-between">
          <p className="text-sm text-[#A9B9CF]">
            Showing{" "}
            <span className="font-semibold text-[#00D5FF]">
              {filteredProjects.length}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>

          <p className="text-xs text-[#73869F]">
            {activeCategory === "All" ? "All categories" : activeCategory}
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.name}
              className="group animate-[fadeInUp_0.6s_ease-out_both] overflow-hidden rounded-2xl border border-white/10 bg-[#14243A]/50 transition duration-500 hover:-translate-y-2 hover:border-[#00D5FF]/40"
            >
              {/* Project Screenshot */}
              <div className="group/image relative aspect-16/10 overflow-hidden bg-[#14243A]">
                <img
                  src={project.image}
                  alt={`${project.name} website preview`}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover/image:scale-105"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#080D18]/70 via-transparent to-transparent opacity-80" />

                <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-[#080D18]/70 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                  {project.category}
                </span>

                <span className="absolute bottom-5 left-6 text-sm font-medium text-white">
                  Project {project.number} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
              </div>

              {/* Project Information */}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#EAF3FF] transition group-hover:text-[#00D5FF] md:text-2xl">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#A9B9CF]">
                      {project.description}
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-[#00D5FF]">
                    {project.number}
                  </span>
                </div>

                {/* Technology Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-[#080D18]/60 px-3 py-1.5 text-xs text-[#A9B9CF]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Live Website Link */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00D5FF] px-5 py-3 text-sm font-semibold text-[#080D18] transition duration-300 hover:-translate-y-1 hover:bg-[#66E8FF] hover:shadow-[0_8px_25px_rgba(0,213,255,0.2)]"
                  >
                    View Live Website
                    <ExternalLink size={16} />
                  </a>

                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#30445F] bg-[#14243A]/60 px-5 py-3 text-sm font-semibold text-[#EAF3FF] transition duration-300 hover:-translate-y-1 hover:border-[#00D5FF] hover:bg-[#00D5FF]/10 hover:text-[#00D5FF]"
                  >
                    Project Details
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-20 rounded-3xl border border-[#00D5FF]/20 bg-[#14243A]/50 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-[#EAF3FF] sm:text-3xl">
            Have an idea you'd love to bring to life?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[#A9B9CF]">
            Let's turn that idea into something extraordinary.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00D5FF] px-7 py-4 font-semibold text-[#080D18] transition hover:bg-white"
          >
            Let's Work Together
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
