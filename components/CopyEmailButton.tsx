'use client'

import { useState } from 'react'

interface CopyEmailButtonProps {
  email: string
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="inline-flex flex-col items-center">
      <button
        type="button"
        onClick={handleCopy}
        className="w-full sm:w-auto rounded-lg border border-slate-600 bg-slate-800/80 px-6 py-2.5 text-sm font-semibold text-slate-100 hover:border-sky-400/70 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        {copied ? 'Email Copied' : 'Copy Email Address'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${email} to clipboard` : ''}
      </span>
    </div>
  )
}
