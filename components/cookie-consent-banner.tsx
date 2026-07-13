'use client'

import { useEffect, useState } from 'react'

export function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check if user has already made a choice
    const hasConsented = localStorage.getItem('cookie-consent')
    if (!hasConsented) {
      setIsVisible(true)
      // Disable analytics script until user consents
      window.dataLayer = window.dataLayer || []
      window['ga-disable-G-XXXXXXXX'] = true
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    // Enable analytics
    if (window['ga-disable-G-XXXXXXXX'] !== undefined) {
      window['ga-disable-G-XXXXXXXX'] = false
    }
    // Reload page to trigger analytics
    setIsVisible(false)
    window.location.reload()
  }

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected')
    // Keep analytics disabled
    setIsVisible(false)
  }

  // Hydration safety
  if (!mounted) return null

  if (!isVisible) return null

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-t border-[color:var(--border)] animate-slide-up"
      role="region"
      aria-label="Cookie Consent"
      aria-live="polite"
    >
      <div className="container-custom flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 px-4 sm:px-6">
        {/* Text Content */}
        <div className="flex-1 text-sm text-[color:var(--foreground)]">
          <p className="leading-relaxed">
            We use cookies to improve your experience.{' '}
            <a
              href="/privacy-policy"
              className="font-medium text-[color:var(--accent-primary)] hover:text-[color:var(--accent-primary)]/80 underline transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read our Privacy Policy.
            </a>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={handleReject}
            className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 bg-[color:var(--muted)] text-[color:var(--foreground)] hover:bg-[color:var(--muted)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            aria-label="Reject all cookies"
          >
            Reject All
          </button>
          <button
            onClick={handleAccept}
            className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 bg-[color:var(--accent-primary)] text-white hover:bg-[color:var(--accent-primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            aria-label="Accept all cookies"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
