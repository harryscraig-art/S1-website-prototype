'use client'

import { Analytics } from '@vercel/analytics/next'
import { useEffect, useState } from 'react'

export function AnalyticsWrapper() {
  const [hasConsent, setHasConsent] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const consent = localStorage.getItem('cookie-consent')
    if (consent === 'accepted') {
      setHasConsent(true)
    }
  }, [])

  if (!mounted) return null
  return process.env.NODE_ENV === 'production' && hasConsent ? <Analytics /> : null
}
