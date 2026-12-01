import CopyEmailButton from '@/components/CopyEmailButton'
import { PROFILE } from '@/data/portfolio'

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/75 p-6 text-center shadow-xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
          Get in Touch
        </p>
        <h2
          id="contact-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Contact
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
          For scholarship inquiries, academic correspondence, or questions
          regarding my portfolio, feel free to reach out directly by email.
        </p>

        <div className="mt-6 space-y-1 text-sm text-slate-200">
          <p>
            <span className="font-semibold text-white">Email:</span>{' '}
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-sm"
            >
              {PROFILE.email}
            </a>
          </p>
          <p>
            <span className="font-semibold text-white">Location:</span>{' '}
            {PROFILE.location}
          </p>
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="w-full sm:w-auto rounded-lg bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            Send Email
          </a>
          <CopyEmailButton email={PROFILE.email} />
        </div>
      </div>
    </section>
  )
}
