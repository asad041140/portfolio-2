import { SKILL_GROUPS } from '@/data/portfolio'

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/75 p-6 shadow-xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
          Verified Capabilities
        </p>
        <h2
          id="skills-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Skills
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Listed accurately by current learning stage and practical familiarity.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-700/70 bg-slate-950/65 p-5"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-300">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2.5"
                  >
                    <div className="text-sm font-medium text-white">
                      {item.name}
                    </div>
                    {item.note && (
                      <div className="mt-0.5 text-xs text-slate-300">
                        {item.note}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
