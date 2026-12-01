import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "EgogoLoveStory",
    category: "Wedding Website",
    description:
      "A beautiful digital wedding experience featuring event details, RSVP, and a gifting registry.",
    stack: ["React", "Tailwind CSS", "Paystack", "Supabase"],
    number: "01",
    screenshot: "/images/projects/egogo.png",
    link: "https://egogolovestory.vercel.app/",
  },
  {
    name: "Cherish Ayo",
    category: "Celebration Website",
    description:
      "A personalised celebration website created to make a special milestone memorable.",
    stack: ["React", "Tailwind CSS", "Supabase"],
    number: "02",
    screenshot: "/images/projects/cherish-ayo.png",
    link: "https://cherishayo.vercel.app/",
  },
  {
    name: "AsSuch Global",
    category: "Business Website",
    description:
      "A professional online presence designed to introduce the brand, communicate its offerings and connect with its audience.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    number: "03",
    screenshot: "/images/projects/assuch-global.png",
    link: "https://assuchglobal.com/",
  },
  {
    name: "NAMA",
    category: "Organisation Website",
    description:
      "A digital platform for the Nigerian Airspace Management Agency, providing an online presence for the organisation and its services.",
    stack: ["React", "JavaScript", "Responsive Design"],
    number: "04",
    screenshot: "/images/projects/nama.png",
    link: "https://nama.gov.ng/",
  },
  {
    name: "Aurelle Beauty",
    category: "Beauty Website",
    description:
      "A stylish online presence for a makeup artist brand, designed to showcase its identity and services.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    number: "05",
    screenshot: "/images/projects/aurelle-beauty.png",
    link: "https://aurelle-beautys.vercel.app/",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#243954] bg-[#101b2b] transition duration-300 hover:-translate-y-1 hover:border-[#00D5FF]/50">
      {/* Website Screenshot */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#14243A]">
        <img
          src={project.screenshot}
          alt={`${project.name} website preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-[#080D18]/70 via-transparent to-transparent" />

        <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#080D18]/70 px-3 py-1.5 text-xs tracking-wider text-white backdrop-blur-md">
          PROJECT / {project.number}
        </span>

        <span className="absolute bottom-5 right-5 text-xs font-semibold tracking-widest text-white/80">
          DEVMIRACLE
        </span>
      </div>

      {/* Project Details */}
      <div className="p-6 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D5FF]">
          {project.category}
        </p>

        <h3 className="mt-3 text-2xl font-bold text-[#EAF3FF]">
          {project.name}
        </h3>

        <p className="mt-3 min-h-21 leading-7 text-[#A9B9CF]">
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

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
