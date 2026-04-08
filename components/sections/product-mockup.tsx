'use client'

import { useEffect, useRef, useState } from 'react'
import { 
  Search, 
  Bell, 
  Settings, 
  Home, 
  Users, 
  Briefcase, 
  BarChart3, 
  MessageSquare,
  Plus,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Star
} from 'lucide-react'
import { cn } from '@/lib/utils'

const candidates = [
  { name: 'Sarah Chen', role: 'Senior Engineer', match: 98, stage: 'Final Interview', avatar: 'SC' },
  { name: 'James Miller', role: 'Product Designer', match: 94, stage: 'Technical Screen', avatar: 'JM' },
  { name: 'Emily Davis', role: 'Engineering Manager', match: 91, stage: 'Offer Extended', avatar: 'ED' },
  { name: 'Michael Park', role: 'Senior Engineer', match: 89, stage: 'Initial Screen', avatar: 'MP' },
]

const stages = [
  { name: 'Applied', count: 45, color: 'bg-muted' },
  { name: 'Screening', count: 23, color: 'bg-accent' },
  { name: 'Interview', count: 12, color: 'bg-primary/50' },
  { name: 'Offer', count: 4, color: 'bg-primary' },
]

export function ProductMockupSection() {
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
          <span className="text-sm font-medium text-primary mb-4 block">Product</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Beautiful by default
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A clean, intuitive interface designed for recruiters who value clarity and efficiency.
          </p>
        </div>

        {/* Product mockup */}
        <div
          className={cn(
            'relative rounded-2xl lg:rounded-3xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/5 transition-all duration-1000',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          )}
        >
          {/* Browser chrome */}
          <div className="bg-muted/50 px-4 py-3 border-b border-border/50 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-coral/60" />
              <div className="w-3 h-3 rounded-full bg-accent/60" />
              <div className="w-3 h-3 rounded-full bg-mint/60" />
            </div>
            <div className="flex-1 max-w-md mx-auto">
              <div className="bg-background rounded-lg px-4 py-1.5 text-xs text-muted-foreground text-center">
                app.smartr.io/dashboard
              </div>
            </div>
          </div>

          {/* App interface */}
          <div className="bg-background flex min-h-[500px]">
            {/* Sidebar */}
            <div className="hidden md:flex w-56 border-r border-border/50 flex-col p-4">
              {/* Logo */}
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">S</span>
                </div>
                <span className="font-semibold text-foreground">Smart.R</span>
              </div>

              {/* Nav items */}
              <nav className="space-y-1 flex-1">
                {[
                  { icon: Home, label: 'Dashboard', active: false },
                  { icon: Users, label: 'Candidates', active: true },
                  { icon: Briefcase, label: 'Jobs', active: false },
                  { icon: BarChart3, label: 'Analytics', active: false },
                  { icon: MessageSquare, label: 'Messages', active: false },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                      item.active 
                        ? 'bg-primary/10 text-primary font-medium' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Bottom actions */}
              <div className="pt-4 border-t border-border/50 space-y-1">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col">
              {/* Top bar */}
              <div className="h-14 border-b border-border/50 px-4 lg:px-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h1 className="font-semibold text-foreground">Candidates</h1>
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">84 total</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-1.5">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Search candidates...</span>
                  </div>
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                    <Bell className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Content area */}
              <div className="flex-1 p-4 lg:p-6 overflow-auto">
                {/* Pipeline stages */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {stages.map((stage) => (
                    <div key={stage.name} className="p-3 rounded-xl bg-muted/30 border border-border/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-muted-foreground">{stage.name}</span>
                        <span className="text-lg font-bold text-foreground">{stage.count}</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className={cn('h-full rounded-full', stage.color)} style={{ width: `${(stage.count / 45) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                      <Plus className="w-4 h-4" />
                      Add candidate
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-border/50 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-border transition-colors">
                      <Filter className="w-4 h-4" />
                      Filter
                    </button>
                  </div>
                </div>

                {/* Candidates list */}
                <div className="space-y-2">
                  {candidates.map((candidate, i) => (
                    <div 
                      key={candidate.name}
                      className={cn(
                        'flex items-center gap-4 p-3 rounded-xl bg-card border border-border/30 hover:border-border/60 hover:shadow-sm transition-all duration-500 cursor-pointer',
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                      )}
                      style={{ transitionDelay: `${i * 100 + 300}ms` }}
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
                        {candidate.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground text-sm">{candidate.name}</span>
                          <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                        </div>
                        <span className="text-xs text-muted-foreground">{candidate.role}</span>
                      </div>
                      <div className="hidden sm:block">
                        <span className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded-lg">{candidate.stage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-primary">{candidate.match}% match</span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
