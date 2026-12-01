import { ArrowUpRight, Check } from "lucide-react";

const packages = [
  {
    name: "Essential",
    description: "Perfect for individuals, startups and simple projects.",
    price: "$250",
    label: "Starting at",
    features: [
      "Up to 3 pages",
      "Custom responsive design",
      "Contact information",
      "Basic animations",
      "Social media integration",
      "Website deployment",
    ],
  },
  {
    name: "Professional",
    description: "For established brands and businesses ready to stand out.",
    price: "$650",
    label: "Starting at",
    popular: true,
    features: [
      "Up to 7 pages",
      "Custom UI/UX design",
      "Responsive development",
      "Contact forms and integrations",
      "Animations and interactions",
      "Basic SEO setup",
      "Website deployment",
    ],
  },
  {
    name: "Advanced",
    description: "For ambitious ideas that need advanced functionality.",
    price: "$1,500",
    label: "Starting at",
    features: [
      "Custom number of pages",
      "Advanced functionality",
      "Database integration",
      "Authentication where required",
      "Payment integration",
      "Admin dashboard where required",
      "Testing and deployment",
    ],
  },
];

export default function PricingPreview() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#00D5FF]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            Investment
          </p>

          <h2 className="text-4xl font-bold leading-tight text-[#EAF3FF] md:text-5xl">
            Quality digital experiences,{" "}
            <span className="text-[#00D5FF]">thoughtfully priced.</span>
          </h2>

          <p className="mt-5 leading-7 text-[#A9B9CF]">
            Every project is different. Here's a starting point to help you
            understand what working together could look like.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((item) => (
            <div
              key={item.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                item.popular
                  ? "border-[#00D5FF] bg-[#14243A] shadow-[0_0_50px_rgba(0,213,255,0.08)]"
                  : "border-[#243954] bg-[#101b2b]"
              }`}
            >
              {item.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#00D5FF] px-4 py-1 text-xs font-bold text-[#080D18]">
                  MOST POPULAR
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-[#EAF3FF]">
                  {item.name}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-[#A9B9CF]">
                  {item.description}
                </p>
              </div>

              <div className="my-8 border-b border-[#2b4059] pb-8">
                <p className="text-xs uppercase tracking-wider text-[#A9B9CF]">
                  {item.label}
                </p>
                <p className="mt-2 text-5xl font-bold tracking-tight text-[#EAF3FF]">
                  {item.price}
                  <span className="text-sm font-normal text-[#A9B9CF]">
                    {" "}
                    USD+
                  </span>
                </p>
              </div>

              <p className="mb-5 text-sm font-semibold text-[#EAF3FF]">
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
                href="/contact"
                className={`mt-9 flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition ${
                  item.popular
                    ? "bg-[#00D5FF] text-[#080D18] hover:bg-[#66e8ff]"
                    : "border border-[#2b4059] text-[#EAF3FF] hover:border-[#00D5FF] hover:text-[#00D5FF]"
                }`}
              >
                Get started <ArrowUpRight size={18} />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-[#A9B9CF]">
          Need something different?{" "}
          <a href="/contact" className="font-semibold text-[#00D5FF]">
            Let's discuss your project.
          </a>
        </p>
      </div>
    </section>
  );
}
