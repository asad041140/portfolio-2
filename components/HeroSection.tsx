import { PROFILE } from '@/data/portfolio'

export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      <div className="animate-hero-enter mx-auto w-full max-w-3xl rounded-2xl border border-slate-700/70 bg-slate-900/75 p-7 text-center shadow-2xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-medium uppercase tracking-widest text-sky-300">
          {PROFILE.location}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {PROFILE.name}
        </h1>
        <p className="mt-3 text-base font-medium text-sky-200 sm:text-xl">
          {PROFILE.headline}
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {PROFILE.heroIntro}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto rounded-lg bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-sky-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto rounded-lg border border-slate-600 bg-slate-800/80 px-6 py-2.5 text-sm font-semibold text-slate-100 hover:border-sky-400/70 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}
