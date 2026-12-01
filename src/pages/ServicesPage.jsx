import {
  Cake,
  Heart,
  BriefcaseBusiness,
  ShoppingBag,
  UserRound,
  CalendarDays,
  CalendarCheck,
  PanelsTopLeft,
  Code2,
  ArrowUpRight,
  Check,
} from "lucide-react";

const services = [
  {
    icon: Cake,
    title: "Birthday Websites",
    price: "From $150",
    description:
      "Turn someone's special day into a beautiful digital experience they'll never forget.",
    features: [
      "Personalised birthday design",
      "Photo gallery and memories",
      "Birthday messages and surprises",
      "Music and interactive elements",
    ],
  },
  {
    icon: Heart,
    title: "Wedding Websites",
    price: "From $250",
    description:
      "A beautiful online home for your love story, wedding details, and guests.",
    features: [
      "Couple's story and wedding details",
      "Event schedule and venue information",
      "Guest RSVP system",
      "Gift registry or contribution options",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Websites",
    price: "From $500",
    description:
      "Build credibility, showcase your services, and give your business a professional online presence.",
    features: [
      "Custom branded design",
      "Services and about pages",
      "Contact forms and integrations",
      "Mobile-friendly experience",
    ],
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Websites",
    price: "From $1,000",
    description:
      "Sell your products online with a smooth shopping experience designed to convert visitors into customers.",
    features: [
      "Product catalogue",
      "Shopping cart and checkout",
      "Payment gateway integration",
      "Order management features",
    ],
  },
  {
    icon: UserRound,
    title: "Personal Portfolios",
    price: "From $250",
    description:
      "Showcase your skills, experience, and work with a portfolio that makes a strong impression.",
    features: [
      "Personalised portfolio design",
      "Projects and experience showcase",
      "Contact section",
      "Responsive layout",
    ],
  },
  {
    icon: CalendarDays,
    title: "Event Websites",
    price: "From $350",
    description:
      "Give your event a central online space where guests can find information and stay updated.",
    features: [
      "Event information and schedule",
      "Venue and location details",
      "Registration or RSVP",
      "Photo gallery",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Booking Websites",
    price: "From $800",
    description:
      "Make it easier for customers to discover your services and request or schedule appointments.",
    features: [
      "Service listings",
      "Booking and appointment flow",
      "Customer enquiry forms",
      "Admin management features",
    ],
  },
  {
    icon: PanelsTopLeft,
    title: "Landing Pages",
    price: "From $250",
    description:
      "Focused, conversion-driven pages for products, campaigns, launches, and business offers.",
    features: [
      "Custom landing page design",
      "Clear call-to-action sections",
      "Lead capture forms",
      "Responsive optimisation",
    ],
  },
  {
    icon: Code2,
    title: "Custom Web Applications",
    price: "From $1,500",
    description:
      "Purpose-built web applications designed around your unique business processes and requirements.",
    features: [
      "Custom functionality",
      "Database integration",
      "User authentication where required",
      "Admin dashboard where required",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            What I Do
          </p>

          <h1 className="text-4xl font-bold leading-tight text-[#EAF3FF] sm:text-6xl">
            Digital solutions for
            <span className="text-[#00D5FF]"> ideas that matter.</span>
          </h1>

          <p className="mt-6 text-base leading-8 text-[#A9B9CF] sm:text-lg">
            From meaningful personal websites to powerful business platforms, I
            build digital experiences that look beautiful, work smoothly, and
            serve a purpose.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group flex flex-col rounded-3xl border border-white/10 bg-[#14243A]/50 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#00D5FF]/40"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00D5FF]/10 text-[#00D5FF] transition group-hover:bg-[#00D5FF] group-hover:text-[#080D18]">
                  <Icon size={27} />
                </div>

                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-semibold text-[#EAF3FF]">
                    {service.title}
                  </h2>
                </div>

                <p className="mb-4 text-sm font-semibold text-[#00D5FF]">
                  {service.price}
                </p>

                <p className="text-sm leading-7 text-[#A9B9CF]">
                  {service.description}
                </p>

                <div className="my-6 h-px bg-white/10" />

                <ul className="flex-1 space-y-4">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#A9B9CF]"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-[#00D5FF]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="/#contact"
                  className="mt-8 inline-flex items-center gap-2 border-t border-white/10 pt-6 text-sm font-semibold text-[#00D5FF] transition hover:gap-4"
                >
                  Enquire about this service
                  <ArrowUpRight size={17} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-20 rounded-3xl border border-[#00D5FF]/20 bg-linear-to-br from-[#14243A] to-[#080D18] p-8 text-center sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#00D5FF]">
            Have something different in mind?
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#EAF3FF] sm:text-4xl">
            Let's build something extraordinary.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#A9B9CF]">
            Tell me what you're thinking about. We can discuss your idea and
            figure out the right solution together.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00D5FF] px-7 py-4 font-semibold text-[#080D18] transition hover:bg-white"
          >
            Start a Project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
