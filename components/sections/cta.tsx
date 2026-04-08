'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function CTASection() {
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
    <section ref={sectionRef} id="waitlist" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div
          className={cn(
            'relative text-center p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-primary/5 via-accent/5 to-mint/5 border border-primary/10 transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative">
            {/* Beta badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/30 rounded-full mb-8">
              <span className="text-sm font-medium text-accent-foreground">Beta</span>
            </div>
            
            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Join the future of<br />
              <span className="text-primary">Agentic Recruiting</span>
            </h2>
            
            {/* Subtext */}
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              Be among the first to experience AI-powered hiring that actually works. 
              Built by recruiters, for recruiters.
            </p>
            
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 h-12 text-base gap-2 group" asChild>
                <Link href="#contact">
                  Join waitlist
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base gap-2" asChild>
                <Link href="#demo">
                  <Play className="w-4 h-4" />
                  Watch demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
