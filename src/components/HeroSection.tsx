import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { WHATSAPP_GROUP_URL } from '../data/community';
import { NetworkMeshBackground } from './NetworkMeshBackground';
import { PiomixEmblem } from './PiomixLogo';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#070A12]"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-75 pointer-events-none" />

      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/4 w-[540px] h-[540px] rounded-full bg-[#00D9FF]/[0.07] blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 right-1/5 w-[480px] h-[480px] rounded-full bg-[#8957FF]/[0.08] blur-[120px] pointer-events-none"
      />

      <NetworkMeshBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 min-h-[calc(100svh-4.5rem)] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="flex items-center gap-3 mb-5">
              <span
                aria-hidden="true"
                className="w-7 h-px bg-gradient-to-r from-[#00D9FF] to-[#8957FF]"
              />
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
                AN INDEPENDENT STUDENT-LED INITIATIVE
              </p>
            </div>

            <h1 className="font-display font-bold tracking-tight text-[#F4F7FC] text-[clamp(2.25rem,4.5vw,3.95rem)] leading-[1.06] [text-wrap:balance] max-w-2xl">
              YOUR NEXT OPPORTUNITY IS{' '}
              <span className="text-gradient-piomix">
                CLOSER THAN YOU THINK.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#929BAE] leading-relaxed max-w-xl">
              Discover a world of hackathons, coding competitions, AI
              challenges, technical events and learning opportunities. One
              community bringing curious students together, beyond college
              boundaries.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00D9FF] text-[#070A12] font-display font-semibold text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#33E2FF] hover:shadow-[0_0_32px_rgba(0,217,255,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FC]"
              >
                <span>JOIN PIOMIX</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-[#0B1220]/85 text-[#F4F7FC] font-display font-medium text-sm tracking-[0.04em] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#00D9FF]/50 hover:bg-[#0B1220] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                <span>EXPLORE THE COMMUNITY</span>
                <ArrowDown className="w-4 h-4 text-[#00D9FF]" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-white/[0.08] w-full max-w-xl flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#929BAE]">
                Open to students from colleges and universities across India.
              </p>
              <span className="font-mono text-xs tracking-[0.14em] text-[#F4F7FC]/75">
                PIOMIX · TECH ENTHUSIASTS
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative flex items-center justify-center w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px]">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#00D9FF]/20 via-transparent to-[#8957FF]/25 blur-2xl"
              />

              <svg
                viewBox="0 0 420 420"
                className="absolute inset-0 w-full h-full pointer-events-none motion-safe-animate animate-[spin_42s_linear_infinite]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="piomix-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#8957FF" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.55" />
                  </linearGradient>
                </defs>
                <circle
                  cx="210"
                  cy="210"
                  r="198"
                  fill="none"
                  stroke="url(#piomix-orbit-grad)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle cx="210" cy="12" r="3.5" fill="#00D9FF" />
                <circle cx="408" cy="210" r="3" fill="#8957FF" />
              </svg>

              <svg
                viewBox="0 0 420 420"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="176"
                  fill="none"
                  stroke="rgba(244, 247, 252, 0.08)"
                  strokeWidth="1"
                />
                <path
                  d="M 52 140 L 28 140 L 16 152 M 368 280 L 392 280 L 404 268"
                  fill="none"
                  stroke="rgba(0, 217, 255, 0.35)"
                  strokeWidth="1.2"
                />
              </svg>

              <div className="relative p-2 rounded-full bg-[#070A12] ring-1 ring-[#00D9FF]/35 shadow-[0_0_55px_rgba(0,217,255,0.18)]">
                <PiomixEmblem
                  sizeClass="w-56 h-56 sm:w-68 sm:h-68 lg:w-[304px] lg:h-[304px]"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
