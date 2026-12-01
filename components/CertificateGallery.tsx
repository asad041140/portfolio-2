'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CertificateItem } from '@/data/portfolio'

interface CertificateGalleryProps {
  certificates: CertificateItem[]
}

export default function CertificateGallery({
  certificates,
}: CertificateGalleryProps) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const closeModal = useCallback(() => {
    setSelectedCert(null)
    requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    if (!selectedCert) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCert, closeModal])

  return (
    <>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {certificates.map((cert) => (
          <article
            key={cert.title}
            className="flex flex-col justify-between rounded-xl border border-slate-700/70 bg-slate-950/65 p-5"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-sky-300">
                {cert.category}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {cert.title}
              </h3>

              <dl className="mt-3 space-y-1 text-xs text-slate-300 sm:text-sm">
                <div>
                  <dt className="inline font-semibold text-slate-200">
                    Issuer:{' '}
                  </dt>
                  <dd className="inline">{cert.issuer}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-200">
                    Date:{' '}
                  </dt>
                  <dd className="inline">{cert.dateLabel}</dd>
                </div>
                {cert.certificateId && (
                  <div>
                    <dt className="inline font-semibold text-slate-200">
                      Certificate ID:{' '}
                    </dt>
                    <dd className="inline font-mono text-sky-200">
                      {cert.certificateId}
                    </dd>
                  </div>
                )}
              </dl>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {cert.note}
              </p>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget
                  setSelectedCert(cert)
                }}
                aria-label={`View Certificate: ${cert.title}`}
                className="inline-flex items-center rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:text-sm"
              >
                View Certificate
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-preview-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="my-auto flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-4 py-3 sm:px-6 sm:py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-300">
                  {selectedCert.issuer}
                </p>
                <h3
                  id="certificate-preview-title"
                  className="mt-0.5 text-sm font-semibold text-white sm:text-base"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close certificate preview"
                className="shrink-0 rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:border-sky-400/70 hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-sm"
              >
                Close
              </button>
            </div>

            <div className="overflow-auto bg-slate-950/80 p-3 sm:p-5">
              <Image
                src={selectedCert.imageSrc}
                alt={selectedCert.imageAlt}
                width={selectedCert.imageWidth}
                height={selectedCert.imageHeight}
                sizes="(max-width: 768px) 95vw, 896px"
                priority
                referrerPolicy="no-referrer"
                className="mx-auto block h-auto w-full rounded-lg bg-white object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
