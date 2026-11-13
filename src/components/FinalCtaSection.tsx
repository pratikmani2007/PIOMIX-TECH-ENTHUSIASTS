import { motion } from 'motion/react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { WHATSAPP_ADMIN_URL, WHATSAPP_GROUP_URL } from '../data/community';

export function FinalCtaSection() {
  return (
    <section
      id="join"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#070A12]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0B1220] via-[#070A12] to-[#0B1220] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center"
        >
          <div className="absolute inset-0 bg-tech-grid opacity-65 pointer-events-none" />

          <div
            aria-hidden="true"
            className="absolute -top-28 left-1/4 w-[420px] h-[420px] rounded-full bg-[#00D9FF]/12 blur-[110px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 right-1/4 w-[420px] h-[420px] rounded-full bg-[#8957FF]/14 blur-[110px] pointer-events-none"
          />

          <svg
            viewBox="0 0 800 220"
            className="absolute inset-x-0 top-0 w-full h-auto opacity-35 pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cta-arc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0" />
                <stop offset="50%" stopColor="#00D9FF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#8957FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 40 200 Q 400 -40 760 200"
              fill="none"
              stroke="url(#cta-arc)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#F4F7FC] leading-[1.08] [text-wrap:balance]">
              THE NEXT OPPORTUNITY{' '}
              <span className="text-gradient-piomix">COULD BE YOURS.</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#929BAE] leading-relaxed max-w-2xl">
              Be part of a growing student technology community. Discover
              opportunities, explore new platforms and take your next step
              beyond the classroom.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#00D9FF] text-[#070A12] font-display font-semibold text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#33E2FF] hover:shadow-[0_0_34px_rgba(0,217,255,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FC]"
              >
                <span>JOIN PIOMIX NOW</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-white/15 bg-[#070A12]/80 text-[#F4F7FC] font-display font-medium text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#8957FF]/60 hover:bg-[#0B1220] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8957FF]"
              >
                <MessageSquare className="w-4 h-4 text-[#8957FF]" aria-hidden="true" />
                <span>CONTACT ADMIN</span>
              </a>
            </div>

            <p className="mt-8 font-mono text-xs sm:text-sm tracking-[0.14em] text-[#F4F7FC]/75">
              Discover Opportunities. Participate. Learn. Grow.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
