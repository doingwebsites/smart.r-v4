'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'How is Smart.R different from other ATS tools?',
    answer: 'Smart.R is built from the ground up with AI at its core—not as an afterthought. Unlike traditional ATS platforms, our agentic AI actively sources, screens, and matches candidates while you focus on building relationships. We combine the power of modern AI with recruiter-first design.',
  },
  {
    question: 'What integrations does Smart.R support?',
    answer: 'Smart.R integrates seamlessly with your existing stack including LinkedIn, Indeed, Greenhouse, Lever, Slack, Microsoft Teams, Google Workspace, and 50+ other tools. Our open API also allows custom integrations for enterprise needs.',
  },
  {
    question: 'Can I customize the AI to match our hiring style?',
    answer: 'Absolutely. Smart.R learns your company culture, role requirements, and hiring preferences. You can train the AI on your ideal candidate profiles, set scoring criteria, and define custom workflows that match exactly how your team operates.',
  },
  {
    question: 'Will Smart.R follow our diversity and compliance requirements?',
    answer: 'Yes. Smart.R is built with bias reduction at its core. Our AI is regularly audited for fairness, and you have full control over compliance settings, EEOC tracking, and diversity reporting. We help you build more equitable hiring processes.',
  },
  {
    question: 'How does candidate matching work?',
    answer: 'Our AI analyzes skills, experience, culture fit, and potential—not just keywords. It considers career trajectory, transferable skills, and contextual signals to surface candidates you might have missed. Match scores are explainable and adjustable.',
  },
  {
    question: 'Who is Smart.R for?',
    answer: 'Smart.R is designed for in-house recruiters, talent acquisition teams, and hiring managers who want to move faster without sacrificing quality. Whether you\'re a startup hiring your first 10 or an enterprise scaling globally, Smart.R adapts to your needs.',
  },
  {
    question: 'Does Smart.R train on our candidate data?',
    answer: 'Your data remains yours. Smart.R does not use your candidate data to train models for other customers. All AI personalization happens within your secure environment, and you maintain full ownership and control of your data.',
  },
]

export function FAQSection() {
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
    <section ref={sectionRef} id="faq" className="py-24 px-4 bg-secondary/20">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-primary mb-4 block">FAQ</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Get your questions answered.
          </p>
        </div>

        {/* FAQ accordion */}
        <div
          className={cn(
            'transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={cn(
                  'bg-card border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30 transition-all duration-500',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                )}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
