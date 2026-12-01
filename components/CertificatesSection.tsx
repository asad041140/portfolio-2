import CertificateGallery from '@/components/CertificateGallery'
import { CERTIFICATES } from '@/data/portfolio'

export default function CertificatesSection() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/75 p-6 shadow-xl backdrop-blur-md sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
          Verified Coursework Credentials
        </p>
        <h2
          id="certificates-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Certificates
        </h2>

        <CertificateGallery certificates={CERTIFICATES} />

        <p className="mt-5 text-xs leading-relaxed text-slate-300 sm:text-sm">
          Note: These certificates verify completion of introductory training
          courses; practical programming proficiency in Python is actively being
          developed at a beginner level.
        </p>
      </div>
    </section>
  )
}
