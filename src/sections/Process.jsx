import {
  MessageCircle,
  ClipboardList,
  Palette,
  Code2,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Let's Talk",
    description:
      "We start with a conversation about your idea, goals, audience and what you want to achieve.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Plan & Strategy",
    description:
      "I define the project scope, features, timeline and investment so we both know what to expect.",
  },
  {
    number: "03",
    icon: Palette,
    title: "Design",
    description:
      "Your idea takes visual shape through a thoughtful design that reflects your brand and vision.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Development",
    description:
      "I bring the approved design to life with responsive development and the functionality your project needs.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Launch",
    description:
      "After testing and final approval, your website goes live and is ready for the world.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            How it works
          </p>

          <h2 className="text-4xl font-bold leading-tight text-[#EAF3FF] md:text-5xl">
            From the first idea to{" "}
            <span className="text-[#00D5FF]">the final launch.</span>
          </h2>

          <p className="mt-5 leading-7 text-[#A9B9CF]">
            A straightforward, collaborative process designed to make bringing
            your vision to life as smooth as possible.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <div
              key={number}
              className="group relative rounded-2xl border border-[#243954] bg-[#101b2b] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00D5FF]/60"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D5FF]/10 text-[#00D5FF] transition group-hover:bg-[#00D5FF] group-hover:text-[#080D18]">
                  <Icon size={22} />
                </div>

                <span className="text-sm font-semibold tracking-widest text-[#60758F]">
                  {number}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[#EAF3FF]">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-[#A9B9CF]">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#243954] bg-[#14243A]/60 p-7 md:flex-row md:p-9">
          <div>
            <h3 className="text-xl font-bold text-[#EAF3FF]">
              Have an idea in mind?
            </h3>
            <p className="mt-2 text-sm text-[#A9B9CF]">
              Let's turn it into something extraordinary.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00D5FF] px-6 py-3.5 font-bold text-[#080D18] transition hover:bg-[#66e8ff]"
          >
            Start a project <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
