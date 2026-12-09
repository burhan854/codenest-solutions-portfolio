import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { technologies, technologyHighlights } from "../data/content";

export default function Technologies() {
  return (
    <section id="technologies" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technologies"
          title="The Tools Behind Our"
          highlight="Modern Websites"
          description="We rely on proven, widely adopted web technologies to build fast, secure and future-ready websites."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {technologies.map((tech, i) => (
            <Reveal key={tech.name} delay={(i % 4) * 90}>
              <article className="glass card-hover group flex h-full flex-col rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span
                    className="font-display flex h-12 min-w-12 items-center justify-center rounded-2xl px-2 text-xs font-bold text-ink shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 sm:text-sm"
                    style={{ backgroundColor: tech.color, boxShadow: `0 10px 30px -10px ${tech.color}` }}
                  >
                    {tech.short}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white/20 transition-colors duration-500 group-hover:bg-electric-300" />
                </div>
                <h3 className="font-display mt-6 text-lg font-semibold">{tech.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{tech.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <ul className="flex flex-wrap justify-center gap-3">
            {technologyHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="glass flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-white/80"
                >
                  <Icon className="h-4 w-4 text-electric-300" />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
