import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_GROUP_URL } from '../data/community';

export function MobileFloatingJoin() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 340);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="md:hidden fixed bottom-4 right-4 z-40">
      <a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join PIOMIX WhatsApp Community"
        className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#00D9FF] text-[#070A12] font-display font-semibold text-xs tracking-[0.05em] shadow-[0_8px_28px_rgba(0,217,255,0.35)] ring-1 ring-[#070A12]/20 whitespace-nowrap transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FC]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>JOIN PIOMIX</span>
      </a>
    </div>
  );
}
