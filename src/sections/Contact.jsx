import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          "form-name": "project-inquiry",
          ...form,
        }).toString(),
      });

      if (!response.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      setSubmitError(
        "Your inquiry could not be sent. Please try again or contact me on WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-[#2b4059] bg-[#080D18] px-4 py-3.5 text-sm text-[#EAF3FF] outline-none transition placeholder:text-[#60758F] focus:border-[#00D5FF]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[#00D5FF]/5 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5FF]">
            Let's connect
          </p>

          <h2 className="text-4xl font-bold leading-tight text-[#EAF3FF] md:text-5xl">
            Have an idea?
            <span className="block text-[#00D5FF]">Let's build it.</span>
          </h2>

          <p className="mt-6 max-w-md leading-8 text-[#A9B9CF]">
            Whether you have a clear vision or just the beginning of an idea,
            I'd love to hear about it. Let's create something meaningful
            together.
          </p>

          <div className="mt-10 space-y-5">
            <a
              href="mailto:contact@devmiracle.com.ng"
              className="flex items-center gap-4 text-[#EAF3FF] transition hover:text-[#00D5FF]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#243954] bg-[#14243A] text-[#00D5FF]">
                <Mail size={20} />
              </span>
              <span>
                <span className="block text-xs text-[#A9B9CF]">Email me</span>
                <span className="mt-1 block font-medium">
                  contact@devmiracle.com.ng
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/2349153070499"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-[#EAF3FF] transition hover:text-[#00D5FF]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#243954] bg-[#14243A] text-[#00D5FF]">
                <MessageCircle size={20} />
              </span>
              <span>
                <span className="block text-xs text-[#A9B9CF]">
                  Prefer WhatsApp?
                </span>
                <span className="mt-1 block font-medium">Let's chat</span>
              </span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#243954] bg-[#101b2b] p-6 md:p-9">
          {submitted ? (
            <div className="flex min-h-100 flex-col items-center justify-center text-center">
              <CheckCircle2 size={48} className="text-[#00D5FF]" />
              <h3 className="mt-5 text-2xl font-bold text-[#EAF3FF]">
                Your inquiry has been sent!{" "}
              </h3>
              <p className="mt-3 max-w-sm leading-7 text-[#A9B9CF]">
                Thank you for reaching out! I've received your project inquiry
                and will get back to you soon.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-[#00D5FF]"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold text-[#EAF3FF]">
                Tell me about your project
              </h3>
              <p className="mt-2 text-sm text-[#A9B9CF]">
                Share a few details and let's get started.
              </p>

              <form
                name="project-inquiry"
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >
                <input type="hidden" name="form-name" value="project-inquiry" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-[#A9B9CF]">
                      Your name
                    </label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-[#A9B9CF]">
                      Email address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-[#A9B9CF]">
                      What do you need?
                    </label>
                    <select
                      required
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select a service</option>
                      <option>Birthday Website</option>
                      <option>Wedding Website</option>
                      <option>Business Website</option>
                      <option>E-commerce Website</option>
                      <option>Personal Portfolio</option>
                      <option>Event Website</option>
                      <option>Booking Website</option>
                      <option>Landing Page</option>
                      <option>Custom Web Application</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-[#A9B9CF]">
                      Estimated budget (USD)
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select your budget</option>
                      <option>Below $250</option>
                      <option>$250 – $500</option>
                      <option>$500 – $1,000</option>
                      <option>$1,000 – $2,500</option>
                      <option>$2,500+</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[#A9B9CF]">
                    Tell me about your project
                  </label>
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="What are you looking to build?"
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                {submitError && (
                  <p className="text-sm text-red-400">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00D5FF] px-6 py-4 font-bold text-[#080D18] transition hover:bg-[#66e8ff] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send project inquiry"}
                  {!submitting && <Send size={18} />}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
