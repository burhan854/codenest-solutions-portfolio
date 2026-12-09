import { CheckCircle2, Handshake, Layers3, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { images } from "../data/content";

const pillars = [
  {
    icon: Target,
    title: "Business-First Thinking",
    text: "Every layout, feature and line of code is tied to a clear business goal, from generating enquiries to building trust.",
  },
  {
    icon: Layers3,
    title: "Craftsmanship in Code",
    text: "We write clean, scalable and well-documented code that is easy to maintain and ready to grow with your company.",
  },
  {
    icon: Handshake,
    title: "Transparent Collaboration",
    text: "You stay informed at every stage, with clear milestones, open communication and feedback built into the process.",
  },
];

const highlights = [
  "Custom-designed websites, never generic templates",
  "Mobile, tablet and desktop experiences tested end to end",
  "Performance, accessibility and SEO built in from the start",
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image column */}
          <Reveal className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-electric/30 to-transparent blur-2xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] p-2.5">
              <img
                src={images.about}
                alt="Team of professionals collaborating at workstations"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
              />
              <div className="absolute inset-2.5 rounded-[1.5rem] bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            </div>

            <div className="glass absolute -bottom-6 left-4 right-4 rounded-3xl p-5 shadow-2xl sm:left-auto sm:right-8 sm:w-72">
              <p className="font-display text-lg font-semibold">Digital-first. Results-driven.</p>
              <p className="mt-1 text-sm text-white/60">
                A focused studio dedicated to professional websites for ambitious businesses.
              </p>
            </div>
          </Reveal>

          {/* Content column */}
          <div className="flex flex-col gap-8">
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="A Professional Website Agency Built for"
              highlight="Business Growth"
              description="CodeNest Solutions is a professional website development agency. We help companies of all sizes create websites that communicate their value clearly, look premium on every screen and turn visitors into lasting relationships."
            />

            <ul className="flex flex-col gap-4">
              {highlights.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 120} className="flex items-start gap-3 text-white/80">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-electric-300" />
                    <span>{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={i * 150}>
                <article className="glass card-hover group h-full rounded-3xl p-8">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-navy-700 shadow-lg shadow-electric/30 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-6 w-6 text-white" />
                  </span>
                  <h3 className="font-display mt-6 text-xl font-semibold">{pillar.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{pillar.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
