import { ArrowUpRight, MessageSquare } from 'lucide-react';
import {
  NAV_ITEMS,
  WHATSAPP_ADMIN_URL,
  WHATSAPP_GROUP_URL,
} from '../data/community';
import { BrandLockup } from './PiomixLogo';

export function Footer() {
  return (
    <footer className="bg-[#070A12] pt-14 pb-20 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="md:col-span-5 space-y-4">
            <BrandLockup />
            <p className="text-sm font-medium text-[#F4F7FC]/90 tracking-wide">
              PIOMIX – TECH ENTHUSIASTS
            </p>
            <p className="text-sm text-[#929BAE] leading-relaxed max-w-md">
              An independent student-led technology community making hackathons,
              coding competitions, AI challenges, technical events and learning
              resources easier to discover for students across India.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#F4F7FC]/85 uppercase mb-4">
              QUICK LINKS
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#929BAE] hover:text-[#00D9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#F4F7FC]/85 uppercase mb-4">
              CONNECT ON WHATSAPP
            </h3>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3">
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00D9FF] text-[#070A12] font-display font-semibold text-xs tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors hover:bg-[#33E2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FC]"
              >
                <span>JOIN COMMUNITY</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-[#0B1220] text-[#F4F7FC] font-display font-medium text-xs tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors hover:border-[#8957FF]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8957FF]"
              >
                <MessageSquare className="w-4 h-4 text-[#8957FF]" aria-hidden="true" />
                <span>CONTACT ADMIN</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#929BAE]">
            <p>An independent student-led initiative by Pratik Mani.</p>
            <p>© 2026 PIOMIX – TECH ENTHUSIASTS. All rights reserved.</p>
          </div>

          <p className="text-xs text-[#929BAE]/80 leading-relaxed max-w-4xl">
            PIOMIX is an independent student-led community. External platforms
            and organisations mentioned on this website are not necessarily
            affiliated with or endorsed by PIOMIX.
          </p>
        </div>
      </div>
    </footer>
  );
}
