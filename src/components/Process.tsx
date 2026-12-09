import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { images, processSteps } from "../data/content";

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="A Clear Path from Idea to"
          highlight="Launch"
          description="A structured, transparent workflow keeps every project on schedule, on budget and aligned with your goals."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Image */}
          <Reveal className="lg:col-span-2 lg:sticky lg:top-28 lg:self-start">
            <div className="glass relative overflow-hidden rounded-[2rem] p-2.5">
              <img
                src={images.process}
                alt="Planning session with wireframes and sticky notes on a whiteboard"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover sm:aspect-[16/11] lg:aspect-[4/5]"
              />
              <div className="absolute inset-2.5 rounded-[1.5rem] bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="font-display text-xl font-semibold">Structured. Transparent. Reliable.</p>
                <a href="#contact" className="btn-primary mt-5 !px-5 !py-2.5 text-sm">
                  Start Your Project <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Steps */}
          <ol className="relative flex flex-col gap-6 lg:col-span-3">
            <span className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-gradient-to-b from-electric via-electric/40 to-transparent" />

            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title}>
                  <Reveal delay={i * 100}>
                  <div className="glass card-hover group relative flex gap-6 rounded-3xl bg-navy-950/95 p-6 sm:p-7">
                    <div className="relative z-10 flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-2xl bg-navy-900 ring-1 ring-electric-400/40 transition-all duration-500 group-hover:bg-electric group-hover:ring-electric-300">
                      <Icon className="h-5 w-5 text-electric-200 group-hover:text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-xs font-semibold tracking-[0.2em] text-electric-300">
                          STEP {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-display mt-1.5 text-xl font-semibold">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/60">{step.description}</p>
                    </div>
                  </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
