import { useCallback, useMemo, useState } from "react";
import { ArrowUpRight, Eye, Info } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import { projects, type Project } from "../data/content";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const closeModal = useCallback(() => setSelected(null), []);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-electric/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Concept Projects That Showcase"
          highlight="Our Craft"
          description="A selection of demo projects that illustrate the design and development approach we bring to every website."
        />

        {/* Demo disclaimer */}
        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div className="glass flex items-start gap-3 rounded-2xl px-5 py-4 text-sm text-white/70 sm:items-center">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric-300 sm:mt-0" />
            <p>
              <span className="font-semibold text-white">All projects below are Demo Projects.</span> They are sample
              concepts created to demonstrate our capabilities and are not live client websites.
            </p>
          </div>
        </Reveal>

        {/* Filters */}
        <Reveal className="mt-10">
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "border-electric-400 bg-electric text-white shadow-lg shadow-electric/30"
                      : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 120}>
              <article className="glass card-hover group flex h-full flex-col overflow-hidden rounded-[1.75rem]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.tagline} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />

                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-electric-200 backdrop-blur-md ring-1 ring-white/10">
                      Demo Project
                    </span>
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-electric px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-electric/40">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-300">{project.tagline}</p>
                  <h3 className="font-display mt-2 text-2xl font-semibold leading-tight">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="btn-primary flex-1 !px-5 !py-3 text-sm"
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                    </button>
                    <a href="#contact" className="btn-ghost flex-1 !px-5 !py-3 text-sm">
                      Similar Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </section>
  );
}
