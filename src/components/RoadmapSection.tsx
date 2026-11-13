import { useState } from 'react';
import { motion } from 'motion/react';
import { ROADMAP_PHASES } from '../data/community';

export function RoadmapSection() {
  const [focusedPhase, setFocusedPhase] = useState<number>(0);

  return (
    <section
      id="roadmap"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#0B1220]/50 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[320px] bg-gradient-to-r from-[#00D9FF]/[0.06] via-transparent to-[#8957FF]/[0.07] blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-6 h-px bg-gradient-to-r from-[#00D9FF] to-[#8957FF]"
              />
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
                LAUNCH TIMELINE
              </p>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F7FC] [text-wrap:balance]">
              OUR JOURNEY STARTS HERE.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Roadmap phase selector"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-xl border border-white/10 bg-[#070A12] self-start md:self-auto"
          >
            {ROADMAP_PHASES.map((phase, idx) => {
              const active = focusedPhase === idx;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFocusedPhase(idx)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                    active
                      ? idx === 0
                        ? 'bg-[#00D9FF] text-[#070A12] font-semibold'
                        : 'bg-[#8957FF] text-[#F4F7FC] font-semibold'
                      : 'text-[#929BAE] hover:text-[#F4F7FC]'
                  }`}
                >
                  {phase.phase}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          {/* Desktop horizontal glowing connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-8 right-8 h-px bg-white/10"
          >
            <div
              className="h-full bg-gradient-to-r from-[#00D9FF] via-[#60A5FA] to-[#8957FF] transition-all duration-300"
              style={{ width: focusedPhase === 0 ? '50%' : '100%' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {ROADMAP_PHASES.map((item, idx) => {
              const isCyan = item.accent === 'cyan';
              const isFocused = focusedPhase === idx;

              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => setFocusedPhase(idx)}
                  className="relative cursor-pointer group"
                >
                  {/* Timeline marker row */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`relative z-10 w-16 h-16 rounded-2xl border flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isFocused
                          ? isCyan
                            ? 'bg-[#070A12] border-[#00D9FF] shadow-[0_0_28px_rgba(0,217,255,0.28)]'
                            : 'bg-[#070A12] border-[#8957FF] shadow-[0_0_28px_rgba(137,87,255,0.28)]'
                          : 'bg-[#070A12] border-white/15 group-hover:border-white/30'
                      }`}
                    >
                      <span
                        className={`font-mono font-semibold text-sm tabular-nums ${
                          isCyan ? 'text-[#00D9FF]' : 'text-[#8957FF]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p
                        className={`font-mono text-xs tracking-[0.16em] uppercase ${
                          isCyan ? 'text-[#00D9FF]' : 'text-[#8957FF]'
                        }`}
                      >
                        {item.phase}
                      </p>
                      <p className="mt-1 font-mono text-xs sm:text-sm tabular-nums text-[#F4F7FC]/85">
                        {item.timeframe}
                      </p>
                    </div>
                  </div>

                  {/* Phase card */}
                  <article
                    className={`rounded-2xl border p-6 sm:p-8 transition-all duration-200 ${
                      isFocused
                        ? isCyan
                          ? 'border-[#00D9FF]/45 bg-[#070A12] shadow-[0_0_40px_rgba(0,217,255,0.07)]'
                          : 'border-[#8957FF]/45 bg-[#070A12] shadow-[0_0_40px_rgba(137,87,255,0.08)]'
                        : 'border-white/10 bg-[#070A12]/75 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.08]">
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rotate-45 shrink-0 ${
                          isCyan ? 'bg-[#00D9FF]' : 'bg-[#8957FF]'
                        }`}
                      />
                      <span
                        className={`font-mono text-xs tracking-[0.16em] uppercase ${
                          isCyan ? 'text-[#00D9FF]' : 'text-[#8957FF]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#F4F7FC]">
                      {item.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm sm:text-base text-[#929BAE] leading-relaxed">
                      {item.paragraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
