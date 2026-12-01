import Image from 'next/image'
import { VERIFIED_PROJECTS, type ProjectStatus } from '@/data/portfolio'

const STATUS_BADGE_CLASSES: Record<ProjectStatus, string> = {
  Completed: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
  'In Progress': 'border-amber-400/35 bg-amber-500/10 text-amber-200',
}

export default function ProjectsSection() {
  const orderedProjects = [...VERIFIED_PROJECTS].sort((a, b) => {
    if (a.status === b.status) return 0
    return a.status === 'Completed' ? -1 : 1
  })

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/75 p-6 shadow-xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
          Verified Work &amp; Active Learning
        </p>
        <h2
          id="projects-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Projects
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Projects are listed with accurate completion statuses, without
          claiming unverified features or unavailable public links.
        </p>

        <div className="mt-6 space-y-6">
          {orderedProjects.map((project) => {
            const hasTechnologies =
              Array.isArray(project.technologies) &&
              project.technologies.length > 0
            const hasLinks = Boolean(project.liveUrl || project.repoUrl)

            return (
              <article
                key={project.title}
                className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <span
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${STATUS_BADGE_CLASSES[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>

                {project.screenshot && (
                  <div className="mt-4 overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
                    <Image
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      width={1200}
                      height={675}
                      referrerPolicy="no-referrer"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}

                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {project.summary}
                </p>

                {project.contribution && (
                  <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                      My Contribution &amp; Development Context
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {project.contribution}
                    </p>
                  </div>
                )}

                {project.availabilityNote && (
                  <p className="mt-4 rounded-lg border border-slate-800/90 bg-slate-900/50 px-4 py-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {project.availabilityNote}
                  </p>
                )}

                {hasTechnologies && (
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Technologies Verified in Repository
                    </h4>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {project.technologies!.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {hasLinks && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                      >
                        Published Website
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg border border-slate-600 bg-slate-800/80 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-sky-400/70 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                      >
                        GitHub Repository
                      </a>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
