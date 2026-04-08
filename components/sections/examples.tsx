'use client'

import { useEffect, useRef, useState } from 'react'
import { Users, Sparkles, BarChart3, Calendar, FileSearch, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const examples = [
  {
    icon: Users,
    title: 'Smart Candidate Pipelines',
    description: 'AI-organized candidate flows that adapt to your hiring velocity.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Sparkles,
    title: 'Intelligent Matching',
    description: 'Match candidates to roles with 95% accuracy using contextual AI.',
    color: 'bg-accent/30 text-accent-foreground',
  },
  {
    icon: BarChart3,
    title: 'Automated Reports',
    description: 'Real-time hiring analytics delivered to your inbox, automatically.',
    color: 'bg-coral/10 text-coral',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Let AI coordinate interviews across time zones, effortlessly.',
    color: 'bg-mint/30 text-mint-foreground',
  },
  {
    icon: FileSearch,
    title: 'Resume Parsing',
    description: 'Extract skills, experience, and insights in milliseconds.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    description: 'Automate repetitive tasks from sourcing to offer letters.',
    color: 'bg-accent/30 text-accent-foreground',
  },
]

function ExampleCard({ 
  example, 
  index,
  isVisible 
}: { 
  example: typeof examples[0]
  index: number
  isVisible: boolean 
}) {
  const Icon = example.icon
  
  return (
    <div
      className={cn(
        'group p-6 rounded-2xl bg-card border border-border/50 hover:border-border hover:shadow-lg transition-all duration-500 cursor-pointer',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110', example.color)}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-semibold text-foreground mb-2">{example.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{example.description}</p>
    </div>
  )
}

export function ExamplesSection() {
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
    <section ref={sectionRef} id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary mb-4 block">Examples</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            What can we build together?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to transform chaotic hiring into a streamlined, AI-powered workflow.
          </p>
        </div>

        {/* Examples grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example, index) => (
            <ExampleCard 
              key={example.title} 
              example={example} 
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
