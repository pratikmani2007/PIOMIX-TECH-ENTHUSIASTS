import { useState } from 'react';
import { motion } from 'motion/react';
import {
  PLATFORM_CATEGORIES,
  PLATFORMS,
  PlatformCategory,
} from '../data/community';

export function PlatformDiscoverySection() {
  const [activeCategory, setActiveCategory] =
    useState<PlatformCategory>('All Platforms');

  const filteredPlatforms =
    activeCategory === 'All Platforms'
      ? PLATFORMS
      : PLATFORMS.filter((platform) => platform.category === activeCategory);

  return (
    <section
      id="platforms"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#070A12]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-6 h-px bg-[#00D9FF]"
              />
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
                START EXPLORING
              </p>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F7FC] [text-wrap:balance]">
              KNOW THE PLATFORMS. FIND THE OPPORTUNITIES.
            </h2>

            <p className="mt-4 text-base text-[#929BAE] leading-relaxed">
              Discover useful platforms where students can find hackathons,
              coding competitions, technical challenges and learning resources.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter platforms by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-white/10 bg-[#0B1220] self-start lg:self-auto"
          >
            {PLATFORM_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                    isActive
                      ? 'bg-[#00D9FF] text-[#070A12] font-semibold'
                      : 'text-[#929BAE] hover:text-[#F4F7FC] hover:bg-white/[0.04]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {filteredPlatforms.map((platform, idx) => (
            <motion.div
              key={platform.name}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.3,
                delay: Math.min(idx * 0.02, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl border border-white/10 bg-[#0B1220]/65 px-5 py-4 transition-all duration-200 hover:border-[#00D9FF]/40 hover:bg-[#0B1220]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] tabular-nums text-[#929BAE]/70 group-hover:text-[#00D9FF] transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[11px] text-[#929BAE] whitespace-nowrap">
                  {platform.focus}
                </span>
              </div>

              <h3 className="mt-3 font-display font-semibold text-base tracking-tight text-[#F4F7FC] group-hover:text-white transition-colors">
                {platform.name}
              </h3>

              <p className="mt-1 text-xs text-[#929BAE]/80">
                {platform.category}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-[#929BAE] leading-relaxed border-t border-white/[0.06] pt-6">
          PIOMIX helps students discover and navigate opportunities hosted on
          these independent third-party platforms. Mention of any platform does
          not imply official partnership or affiliation.
        </p>
      </div>
    </section>
  );
}
