import { motion } from 'motion/react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import {
  FOUNDER_PARAGRAPHS,
  WHATSAPP_ADMIN_URL,
  WHATSAPP_GROUP_URL,
} from '../data/community';

export function FounderSection() {
  return (
    <section
      id="founder"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#0B1220]/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-6 h-px bg-[#8957FF]" />
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
                THE PERSON BEHIND PIOMIX
              </p>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F7FC] [text-wrap:balance]">
              STARTED WITH A SIMPLE IDEA.
            </h2>

            <div className="mt-6 space-y-4 text-[#929BAE] text-base leading-relaxed max-w-2xl">
              {FOUNDER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-[#F4F7FC] font-medium' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00D9FF] text-[#070A12] font-display font-semibold text-sm tracking-[0.05em] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#33E2FF] hover:shadow-[0_0_28px_rgba(0,217,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FC]"
              >
                <span>JOIN THE COMMUNITY</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-[#070A12] text-[#F4F7FC] font-display font-medium text-sm tracking-[0.05em] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#8957FF]/60 hover:bg-[#0B1220] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8957FF]"
              >
                <MessageSquare className="w-4 h-4 text-[#8957FF]" aria-hidden="true" />
                <span>CONTACT ADMIN</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-white/10 bg-[#070A12] p-6 sm:p-8 overflow-hidden">
              <div className="absolute inset-0 bg-tech-grid-fine opacity-70 pointer-events-none" />
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#00D9FF]/12 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#8957FF]/14 blur-3xl pointer-events-none"
              />

              <div className="relative z-10 flex flex-col items-center">
                <svg
                  viewBox="0 0 360 280"
                  className="w-full max-w-[340px] h-auto"
                  role="img"
                  aria-label="Abstract geometric network representing student-led innovation and exploration"
                >
                  <defs>
                    <linearGradient id="founder-arc-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#8957FF" stopOpacity="0.85" />
                    </linearGradient>
                    <radialGradient id="founder-core-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.32" />
                      <stop offset="65%" stopColor="#8957FF" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#070A12" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="180" cy="140" r="118" fill="url(#founder-core-glow)" />

                  <circle
                    cx="180"
                    cy="140"
                    r="104"
                    fill="none"
                    stroke="rgba(244,247,252,0.1)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="180"
                    cy="140"
                    r="72"
                    fill="none"
                    stroke="url(#founder-arc-cyan)"
                    strokeWidth="1.5"
                    strokeOpacity="0.7"
                  />
                  <circle
                    cx="180"
                    cy="140"
                    r="38"
                    fill="none"
                    stroke="rgba(0,217,255,0.4)"
                    strokeWidth="1"
                  />

                  {/* Connecting vectors representing campuses & curious students */}
                  <g stroke="rgba(244,247,252,0.16)" strokeWidth="1">
                    <line x1="180" y1="140" x2="76" y2="74" />
                    <line x1="180" y1="140" x2="286" y2="78" />
                    <line x1="180" y1="140" x2="294" y2="202" />
                    <line x1="180" y1="140" x2="82" y2="208" />
                    <line x1="180" y1="140" x2="180" y2="36" />
                    <line x1="76" y1="74" x2="180" y2="36" />
                    <line x1="286" y1="78" x2="180" y2="36" />
                  </g>

                  {/* Peripheral student nodes */}
                  <circle cx="76" cy="74" r="5" fill="#0B1220" stroke="#00D9FF" strokeWidth="1.75" />
                  <circle cx="286" cy="78" r="5" fill="#0B1220" stroke="#8957FF" strokeWidth="1.75" />
                  <circle cx="294" cy="202" r="5" fill="#0B1220" stroke="#00D9FF" strokeWidth="1.75" />
                  <circle cx="82" cy="208" r="5" fill="#0B1220" stroke="#8957FF" strokeWidth="1.75" />
                  <circle cx="180" cy="36" r="5" fill="#0B1220" stroke="#00D9FF" strokeWidth="1.75" />

                  {/* Central origin node */}
                  <circle cx="180" cy="140" r="11" fill="#070A12" stroke="url(#founder-arc-cyan)" strokeWidth="2.5" />
                  <circle cx="180" cy="140" r="4" fill="#00D9FF" />
                </svg>

                <div className="mt-6 w-full pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-display font-semibold text-base text-[#F4F7FC]">
                      Pratik Mani
                    </p>
                    <p className="text-xs text-[#929BAE]">
                      Founder · B.Tech CSE (First Year)
                    </p>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#00D9FF] uppercase">
                    INDEPENDENT INITIATIVE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
