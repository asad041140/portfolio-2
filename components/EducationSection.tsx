import { EDUCATION_RECORDS, LANGUAGES } from '@/data/portfolio'

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/75 p-6 shadow-xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
          Academic Background
        </p>
        <h2
          id="education-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Education
        </h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {EDUCATION_RECORDS.map((record) => (
            <article
              key={record.level}
              className="rounded-xl border border-slate-700/70 bg-slate-950/65 p-5"
            >
              <span className="inline-block rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-200">
                {record.status}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {record.level}
              </h3>
              {record.institution && (
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {record.institution}
                </p>
              )}
              <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
                {record.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-slate-700/60 bg-slate-950/50 px-5 py-4 text-sm text-slate-200">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
            Language Proficiency
          </h3>
          <ul className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
            {LANGUAGES.map((item) => (
              <li key={item.language} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                />
                <span>
                  <span className="font-semibold text-white">
                    {item.language}
                  </span>{' '}
                  — {item.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
