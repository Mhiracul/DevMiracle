import { ArrowDown, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080D18] px-5 pb-20 pt-32 lg:px-8">
      {/* Background effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-125 w-125 rounded-full bg-[#00D5FF]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-100 w-100 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#00D5FF]/20 bg-[#00D5FF]/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00D5FF]" />
            <span className="text-xs font-medium tracking-wider text-[#00D5FF]">
              CREATIVE DEVELOPER & WEB DESIGNER
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Turning ideas into{" "}
            <span className="text-[#00D5FF]">digital experiences.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#A9B9CF] sm:text-lg">
            I design and develop beautiful, functional websites that bring ideas
            to life, celebrate special moments, and help businesses grow. From a
            simple birthday surprise to a complete digital platform, let's build
            something extraordinary.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-3 rounded-full bg-[#00D5FF] px-7 py-4 font-semibold text-[#080D18] transition hover:-translate-y-1 hover:bg-white"
            >
              Explore My Work <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-[#00D5FF] hover:text-[#00D5FF]"
            >
              Start a Project
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap gap-10 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-white">Creative</p>
              <p className="mt-1 text-sm text-[#8293AA]">By design</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">Functional</p>
              <p className="mt-1 text-sm text-[#8293AA]">By development</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">Purposeful</p>
              <p className="mt-1 text-sm text-[#8293AA]">By intention</p>
            </div>
          </div>
        </div>

        {/* Decorative developer visual */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-full bg-[#00D5FF]/10 blur-[90px]" />

          <div className="relative overflow-hidden rounded-3xl border border-[#00D5FF]/20 bg-[#101B2D] p-6 shadow-2xl shadow-[#00D5FF]/5">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-[#8293AA]">devmiracle.jsx</span>
              <Code2 className="text-[#00D5FF]" size={19} />
            </div>

            <div className="space-y-5 py-8 font-mono text-sm">
              <p className="text-[#8293AA]">// A little about what I do</p>
              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-[#00D5FF]">developer</span> = {"{"}
              </p>
              <p className="pl-5 text-[#A9B9CF]">
                name: <span className="text-green-300">"Miracle"</span>,
              </p>
              <p className="pl-5 text-[#A9B9CF]">
                role:{" "}
                <span className="text-green-300">"Creative Developer"</span>,
              </p>
              <p className="pl-5 text-[#A9B9CF]">
                passion:{" "}
                <span className="text-green-300">"Building ideas"</span>,
              </p>
              <p className="pl-5 text-[#A9B9CF]">
                focus:{" "}
                <span className="text-green-300">"Digital experiences"</span>
              </p>
              <p>{"}"}</p>
              <div className="rounded-xl border border-[#00D5FF]/20 bg-[#00D5FF]/5 p-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="text-[#00D5FF]" size={20} />
                  <span className="text-[#00D5FF]">
                    Currently creating something great.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#14243A] p-4 shadow-xl sm:flex">
            <div className="rounded-xl bg-[#00D5FF]/10 p-3">
              <Code2 className="text-[#00D5FF]" />
            </div>
            <div>
              <p className="font-semibold text-white">Ideas to reality</p>
              <p className="text-xs text-[#8293AA]">One project at a time</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-[#8293AA] transition hover:text-[#00D5FF] sm:flex"
      >
        Scroll to explore <ArrowDown size={15} />
      </a>
    </section>
  );
}
