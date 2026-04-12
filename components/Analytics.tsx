'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export default function Analytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Track page views
    if (typeof window !== 'undefined') {
      // Web Vitals tracking
      if ('web-vital' in window) {
        // Track Core Web Vitals
        const reportWebVitals = (metric: any) => {
          console.log(metric)
          // Send to analytics service
          // Example: gtag('event', metric.name, { value: metric.value })
        }
      }

      // Track page view
      const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
      console.log('Page view:', url)
      // Send to analytics service
      // Example: gtag('config', 'GA_MEASUREMENT_ID', { page_path: url })
    }
  }, [pathname, searchParams])

  return null
}
