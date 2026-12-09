import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Info, X } from "lucide-react";
import type { Project } from "../data/content";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to close, lock background scroll, move focus into the dialog
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const goToContact = () => {
    onClose();
    // Let the modal unmount before scrolling to the contact section
    requestAnimationFrame(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[60] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="modal-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] border border-white/10 bg-navy-950 shadow-2xl shadow-electric/20 sm:max-w-4xl sm:rounded-[2rem]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-ink/70 text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-electric"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/8] w-full overflow-hidden sm:rounded-t-[2rem]">
          <img src={project.image} alt={`${project.title} concept preview`} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
        </div>

        <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-5">
          <div className="md:col-span-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-electric/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-electric-200 ring-1 ring-electric-400/40">
                Demo Project
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10">
                {project.category}
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-electric-300">{project.tagline}</p>
            <h3 id="project-modal-title" className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-5 leading-relaxed text-white/65">{project.description}</p>

            <h4 className="font-display mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Key Features
            </h4>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-white/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <aside className="flex flex-col gap-5 md:col-span-2">
            <div className="glass rounded-2xl p-5">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
                Technology
              </h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full bg-electric/15 px-3 py-1.5 text-xs font-medium text-electric-100 ring-1 ring-electric-400/30">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 rounded-2xl border border-electric-400/20 bg-electric/5 p-5 text-sm text-white/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />
              <p>
                This is a sample concept created to showcase our design and development capabilities. It is not a live
                client website.
              </p>
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-2">
              <button type="button" onClick={goToContact} className="btn-primary w-full">
                Start a Similar Project
                <ArrowRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={onClose} className="btn-ghost w-full">
                Close
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
