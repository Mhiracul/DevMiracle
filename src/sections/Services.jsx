import {
  ArrowUpRight,
  Cake,
  Heart,
  BriefcaseBusiness,
  ShoppingBag,
  UserRound,
  CalendarDays,
  CalendarCheck,
  PanelsTopLeft,
  Code2,
} from "lucide-react";

const services = [
  {
    icon: Cake,
    title: "Birthday Websites",
    description:
      "Beautiful, interactive digital surprises that make birthdays unforgettable.",
    tag: "For special moments",
  },
  {
    icon: Heart,
    title: "Wedding Websites",
    description:
      "Elegant wedding websites for your story, guests, RSVPs and celebrations.",
    tag: "For your love story",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Websites",
    description:
      "Professional websites that build credibility and help businesses grow.",
    tag: "For businesses",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Websites",
    description:
      "Online stores designed to showcase products and make selling easier.",
    tag: "For online stores",
  },
  {
    icon: UserRound,
    title: "Personal Portfolios",
    description:
      "Distinctive online portfolios that tell your story and showcase your work.",
    tag: "For professionals",
  },
  {
    icon: CalendarDays,
    title: "Event Websites",
    description:
      "Dedicated digital spaces for conferences, launches and special events.",
    tag: "For events",
  },
  {
    icon: CalendarCheck,
    title: "Booking Websites",
    description:
      "Make it easier for customers to explore services and book appointments.",
    tag: "For service providers",
  },
  {
    icon: PanelsTopLeft,
    title: "Landing Pages",
    description:
      "Focused, compelling pages built around a product, campaign or offer.",
    tag: "For big ideas",
  },
  {
    icon: Code2,
    title: "Custom Web Applications",
    description:
      "Purpose-built web applications designed around your unique business needs.",
    tag: "For ambitious ideas",
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 py-28 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
              What I do
            </p>
            <h2 className="max-w-2xl text-4xl font-bold leading-tight text-[#EAF3FF] md:text-5xl">
              Digital solutions for{" "}
              <span className="text-[#00D5FF]">every kind of idea.</span>
            </h2>
          </div>

          <a
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-[#00D5FF] transition hover:gap-4"
          >
            Explore all services <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, tag }, index) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-[#243954] bg-[#14243A]/50 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#00D5FF]/60 hover:bg-[#14243A]"
            >
              <div className="absolute right-5 top-5 text-sm text-[#60758F]">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D5FF]/10 text-[#00D5FF] transition group-hover:bg-[#00D5FF] group-hover:text-[#080D18]">
                <Icon size={23} />
              </div>

              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#00D5FF]">
                {tag}
              </p>

              <h3 className="text-xl font-semibold text-[#EAF3FF]">{title}</h3>

              <p className="mt-3 leading-7 text-[#A9B9CF]">{description}</p>

              <div className="mt-6 flex items-center justify-end text-[#60758F] transition group-hover:text-[#00D5FF]">
                <ArrowUpRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
