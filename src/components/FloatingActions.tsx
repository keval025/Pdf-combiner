import { SITE } from "@/lib/site";

/** Call + WhatsApp buttons pinned to the bottom of the screen on phones only. */
export default function FloatingActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-oak/30 bg-cream/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.35)] backdrop-blur md:hidden">
      <a href={`tel:${SITE.phoneTel}`} className="btn btn-dark flex-1 !min-h-12" aria-label={`Call ${SITE.name}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
        </svg>
        Call
      </a>
      <a
        href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Hi Bass Carpentry, I'd like a quote.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn flex-1 !min-h-12 bg-[#1a7f4b] text-white hover:bg-[#13613a]"
        aria-label="Message on WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.5 2 2 6.2 2 11.4c0 2 .7 3.9 1.9 5.4L2.700 21.500l4.500-1.200c1.400.7 3 1.100 4.800 1.100 5.500 0 10-4.200 10-9.400S17.500 2 12 2zm-3 5.800h1.300l.9 2.200-.8 1c.7 1.300 1.700 2.200 3.100 2.800l1-.9 2.100.9v1.200c-.4 1-1.500 1.500-2.600 1.300-3-.5-5.400-3-5.800-5.800-.1-.9.200-1.900.8-2.700z" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}
