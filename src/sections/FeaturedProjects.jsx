import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "EgogoLoveStory",
    category: "Wedding Website",
    description:
      "A beautiful digital wedding experience featuring event details, RSVP, and a gifting registry.",
    stack: ["React", "Tailwind CSS", "Paystack", "Supabase"],
    number: "01",
    visual: "from-rose-950 via-[#3b172b] to-[#171326]",
    accent: "text-rose-300",
    type: "LOVE, CELEBRATED.",
    link: "https://egogolovestory.vercel.app/",
  },
  {
    name: "Cherish Ayo",
    category: "Celebration Website",
    description:
      "A personalised celebration website created to make a special milestone memorable.",
    stack: ["React", "Tailwind CSS", "Supabase"],
    number: "02",
    visual: "from-[#253b36] via-[#18332f] to-[#101d25]",
    accent: "text-emerald-300",
    type: "A LIFE WORTH CELEBRATING.",
    link: "https://cherishayo.vercel.app/",
  },
  {
    name: "AsSuch Global",
    category: "Business Website",
    description:
      "A professional online presence designed to introduce the brand, communicate its offerings and connect with its audience.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    number: "03",
    visual: "from-[#263a4c] via-[#1b2c3d] to-[#101923]",
    accent: "text-sky-300",
    type: "BUILDING GLOBAL CONNECTIONS.",
    link: "https://assuchglobal.com/",
  },
  {
    name: "NAMA",
    category: "Organisation Website",
    description:
      "A digital platform for the Nigerian Airspace Management Agency, providing an online presence for the organisation and its services.",
    stack: ["React", "JavaScript", "Responsive Design"],
    number: "04",
    visual: "from-[#253a24] via-[#263a2e] to-[#111f20]",
    accent: "text-lime-300",
    type: "INNOVATION IN AVIATION.",
    link: "https://nama.gov.ng/",
  },
  {
    name: "Aurelle Beauty",
    category: "Beauty Website",
    description:
      "A stylish online presence for a makeup artist brand, designed to showcase its identity and services.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "05",
    visual: "from-[#49333d] via-[#30242d] to-[#171923]",
    accent: "text-pink-200",
    type: "BEAUTY IN EVERY DETAIL.",
    link: "https://aurelle-beautys.vercel.app/",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#243954] bg-[#101b2b] transition duration-300 hover:-translate-y-1 hover:border-[#00D5FF]/50">
      <div
        className={`relative flex aspect-16/10 items-center justify-center overflow-hidden bg-linear-to-br ${project.visual} p-8`}
      >
        <div className="absolute left-5 top-5 text-xs tracking-widest text-white/50">
          PROJECT / {project.number}
        </div>

        <div className="absolute bottom-5 right-5 text-xs text-white/40">
          DEVMIRACLE
        </div>

        <div className="text-center transition duration-500 group-hover:scale-105">
          <p
            className={`mb-3 text-[10px] font-semibold tracking-[0.4em] ${project.accent}`}
          >
            {project.type}
          </p>
          <h3 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {project.name}
          </h3>
          <div className="mx-auto mt-5 h-px w-16 bg-white/40" />
        </div>

        <div className="absolute inset-0 border-12 border-white/2 transition group-hover:border-white/6" />
      </div>

      <div className="p-6 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D5FF]">
          {project.category}
        </p>

        <p className="mt-4 min-h-21 leading-7 text-[#A9B9CF]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#2b4059] px-3 py-1.5 text-xs text-[#A9B9CF]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-[#243954] pt-5">
          <span className="text-sm font-medium text-[#EAF3FF]">
            View project
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} website`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2b4059] text-[#00D5FF] transition hover:border-[#00D5FF] hover:bg-[#00D5FF] hover:text-[#080D18]"
          >
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="portfolio" className="px-6 py-28 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
              Selected work
            </p>
            <h2 className="max-w-2xl text-4xl font-bold leading-tight text-[#EAF3FF] md:text-5xl">
              Ideas I've brought{" "}
              <span className="text-[#00D5FF]">to life.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-[#A9B9CF]">
              A selection of digital experiences, creative concepts and
              platforms built with purpose.
            </p>
          </div>

          <a
            href="/portfolio"
            className="inline-flex items-center gap-2 font-semibold text-[#00D5FF] transition hover:gap-4"
          >
            View all projects <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
