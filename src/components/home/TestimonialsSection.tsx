import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "We replaced a $3,000/month contract attorney with LegalBreeze for routine drafting. The output quality is comparable, the turnaround is same-day, and I can review everything before it goes out.",
    name: 'Early Access Tester',
    role: 'Solo Practitioner',
    practiceArea: 'Business & Employment Law',
    firmSize: '1 attorney',
    outcome: 'Eliminated contract attorney dependency on routine drafting',
    initials: 'SP',
  },
  {
    quote: 'Contract review used to take my associate half a day. Now it takes 20 minutes with LegalBreeze. The risk scoring caught two non-standard indemnification clauses we would have missed.',
    name: 'Beta Program Member',
    role: 'Managing Partner',
    practiceArea: 'Regional Transactional Firm',
    firmSize: '8 attorneys',
    outcome: '75% faster contract review with better catch rate',
    initials: 'MP',
  },
  {
    quote: "I was spending 6-8 hours a week on research. That's down to about 90 minutes. The citation verification actually works -- I've stopped second-guessing the outputs.",
    name: 'Early Access Tester',
    role: 'Litigation Attorney',
    practiceArea: 'Personal Injury & Civil Litigation',
    firmSize: '3 attorneys',
    outcome: '5+ hours recaptured per week on research alone',
    initials: 'LA',
  },
  {
    quote: "Setup took one afternoon. We uploaded our standard templates, past briefs, and key contracts. Now every AI response is grounded in our own firm's work. That's the part Harvey can't offer us.",
    name: 'Beta Program Member',
    role: 'Managing Partner',
    practiceArea: 'Mid-Size Litigation Practice',
    firmSize: '14 attorneys',
    outcome: 'Full firm knowledge base live within first week',
    initials: 'FP',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((p) => (p + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActive((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
  }, [next, prev]);

  const t = testimonials[active];

  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="testimonials-heading">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Early Access Feedback
          </p>
          <h2 id="testimonials-heading" className="text-heading-sm md:text-heading font-bold text-white">
            What growing firms are saying
          </h2>
        </div>

        <div
          className="max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onKeyDown={handleKeyDown}
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          tabIndex={0}
        >
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${active + 1} of ${testimonials.length}`}
          >
            <Quote className="w-8 h-8 text-brand-500/20 mb-6" strokeWidth={1.5} />

            <blockquote className="mb-8">
              <p className="text-xl md:text-2xl font-medium text-slate-50 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </blockquote>

            <div className="p-4 rounded-xl bg-accent-500/5 border border-accent-500/20 mb-8 inline-block">
              <p className="text-sm font-semibold text-accent-400">{t.outcome}</p>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-500 font-semibold text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-50">{t.name}</p>
                  <p className="text-sm text-slate-300">{t.role}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-slate-400">{t.practiceArea}</span>
                    <span className="text-slate-600" aria-hidden="true">|</span>
                    <span className="text-xs text-slate-400">{t.firmSize}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-slate-700 text-slate-300 hover:text-slate-50 hover:border-slate-500 hover:bg-slate-800/50 transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === active ? 'bg-brand-500 w-6' : 'bg-slate-600 hover:bg-slate-500 w-2'
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-slate-700 text-slate-300 hover:text-slate-50 hover:border-slate-500 hover:bg-slate-800/50 transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setPaused(!paused)}
                  className="w-10 h-10 rounded-full border border-slate-700 text-slate-300 hover:text-slate-50 hover:border-slate-500 hover:bg-slate-800/50 transition-colors flex items-center justify-center ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  aria-label={paused ? 'Play auto-advance' : 'Pause auto-advance'}
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            Showing testimonial {active + 1} of {testimonials.length}
          </p>
        </div>
      </div>
    </section>
  );
}
