import { ArrowUpRight, Code2, Lightbulb, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Thoughtful Development",
    description: "Clean, scalable and purposeful code behind every experience.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Turning ideas into digital experiences that feel different.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description: "Every interaction, colour and detail has a reason.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            A little about me
          </p>

          <h2 className="max-w-xl text-4xl font-bold leading-tight text-[#EAF3FF] md:text-5xl">
            I believe every great idea deserves a{" "}
            <span className="text-[#00D5FF]">beautiful digital home.</span>
          </h2>

          <p className="mt-7 leading-8 text-[#A9B9CF]">
            I'm Miracle, a creative developer passionate about building
            meaningful digital experiences. I combine thoughtful design with
            functional development to create websites and applications that
            don't just look good, but serve a purpose.
          </p>

          <p className="mt-4 leading-8 text-[#A9B9CF]">
            Whether it's celebrating a special milestone, establishing a
            business online, or bringing a bigger idea to life, I enjoy turning
            possibilities into something people can experience.
          </p>

          <a
            href="/portfolio"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00D5FF] transition hover:gap-4"
          >
            Explore my work <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-4">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex gap-5 rounded-2xl border border-[#243954] bg-[#14243A]/70 p-6 transition hover:border-[#00D5FF]/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00D5FF]/10 text-[#00D5FF]">
                <Icon size={23} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#EAF3FF]">
                  {title}
                </h3>
                <p className="mt-2 leading-7 text-[#A9B9CF]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
