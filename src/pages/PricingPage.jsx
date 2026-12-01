import { Check, ArrowUpRight, Sparkles } from "lucide-react";

const packages = [
  {
    name: "Essential",
    price: "$250",
    description:
      "For individuals and small projects that need a professional online presence.",
    features: [
      "Up to 3 pages",
      "Custom responsive design",
      "Mobile and tablet optimisation",
      "Contact information section",
      "Basic animations",
      "Social media integration",
      "Website deployment",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$650",
    description:
      "For growing businesses and brands ready for a more complete digital experience.",
    features: [
      "Up to 7 pages",
      "Custom UI/UX design",
      "Fully responsive development",
      "Contact forms and integrations",
      "Interactive animations",
      "Basic SEO setup",
      "Third-party integrations",
      "Website deployment",
    ],
    popular: true,
  },
  {
    name: "Advanced",
    price: "$1,500",
    description:
      "For businesses that need advanced functionality and custom digital solutions.",
    features: [
      "Custom number of pages",
      "Advanced functionality",
      "Database integration",
      "User authentication where required",
      "Payment gateway integration",
      "Admin dashboard where required",
      "Testing and optimisation",
      "Deployment and configuration",
    ],
    popular: false,
  },
];

const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Pricing depends on the type of website, number of pages, features, and integrations required. The packages on this page provide a starting point.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A simple website may take 1–2 weeks, while larger projects can take several weeks or more depending on the scope and feedback process.",
  },
  {
    question: "Do I need to pay for hosting and a domain separately?",
    answer:
      "Yes. Domain registration, hosting, paid subscriptions, and other third-party services are generally separate unless specifically included in your project quote.",
  },
  {
    question: "Can I request features outside the packages?",
    answer:
      "Absolutely. Packages are starting points. We can discuss your requirements and put together a custom quote for your project.",
  },
  {
    question: "Do you offer website maintenance?",
    answer:
      "Maintenance and ongoing support can be discussed as a separate arrangement depending on the website and the level of support you need.",
  },
];

export default function PricingPage() {
  return (
    <main className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            Transparent Pricing
          </p>

          <h1 className="text-4xl font-bold leading-tight text-[#EAF3FF] sm:text-6xl">
            Great work.
            <span className="text-[#00D5FF]"> Clear investment.</span>
          </h1>

          <p className="mt-6 text-base leading-8 text-[#A9B9CF] sm:text-lg">
            Every project deserves the right solution. Explore the packages
            below and find a starting point for bringing your idea to life.
          </p>
        </div>

        <div className="mt-16 grid items-stretch gap-7 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.name}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                item.popular
                  ? "border-[#00D5FF] bg-[#14243A] shadow-[0_0_45px_rgba(0,213,255,0.08)]"
                  : "border-white/10 bg-[#14243A]/40"
              }`}
            >
              {item.popular && (
                <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#00D5FF] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#080D18]">
                  <Sparkles size={14} />
                  Most Popular
                </div>
              )}

              <h2 className="text-xl font-bold text-[#EAF3FF]">{item.name}</h2>

              <p className="mt-3 min-h-14 text-sm leading-7 text-[#A9B9CF]">
                {item.description}
              </p>

              <div className="my-7">
                <p className="text-xs uppercase tracking-widest text-[#73869F]">
                  Starting at
                </p>
                <p className="mt-2 text-5xl font-bold text-[#EAF3FF]">
                  {item.price}
                  <span className="ml-2 text-sm font-normal text-[#A9B9CF]">
                    USD
                  </span>
                </p>
              </div>

              <div className="h-px bg-white/10" />

              <p className="mb-6 mt-7 text-sm font-semibold text-[#EAF3FF]">
                What's included
              </p>

              <ul className="flex-1 space-y-4">
                {item.features.map((feature) => (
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
                className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition ${
                  item.popular
                    ? "bg-[#00D5FF] text-[#080D18] hover:bg-white"
                    : "border border-white/15 text-[#EAF3FF] hover:border-[#00D5FF] hover:text-[#00D5FF]"
                }`}
              >
                Choose {item.name}
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-[#EAF3FF] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 leading-7 text-[#A9B9CF]">
            A few things you may want to know before getting started.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-[#14243A]/40 p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#EAF3FF]">
                {faq.question}
                <span className="text-xl text-[#00D5FF] transition group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#A9B9CF]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-[#00D5FF]/20 bg-[#14243A]/50 p-8 text-center sm:p-12">
          <h2 className="text-3xl font-bold text-[#EAF3FF]">
            Need something tailored to your vision?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#A9B9CF]">
            Let's discuss your requirements and create a solution that works for
            your goals and budget.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00D5FF] px-7 py-4 font-semibold text-[#080D18] transition hover:bg-white"
          >
            Request a Custom Quote
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
