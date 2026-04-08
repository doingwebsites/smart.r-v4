'use client'

import { useEffect, useRef, useState } from 'react'
import { X, Check, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const beforeItems = [
  'Scattered across 10+ tools',
  'Manual candidate tracking',
  'Lost in email threads',
  'Missed top talent',
  'Endless spreadsheets',
]

const afterItems = [
  'One unified AI hub',
  'Automated pipeline flow',
  'Centralized communication',
  'AI-surfaced best matches',
  'Real-time dashboards',
]

export function ComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary mb-4 block">Comparison</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            No more platform hopping
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            All your workflows, united in one hub—seamless, simple, and fully compatible with your favorite tools.
          </p>
        </div>

        {/* Comparison cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Before card */}
          <div
            className={cn(
              'relative p-8 rounded-3xl bg-card border border-border/50 transition-all duration-700',
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            )}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted rounded-full mb-6">
              <span className="text-sm font-medium text-muted-foreground">Before Smart.R</span>
            </div>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Juggling platforms, scattered candidates, and messy workflows. Too many tools, too little time.
            </p>
            <ul className="space-y-3">
              {beforeItems.map((item, i) => (
                <li 
                  key={item} 
                  className={cn(
                    'flex items-center gap-3 text-muted-foreground transition-all duration-500',
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  )}
                  style={{ transitionDelay: `${i * 100 + 200}ms` }}
                >
                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <X className="w-3 h-3 text-muted-foreground" />
                  </div>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After card */}
          <div
            className={cn(
              'relative p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/10 border border-primary/20 transition-all duration-700',
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            )}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full mb-6">
              <span className="text-sm font-medium text-primary">After Smart.R</span>
              <ArrowRight className="w-3 h-3 text-primary" />
            </div>
            <p className="text-foreground mb-6 text-sm leading-relaxed">
              Everything unified—your AI recruiting partner handles sourcing, matching, and pipeline management.
            </p>
            <ul className="space-y-3">
              {afterItems.map((item, i) => (
                <li 
                  key={item} 
                  className={cn(
                    'flex items-center gap-3 text-foreground transition-all duration-500',
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  )}
                  style={{ transitionDelay: `${i * 100 + 400}ms` }}
                >
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
