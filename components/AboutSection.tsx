import { PROFILE } from '@/data/portfolio'

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/75 p-6 shadow-xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
          Academic &amp; Learning Profile
        </p>
        <h2
          id="about-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          About Me
        </h2>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-200 sm:text-base">
          {PROFILE.aboutParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-sky-400/25 bg-slate-950/60 p-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
          <span className="font-semibold text-sky-200">
            Development Transparency Note:
          </span>{' '}
          I am a student and beginner developer, not an experienced software
          engineer. My web development work relies on substantial AI assistance
          combined with my own code review, editing, and customization.
        </div>
      </div>
    </section>
  )
}
