'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

interface WebVitalMetric {
  id: string
  name: string
  value: number
  rating?: 'good' | 'needs-improvement' | 'poor'
  delta?: number
}

function reportWebVitals(metric: WebVitalMetric) {
  console.log(metric)
  // Example: gtag('event', metric.name, { value: metric.value })
}

export default function Analytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (typeof window === 'undefined') return

    if ('web-vital' in window) {
      reportWebVitals({ id: 'init', name: 'page-load', value: performance.now() })
    }

    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
    console.log('Page view:', url)
    // Example: gtag('config', 'GA_MEASUREMENT_ID', { page_path: url })
  }, [pathname, searchParams])

  return null
}
