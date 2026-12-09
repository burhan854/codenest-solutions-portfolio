import { ArrowRight, CheckCircle2, Gauge, Smartphone, Search } from "lucide-react";
import { images } from "../data/content";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-32">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-electric/30 blur-[120px] animate-glow" />
        <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-navy-700/60 blur-[100px] animate-glow" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-electric/20 blur-[110px] animate-glow" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy */}
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <span className="eyebrow animate-fade-up" style={{ animationDelay: "0.05s" }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-300 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-300" />
            </span>
            Web Development Agency
          </span>

          <h1
            className="font-display mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            Building Digital Experiences That{" "}
            <span className="text-gradient">Drive Growth.</span>
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg animate-fade-up"
            style={{ animationDelay: "0.25s" }}
          >
            CodeNest Solutions designs and develops business, corporate and custom websites that look premium,
            load fast and give your brand a clear path to growth.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row animate-fade-up" style={{ animationDelay: "0.35s" }}>
            <a href="#contact" className="btn-primary">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#portfolio" className="btn-ghost">
              View Our Work
            </a>
          </div>

          <ul
            className="mt-10 grid grid-cols-1 gap-3 text-sm text-white/70 sm:grid-cols-3 animate-fade-up"
            style={{ animationDelay: "0.45s" }}
          >
            {["Responsive design", "Clean, modern code", "Conversion-focused"].map((item) => (
              <li key={item} className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="h-4 w-4 text-electric-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-electric/40 via-transparent to-electric-300/20 blur-2xl" />

          <div className="glass relative rounded-[2rem] p-3 shadow-2xl shadow-electric/20 animate-float">
            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img
                src={images.hero}
                alt="Developer workspace with multiple monitors displaying code"
                className="aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/3]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            </div>

            {/* Floating metric cards */}
            <div className="glass absolute -left-3 top-8 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:flex animate-float-slow">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/25 text-electric-200">
                <Gauge className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-white/50">Performance</p>
                <p className="font-display text-sm font-semibold">Optimized Build</p>
              </div>
            </div>

            <div className="glass absolute -right-3 bottom-10 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:flex animate-float">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/25 text-electric-200">
                <Smartphone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-white/50">Experience</p>
                <p className="font-display text-sm font-semibold">Fully Responsive</p>
              </div>
            </div>

            <div className="glass absolute bottom-6 left-6 hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-white/80 md:flex">
              <Search className="h-3.5 w-3.5 text-electric-300" />
              SEO-ready structure
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="relative mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div className="glass overflow-hidden rounded-full py-4">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-sm font-medium uppercase tracking-[0.25em] text-white/40">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-12">
                <span>Business Websites</span>
                <span className="text-electric-300">✦</span>
                <span>Corporate Websites</span>
                <span className="text-electric-300">✦</span>
                <span>Company Websites</span>
                <span className="text-electric-300">✦</span>
                <span>Custom Business Solutions</span>
                <span className="text-electric-300">✦</span>
                <span>Modern Web Technologies</span>
                <span className="text-electric-300">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
