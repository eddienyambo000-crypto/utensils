import { BRAND } from "@/lib/brand";
import { whatsappLink } from "@/lib/utils";

export default function WhatsAppFAB() {
  return (
    <a
      href={whatsappLink(
        `Hello ${BRAND.shortName} 👋 I'd like to ask about your utensils.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1faf54] text-white shadow-[0_8px_30px_-6px_rgba(31,175,84,0.6)] transition-transform duration-300 hover:scale-105 active:scale-95"
    >
      <span className="absolute inset-0 rounded-full bg-[#1faf54] opacity-60 motion-safe:animate-ping" />
      <svg className="relative" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.7 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.1.3.7 1.1 1.4 1.7.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.3.1.7-.1 1.4Z" />
      </svg>
    </a>
  );
}
