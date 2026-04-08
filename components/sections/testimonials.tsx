'use client'

import { useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    quote: "Smart.R cut our time-to-hire by 60%. The AI matching is genuinely magical—it surfaces candidates we would have missed.",
    author: 'Alexandra Chen',
    role: 'Head of Talent, TechScale',
    avatar: 'AC',
  },
  {
    quote: "Finally, an ATS built by people who actually understand recruiting. The workflow automation alone saved us 20 hours a week.",
    author: 'Marcus Johnson',
    role: 'VP People Operations, Growthly',
    avatar: 'MJ',
  },
  {
    quote: "We went from 5 different tools to just Smart.R. Our hiring process has never been cleaner or faster.",
    author: 'Priya Patel',
    role: 'Recruiting Lead, InnovateCo',
    avatar: 'PP',
  },
]

function TestimonialCard({
  testimonial,
  index,
  isVisible,
}: {
  testimonial: typeof testimonials[0]
  index: number
  isVisible: boolean
}) {
  return (
    <div
      className={cn(
        'p-6 lg:p-8 rounded-2xl bg-card border border-border/50 transition-all duration-700',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-accent fill-accent" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{testimonial.author}</p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary mb-4 block">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Loved by recruiters
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of talent teams who&apos;ve transformed their hiring with Smart.R.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.author}
              testimonial={testimonial}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
