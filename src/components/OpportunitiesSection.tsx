import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Cpu,
  HelpCircle,
  Terminal,
  Trophy,
} from 'lucide-react';
import {
  OPPORTUNITIES,
  OpportunityItem,
  WHATSAPP_GROUP_URL,
} from '../data/community';

function OpportunityIcon({
  name,
  accent,
}: {
  name: OpportunityItem['iconName'];
  accent: OpportunityItem['accent'];
}) {
  const colorClass = accent === 'cyan' ? 'text-[#00D9FF]' : 'text-[#8957FF]';
  switch (name) {
    case 'trophy':
      return <Trophy className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'help':
      return <HelpCircle className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
  }
}

export function OpportunitiesSection() {
  const [selectedNumber, setSelectedNumber] = useState<string>('01');
  const activeOpportunity =
    OPPORTUNITIES.find((item) => item.number === selectedNumber) ??
    OPPORTUNITIES[0];

  return (
    <section
      id="opportunities"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#0B1220]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-6 h-px bg-[#8957FF]"
              />
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
                WHAT&apos;S WAITING FOR YOU?
              </p>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F7FC] [text-wrap:balance] max-w-2xl">
              EXPLORE. PARTICIPATE. EXPERIENCE MORE.
            </h2>
          </div>

          <p className="text-sm text-[#929BAE] max-w-md leading-relaxed">
            PIOMIX curates and shares updates on opportunities hosted across
            leading student and developer ecosystems. Select any track below to
            preview what gets shared.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OPPORTUNITIES.map((item, index) => {
            const isSelected = item.number === selectedNumber;
            const isCyan = item.accent === 'cyan';

            return (
              <motion.button
                key={item.number}
                type="button"
                onClick={() => setSelectedNumber(item.number)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                aria-pressed={isSelected}
                className={`group text-left rounded-2xl border p-6 sm:p-7 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                  isSelected
                    ? isCyan
                      ? 'border-[#00D9FF]/55 bg-[#0B1220] shadow-[0_0_32px_rgba(0,217,255,0.08)]'
                      : 'border-[#8957FF]/55 bg-[#0B1220] shadow-[0_0_32px_rgba(137,87,255,0.09)]'
                    : 'border-white/10 bg-[#070A12]/85 hover:border-white/25 hover:bg-[#0B1220]/90'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors ${
                      isSelected
                        ? isCyan
                          ? 'border-[#00D9FF]/45 bg-[#00D9FF]/10'
                          : 'border-[#8957FF]/45 bg-[#8957FF]/10'
                        : 'border-white/10 bg-[#0B1220] group-hover:border-white/20'
                    }`}
                  >
                    <OpportunityIcon name={item.iconName} accent={item.accent} />
                  </div>

                  <span
                    className={`font-mono text-xs tabular-nums tracking-[0.14em] ${
                      isSelected ? 'text-[#F4F7FC]' : 'text-[#929BAE]'
                    }`}
                  >
                    {item.number}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg tracking-wide text-[#F4F7FC]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-[15px] text-[#929BAE] leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <span
                    className={`font-medium transition-colors ${
                      isSelected
                        ? isCyan
                          ? 'text-[#00D9FF]'
                          : 'text-[#8957FF]'
                        : 'text-[#929BAE] group-hover:text-[#F4F7FC]'
                    }`}
                  >
                    {isSelected ? 'Selected track' : 'Inspect focus'}
                  </span>
                  <span aria-hidden="true" className="text-[#929BAE]">
                    →
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#070A12] px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs tracking-[0.14em] text-[#00D9FF] uppercase">
              TRACK {activeOpportunity.number} · {activeOpportunity.title}
            </p>
            <p className="text-sm sm:text-base text-[#F4F7FC]/90">
              {activeOpportunity.focusDetail}
            </p>
          </div>
          <a
            href={WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] font-display font-semibold text-xs tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors hover:bg-[#00D9FF] hover:text-[#070A12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          >
            <span>JOIN FOR UPDATES</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
