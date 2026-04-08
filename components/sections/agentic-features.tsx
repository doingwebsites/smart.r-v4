'use client'

import { useEffect, useRef, useState } from 'react'
import { Bot, Handshake, Sliders } from 'lucide-react'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: Bot,
    eyebrow: 'Agentic Intelligence',
    title: 'Your AI Recruiter',
    description: 'Sources, screens, and surfaces top candidates across every channel and platform without the top-tier effort.',
    mockup: (
      <div className="bg-card rounded-xl border border-border/50 p-4 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">Smart.R AI</p>
            <p className="text-[10px] text-muted-foreground">Processing candidates...</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
            <span className="text-xs text-foreground">Sarah Chen</span>
            <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full">98% match</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
            <span className="text-xs text-foreground">James Miller</span>
            <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full">94% match</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
            <span className="text-xs text-foreground">Emily Davis</span>
            <span className="text-[10px] px-2 py-0.5 bg-accent/50 text-accent-foreground rounded-full">89% match</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: Handshake,
    eyebrow: 'Partnership Impact',
    title: 'Your Hiring Partner',
    description: 'Tailors every interaction to boost engagement, response rates, and offer acceptance—no guesswork, just results.',
    mockup: (
      <div className="bg-card rounded-xl border border-border/50 p-4 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center">
            <Handshake className="w-4 h-4 text-accent-foreground" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">Engagement Metrics</p>
            <p className="text-[10px] text-muted-foreground">This week</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-muted/50 rounded-lg text-center">
            <p className="text-xl font-bold text-foreground">87%</p>
            <p className="text-[10px] text-muted-foreground">Response Rate</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg text-center">
            <p className="text-xl font-bold text-foreground">12d</p>
            <p className="text-[10px] text-muted-foreground">Avg. Time-to-Hire</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg text-center">
            <p className="text-xl font-bold text-foreground">94%</p>
            <p className="text-[10px] text-muted-foreground">Offer Accept</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg text-center">
            <p className="text-xl font-bold text-foreground">4.9</p>
            <p className="text-[10px] text-muted-foreground">Candidate NPS</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: Sliders,
    eyebrow: 'Full Workflow',
    title: 'Your Control',
    description: 'Direct, explore, and fine-tune while keeping full control from first outreach to final offer.',
    mockup: (
      <div className="bg-card rounded-xl border border-border/50 p-4 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-mint/30 flex items-center justify-center">
            <Sliders className="w-4 h-4 text-mint-foreground" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">Pipeline Control</p>
            <p className="text-[10px] text-muted-foreground">Sr. Engineer Role</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-primary rounded-full" />
            </div>
            <span className="text-[10px] text-muted-foreground w-16">Screening</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[60%] bg-accent rounded-full" />
            </div>
            <span className="text-[10px] text-muted-foreground w-16">Interview</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[30%] bg-coral rounded-full" />
            </div>
            <span className="text-[10px] text-muted-foreground w-16">Offer</span>
          </div>
        </div>
      </div>
    ),
  },
]

function FeatureCard({ 
  feature, 
  index, 
  isVisible 
}: { 
  feature: typeof features[0]
  index: number
  isVisible: boolean 
}) {
  const Icon = feature.icon
  const isReversed = index % 2 === 1

  return (
    <div
      className={cn(
        'grid md:grid-cols-2 gap-8 lg:gap-16 items-center transition-all duration-700',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Content */}
      <div className={cn(isReversed && 'md:order-2')}>
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="w-4 h-4 text-primary" />
          </div>
          <span className="text-sm font-medium text-primary">{feature.eyebrow}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{feature.title}</h3>
        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
      </div>

      {/* Mockup */}
      <div className={cn('relative', isReversed && 'md:order-1')}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl blur-2xl" />
        <div className="relative">
          {feature.mockup}
        </div>
      </div>
    </div>
  )
}

export function AgenticFeaturesSection() {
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
    <section ref={sectionRef} id="how-it-works" className="py-24 px-4">
      <div className="max-w-6xl mx-auto space-y-24">
        {features.map((feature, index) => (
          <FeatureCard 
            key={feature.title} 
            feature={feature} 
            index={index}
            isVisible={isVisible}
          />
        ))}
      </div>
    </section>
  )
}
