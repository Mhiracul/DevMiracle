import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Layers3,
  Sparkles,
  Code2,
  Monitor,
} from "lucide-react";

const projects = [
  {
    slug: "egogolovestory",
    name: "EgogoLoveStory",
    category: "Wedding Website",
    number: "01",
    description:
      "A beautiful digital wedding experience featuring event details, RSVP, and a gifting registry.",
    overview:
      "EgogoLoveStory is a personalised wedding website designed to bring a couple's wedding information, guest experience and gift registry together in one place.",
    features: [
      "Personalised wedding experience",
      "Wedding event information",
      "Guest RSVP functionality",
      "Digital gift registry",
      "Payment integration",
    ],
    image: "/images/projects/egogo.png",
    link: "https://egogolovestory.vercel.app/",
    stack: ["React", "Tailwind CSS", "Paystack", "Supabase"],
  },
  {
    slug: "cherish-ayo",
    name: "Cherish Ayo",
    category: "Birthday Website",
    number: "02",
    description:
      "A personalised celebration website created to make a special milestone memorable.",
    overview:
      "Cherish Ayo is a birthday celebration website created to provide a beautiful digital space for celebrating a special milestone.",
    features: [
      "Personalised birthday experience",
      "Custom visual design",
      "Interactive website sections",
      "Responsive layout",
    ],
    image: "/images/projects/cherish-ayo.png",
    link: "https://cherishayo.vercel.app/",
    stack: ["React", "Tailwind CSS", "Supabase"],
  },
  {
    slug: "assuch-global",
    name: "AsSuch Global",
    category: "Business Website",
    number: "03",
    description:
      "A professional online presence designed to communicate a brand's services and identity.",
    overview:
      "A business website designed to establish a professional online presence and communicate the company's brand and services.",
    features: [
      "Professional business presentation",
      "Service information",
      "Responsive design",
      "Clear navigation",
    ],
    image: "/images/projects/assuch-global.png",
    link: "https://assuchglobal.com/",
    stack: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    slug: "nama",
    name: "NAMA",
    category: "Organisation Website",
    number: "04",
    description:
      "A digital platform for the Nigerian Airspace Management Agency.",
    overview:
      "A website developed to provide an online presence for the Nigerian Airspace Management Agency.",
    features: [
      "Organisation information",
      "Structured content presentation",
      "Responsive interface",
      "Easy navigation",
    ],
    image: "/images/projects/nama.png",
    link: "https://nama.gov.ng/",
    stack: ["React", "JavaScript", "Responsive Design"],
  },
  {
    slug: "aurelle-beauty",
    name: "Aurelle Beauty",
    category: "Beauty Website",
    number: "05",
    description:
      "A stylish online presence for a beauty brand, designed to showcase its identity and services.",
    overview:
      "A beauty website created to present the brand's identity and give visitors a polished online experience.",
    features: [
      "Beauty brand presentation",
      "Service showcase",
      "Responsive design",
      "Modern visual layout",
    ],
    image: "/images/projects/aurelle-beauty.png",
    link: "https://aurelle-beautys.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    slug: "kacha-auto",
    name: "Kacha Auto",
    category: "Automotive Website",
    number: "06",
    description:
      "A digital automotive platform designed to showcase vehicles and provide an online experience for car enthusiasts and buyers.",
    overview:
      "An automotive platform designed to present vehicles and provide visitors with an organised digital experience.",
    features: [
      "Automotive content presentation",
      "Vehicle showcase",
      "Responsive interface",
      "Structured navigation",
    ],
    image: "/images/projects/kacha-auto.png",
    link: "https://kacha-auto.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    slug: "vacancy-ng",
    name: "Vacancy.ng",
    category: "Job Platform",
    number: "07",
    description:
      "A digital platform connecting job seekers with employment opportunities.",
    overview:
      "A job platform designed to connect people looking for employment with available opportunities.",
    features: [
      "Job opportunity presentation",
      "Job seeker experience",
      "Structured platform interface",
      "Responsive design",
    ],
    image: "/images/projects/vacancy.png",
    link: "https://vacancy.ng/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    slug: "alpha-pip-network",
    name: "AlphaPip Network",
    category: "Cryptocurrency & FinTech Website",
    number: "08",
    description:
      "A financial services platform presented around cryptocurrency, digital asset security, and investment management.",
    overview:
      "A financial services website designed to present the platform's services and digital asset offerings.",
    features: [
      "Financial services presentation",
      "Cryptocurrency-related content",
      "Structured information layout",
      "Responsive interface",
    ],
    image: "/images/projects/alpha-pip-network.png",
    link: "https://alphapipnetwork.com/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    slug: "frey-digitals",
    name: "Frey Digitals",
    category: "Affiliate Marketing Website",
    number: "09",
    description:
      "A digital platform for an affiliate marketer, designed to showcase digital products, promote offers, and connect visitors with opportunities.",
    overview:
      "A frontend website designed to showcase digital products, communicate promotional offers and connect visitors with affiliate opportunities.",
    features: [
      "Digital product presentation",
      "Promotional content",
      "Affiliate marketing information",
      "Responsive design",
    ],
    image: "/images/projects/shop-with-frey.png",
    link: "https://shop-with-frey.vercel.app/",
    stack: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    slug: "gidpmi",
    name: "GIDPMI",
    category: "Church Website",
    number: "10",
    description:
      "A digital platform created to establish an online presence for the organisation.",
    overview:
      "A church website created to provide an online platform for sharing information and presenting the church's identity.",
    features: [
      "Church information",
      "Content presentation",
      "Responsive interface",
      "Easy navigation",
    ],
    image: "/images/projects/gidpmi.png",
    link: "https://gidpmi.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    slug: "jj-veey-4ever",
    name: "JJ & Veey 4Ever",
    category: "Wedding Website",
    number: "11",
    description:
      "A personalised digital experience created to celebrate a special story and memorable moments.",
    overview:
      "A personalised wedding website designed to celebrate a couple and provide a dedicated digital space for their special occasion.",
    features: [
      "Personalised wedding experience",
      "Couple's story presentation",
      "Wedding information",
      "Responsive design",
    ],
    image: "/images/projects/jjveey.png",
    link: "https://jjveey4ever.vercel.app/",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
  },
];

