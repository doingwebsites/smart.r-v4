'use client'

import { useEffect, useRef, useState } from 'react'
import { 
  Building2, 
  Search, 
  Wand2, 
  TrendingUp, 
  Settings2, 
  Lock 
} from 'lucide-react'
import { cn } from '@/lib/utils'

const tools = [
  {
    icon: Building2,
    title: 'Brand Hub & Guidelines',
    description: 'Train the AI in your company culture, tone, values, and employer brand voice.',
  },
  {
    icon: Search,
    title: 'Talent Discovery',
    description: 'Find candidates matched by AI from your database and external talent pools.',
  },
  {
    icon: Wand2,
    title: 'Smart Automation',
    description: 'The first advanced recruiting automation in the ATS industry. Simply ask for what you need.',
  },
  {
    icon: TrendingUp,
    title: 'Real-time Analytics',
    description: 'Leverage hiring data and market trends to make timely, informed decisions.',
  },
  {
    icon: Settings2,
    title: 'Fine Control',
    description: 'Gain control over every stage with advanced customization and workflow builders.',
  },
  {
    icon: Lock,
    title: 'Private & Secure',
    description: 'All candidate data stays yours and secured by state-of-the-art protection standards.',
  },
]

function ToolCard({ 
  tool, 
  index, 
  isVisible 
}: { 
  tool: typeof tools[0]
  index: number
  isVisible: boolean 
}) {
  const Icon = tool.icon

  return (
    <div
      className={cn(
        'group p-6 rounded-2xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <Icon className="w-6 h-6 text-primary mb-4 transition-transform group-hover:scale-110" />
      <h3 className="font-semibold text-foreground mb-2">{tool.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
    </div>
  )
}

export function FeatureToolsSection() {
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
    <section ref={sectionRef} className="py-24 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary mb-4 block">Features</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Explore more
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our ever-growing collection of tools and features for modern recruiters.
          </p>
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <ToolCard 
              key={tool.title} 
              tool={tool} 
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
