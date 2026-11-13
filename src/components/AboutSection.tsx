import { motion } from 'motion/react';
import { Code2, Compass, TrendingUp } from 'lucide-react';
import { ABOUT_VALUES, AboutValue } from '../data/community';

function ValueIcon({ name }: { name: AboutValue['iconName'] }) {
  switch (name) {
    case 'compass':
      return <Compass className="w-5 h-5 text-[#00D9FF]" aria-hidden="true" />;
    case 'code':
      return <Code2 className="w-5 h-5 text-[#8957FF]" aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className="w-5 h-5 text-[#00D9FF]" aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#070A12]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-6 h-px bg-[#00D9FF]/80"
              />
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase">
                ABOUT THE COMMUNITY
              </p>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F7FC] [text-wrap:balance]">
              MORE THAN JUST A GROUP.
            </h2>

            <div className="mt-6 space-y-4 text-[#929BAE] text-base leading-relaxed">
              <p>
                PIOMIX – TECH ENTHUSIASTS is an independent student-led
                initiative created to make technology-related opportunities
                easier to discover and explore.
              </p>
              <p>
                From hackathons and coding challenges to AI competitions,
                quizzes and technical events, the goal is to bring useful
                opportunities closer to students.
              </p>
              <p className="text-[#F4F7FC]/90 font-medium">
                We believe that learning and exploring should not be limited by
                college boundaries.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {ABOUT_VALUES.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-2xl border border-white/10 bg-[#0B1220]/75 p-6 sm:p-7 transition-all duration-200 hover:border-[#00D9FF]/35 hover:bg-[#0B1220]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#929BAE] group-hover:text-[#00D9FF] transition-colors">
                      {item.number}
                    </span>
                    <div className="w-11 h-11 rounded-xl border border-white/10 bg-[#070A12] flex items-center justify-center group-hover:border-[#00D9FF]/35 transition-colors">
                      <ValueIcon name={item.iconName} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-lg tracking-wide text-[#F4F7FC]">
                      {item.number} — {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#929BAE] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
