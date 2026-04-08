'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Check, Sparkles, Building2, GraduationCap } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const plans = [
  {
    icon: Sparkles,
    name: 'Custom for Teams',
    description: 'For recruiting teams making ambitious hires for growing organizations.',
    status: 'Accepting requests',
    cta: 'Book an intro',
    ctaLink: '#contact',
    highlight: true,
    features: [
      'Unlimited team members',
      'Advanced AI matching',
      'Custom integrations',
      'Dedicated support',
      'Custom workflows',
    ],
  },
  {
    icon: Building2,
    name: 'Free & Starter',
    description: 'For small teams, startups, and hiring managers working on recurring projects.',
    status: 'Coming soon',
    cta: 'Join waitlist',
    ctaLink: '#waitlist',
    highlight: false,
    features: [
      'Up to 5 active roles',
      'AI candidate matching',
      'Basic integrations',
      'Email support',
      'Standard workflows',
    ],
  },
  {
    icon: GraduationCap,
    name: 'Education & Research',
    description: 'For universities, research institutions, and educational initiatives.',
    status: 'Accepting requests',
    cta: 'Book an intro',
    ctaLink: '#contact',
    highlight: false,
    features: [
      'Academic pricing',
      'Research features',
      'Student access',
      'Collaboration tools',
      'Data export',
    ],
  },
]

function PricingCard({ 
  plan, 
  index, 
  isVisible 
}: { 
  plan: typeof plans[0]
  index: number
  isVisible: boolean 
}) {
  const Icon = plan.icon

  return (
    <div
      className={cn(
        'relative p-6 lg:p-8 rounded-2xl border transition-all duration-700',
        plan.highlight 
          ? 'bg-gradient-to-br from-primary/5 to-accent/10 border-primary/20' 
          : 'bg-card border-border/50',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Status badge */}
      <div className={cn(
        'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4',
        plan.status === 'Coming soon' 
          ? 'bg-muted text-muted-foreground' 
          : 'bg-primary/10 text-primary'
      )}>
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          plan.status === 'Coming soon' ? 'bg-muted-foreground' : 'bg-primary'
        )} />
        {plan.status}
      </div>

      {/* Plan header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center',
            plan.highlight ? 'bg-primary/10' : 'bg-muted'
          )}>
            <Icon className={cn('w-5 h-5', plan.highlight ? 'text-primary' : 'text-muted-foreground')} />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{plan.description}</p>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
            <Check className="w-4 h-4 text-primary flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button 
        variant={plan.highlight ? 'default' : 'outline'} 
        className="w-full rounded-full"
        asChild
      >
        <Link href={plan.ctaLink}>{plan.cta}</Link>
      </Button>
    </div>
  )
}

export function PricingSection() {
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
    <section ref={sectionRef} id="pricing" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary mb-4 block">Pricing</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            For all teams
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Accessible for all types of recruiters, teams, and businesses.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <PricingCard 
              key={plan.name} 
              plan={plan} 
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