export default function ProjectDetails() {
  const { slug } = useParams();

  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;

  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  if (!project) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#080D18] px-6 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
          404 / Not Found
        </span>
        <h1 className="mt-5 text-4xl font-bold text-[#EAF3FF]">
          Project not found
        </h1>
        <p className="mt-4 max-w-md text-[#A9B9CF]">
          Sorry, we couldn't find the project you're looking for.
        </p>
        <Link
          to="/portfolio"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00D5FF] px-6 py-3 font-semibold text-[#080D18] transition hover:bg-white"
        >
          <ArrowLeft size={17} />
          Back to portfolio
        </Link>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-[#080D18] pb-24 pt-28 sm:pt-32">
      <section className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Back navigation */}
        <Link
          to="/portfolio"
          className="group inline-flex items-center gap-3 text-sm text-[#A9B9CF] transition hover:text-[#00D5FF]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243954] transition group-hover:border-[#00D5FF] group-hover:bg-[#00D5FF]/10">
            <ArrowLeft size={16} />
          </span>
          Back to all projects
        </Link>

        {/* Project introduction */}
        <div className="relative mt-16 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#00D5FF]/20 bg-[#00D5FF]/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#00D5FF]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D5FF]">
                {project.category}
              </span>
            </div>

            <div className="mt-7 flex items-start gap-4">
              <span className="hidden pt-3 text-sm font-semibold tracking-widest text-[#52677F] sm:block">
                / {project.number}
              </span>

              <div>
                <h1 className="text-5xl font-bold tracking-tight text-[#EAF3FF] sm:text-6xl lg:text-7xl">
                  {project.name}
                  <span className="text-[#00D5FF]">.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#A9B9CF] sm:text-lg">
                  {project.description}
                </p>
              </div>
            </div>
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#00D5FF] px-7 py-4 text-sm font-bold text-[#080D18] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_10px_35px_rgba(0,213,255,0.18)]"
          >
            Visit Live Website
            <ExternalLink size={17} />
          </a>
        </div>

        {/* Project screenshot */}
        <div className="relative mt-16">
          <div className="absolute -inset-5 rounded-4xl bg-[#00D5FF]/5 blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl border border-[#30445F] bg-[#14243A] shadow-2xl sm:rounded-3xl">
            <div className="flex h-12 items-center justify-between border-b border-[#30445F] bg-[#101D30] px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
              </div>
              <span className="text-xs text-[#73869F]">
                {project.name} — Project Preview
              </span>
              <Monitor size={16} className="text-[#73869F]" />
            </div>

            <img
              src={project.image}
              alt={`${project.name} website preview`}
              className="w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Overview and details */}
        <div className="mt-24 grid gap-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#00D5FF]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00D5FF]">
                The project
              </span>
            </div>

            <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight text-[#EAF3FF] sm:text-4xl">
              Bringing ideas to life through thoughtful development.
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#A9B9CF]">
              {project.overview}
            </p>

            {/* Features */}
            <div className="mt-16">
              <div className="flex items-center gap-3">
                <Sparkles size={19} className="text-[#00D5FF]" />
                <h3 className="text-xl font-bold text-[#EAF3FF]">
                  Key features
                </h3>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {project.features.map((feature, index) => (
                  <div
                    key={feature}
                    className="group flex items-start gap-4 rounded-2xl border border-[#243954] bg-[#101D30]/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#00D5FF]/50 hover:bg-[#14243A]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00D5FF]/10 text-[#00D5FF]">
                      <CheckCircle2 size={18} />
                    </span>

                    <div>
                      <span className="text-xs font-semibold text-[#52677F]">
                        FEATURE 0{index + 1}
                      </span>
                      <p className="mt-2 text-sm font-medium leading-6 text-[#EAF3FF]">
                        {feature}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project information panel */}
          <aside className="h-fit rounded-3xl border border-[#30445F] bg-linear-to-b from-[#14243A] to-[#0D1727] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00D5FF]/10 text-[#00D5FF]">
                <Layers3 size={20} />
              </span>
              <div>
                <h3 className="font-bold text-[#EAF3FF]">
                  Project information
                </h3>
                <p className="mt-1 text-xs text-[#73869F]">At a glance</p>
              </div>
            </div>

            <div className="my-8 h-px bg-[#30445F]" />

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#73869F]">
                Project name
              </p>
              <p className="mt-2 font-semibold text-[#EAF3FF]">
                {project.name}
              </p>
            </div>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#73869F]">
                Category
              </p>
              <p className="mt-2 text-sm text-[#A9B9CF]">{project.category}</p>
            </div>

            <div className="my-8 h-px bg-[#30445F]" />

            <div className="flex items-center gap-2">
              <Code2 size={17} className="text-[#00D5FF]" />
              <p className="text-sm font-bold text-[#EAF3FF]">
                Technologies used
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-[#30445F] bg-[#080D18]/70 px-3 py-2 text-xs font-medium text-[#A9B9CF] transition hover:border-[#00D5FF]/50 hover:text-[#00D5FF]"
                >
                  {technology}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 flex w-full items-center justify-center gap-2 rounded-full bg-[#00D5FF] px-5 py-4 text-sm font-bold text-[#080D18] transition duration-300 hover:bg-white"
            >
              Explore Live Project
              <ArrowUpRight size={18} />
            </a>
          </aside>
        </div>

        {/* Previous and next projects */}
        <div className="mt-24 border-t border-[#243954] pt-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#00D5FF]">
                Keep exploring
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#EAF3FF]">
                More projects
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="hidden items-center gap-2 text-sm font-semibold text-[#A9B9CF] transition hover:text-[#00D5FF] sm:inline-flex"
            >
              All projects <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {previousProject ? (
              <Link
                to={`/portfolio/${previousProject.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#243954] bg-[#101D30]/70 p-6 transition hover:border-[#00D5FF]/50 hover:bg-[#14243A]"
              >
                <div>
                  <span className="text-xs text-[#73869F]">
                    PREVIOUS PROJECT
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#EAF3FF] transition group-hover:text-[#00D5FF]">
                    {previousProject.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#73869F]">
                    {previousProject.category}
                  </p>
                </div>
                <ArrowLeft
                  size={20}
                  className="text-[#00D5FF] transition group-hover:-translate-x-1"
                />
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#243954] bg-[#101D30]/70 p-6 text-right transition hover:border-[#00D5FF]/50 hover:bg-[#14243A]"
              >
                <div className="ml-auto">
                  <span className="text-xs text-[#73869F]">NEXT PROJECT</span>
                  <h3 className="mt-3 text-lg font-bold text-[#EAF3FF] transition group-hover:text-[#00D5FF]">
                    {nextProject.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#73869F]">
                    {nextProject.category}
                  </p>
                </div>
                <ArrowRight
                  size={20}
                  className="ml-5 shrink-0 text-[#00D5FF] transition group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>
        </div>

        {/* Final CTA */}
        <div className="relative mt-24 overflow-hidden rounded-3xl border border-[#00D5FF]/20 bg-[#101D30] px-7 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#00D5FF]/10 blur-[90px]" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#00D5FF]/5 blur-[90px]" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D5FF]/20 bg-[#00D5FF]/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#00D5FF]">
              <Sparkles size={14} />
              Let's build something great
            </span>

            <h2 className="mt-7 text-3xl font-bold leading-tight text-[#EAF3FF] sm:text-5xl">
              Have an idea?
              <br />
              <span className="text-[#00D5FF]">Let's bring it to life.</span>
            </h2>

            <p className="mt-6 leading-8 text-[#A9B9CF]">
              Whether you're building a brand, launching a business or
              celebrating a special moment, let's create an experience that
              stands out.
            </p>

            <Link
              to="/#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#00D5FF] px-8 py-4 text-sm font-bold text-[#080D18] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Start a Project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
