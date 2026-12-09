import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { services } from "../data/content";

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Websites Designed for"
          highlight="Every Business Stage"
          description="From a first professional web presence to a fully custom business platform, we deliver websites that look premium and perform with purpose."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 120} className="h-full">
                <article className="glass card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-7">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-electric/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-40" />

                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-400/30 bg-electric/15 text-electric-200 transition-all duration-500 group-hover:bg-electric group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>

                  <h3 className="font-display relative mt-6 text-xl font-semibold leading-snug">{service.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-white/60">{service.description}</p>

                  <ul className="relative mt-6 flex flex-col gap-3 border-t border-white/10 pt-6">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-white/75">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-electric/20">
                          <Check className="h-3 w-3 text-electric-200" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="relative mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-electric-300 transition-all duration-300 hover:gap-3 hover:text-white"
                  >
                    Discuss this service <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
