'use client'

import { Button } from '@/components/ui/button'
import { Play, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
      
      {/* Floating decorative elements */}
      <div className="absolute top-1/4 left-[10%] w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-[10%] w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-float stagger-2" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary rounded-full mb-8 animate-fade-in-up">
          <span className="text-sm text-muted-foreground">Your Recruiting Agentic Partner</span>
          <ArrowRight className="w-3.5 h-3.5 text-primary" />
        </div>
        
        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 animate-fade-in-up stagger-1 text-balance">
          100x your hiring with{' '}
          <span className="text-primary">AI</span>
        </h1>
        
        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2 leading-relaxed text-pretty">
          The world&apos;s first AI recruiter, hiring partner, and pipeline manager in one. 
          Built by recruiters, for recruiters.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-3">
          <Button size="lg" className="rounded-full px-8 h-12 text-base gap-2 group" asChild>
            <Link href="#waitlist">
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
        
        {/* Trust indicators */}
        <div className="mt-16 animate-fade-in-up stagger-4">
          <p className="text-sm text-muted-foreground mb-4">Trusted by forward-thinking teams</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <span className="text-lg font-semibold text-foreground/70">TechCorp</span>
            <span className="text-lg font-semibold text-foreground/70">Innovate</span>
            <span className="text-lg font-semibold text-foreground/70">StartupX</span>
            <span className="text-lg font-semibold text-foreground/70">Growthly</span>
            <span className="text-lg font-semibold text-foreground/70">ScaleUp</span>
          </div>
        </div>
      </div>
    </section>
  )
}
