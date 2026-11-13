import { motion } from 'motion/react';
import { WHY_PIOMIX_ITEMS } from '../data/community';

export function WhyPiomixSection() {
  return (
    <section
      id="why-piomix"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#070A12]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="w-6 h-px bg-[#00D9FF]" />
            <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
              WHY PIOMIX
            </p>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F7FC] [text-wrap:balance]">
            OPPORTUNITIES SHOULD BE ACCESSIBLE.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_PIOMIX_ITEMS.map((item, idx) => {
            const isCyan = idx % 2 === 0;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl border border-white/10 bg-[#0B1220]/70 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#00D9FF]/35 hover:bg-[#0B1220]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-mono text-2xl font-semibold tabular-nums ${
                        isCyan ? 'text-[#00D9FF]' : 'text-[#8957FF]'
                      }`}
                    >
                      {item.number}.
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-px bg-white/15 group-hover:w-12 group-hover:bg-[#00D9FF]/50 transition-all duration-200"
                    />
                  </div>

                  <h3 className="font-display font-semibold text-lg tracking-wide text-[#F4F7FC]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#929BAE] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-start gap-3 max-w-3xl">
          <span
            aria-hidden="true"
            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#929BAE]/60 shrink-0"
          />
          <p className="text-xs sm:text-sm text-[#929BAE] leading-relaxed">
            Individual opportunities may have their own eligibility criteria,
            schedules and participation requirements. These will be shared
            wherever available.
          </p>
        </div>
      </div>
    </section>
  );
}
