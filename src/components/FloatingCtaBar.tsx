"use client";

import { useState, useEffect } from "react";
import { Calendar, MessageSquare, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { BOOKING_ENGINE_URL } from "@/lib/constants";
import { Link, usePathname } from "@/lib/navigation";

export function FloatingCtaBar() {
  const tNav = useTranslations("Navbar");
  const tRooms = useTranslations("RoomBookingForm");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 300);
      setShowBackToTop(y > 800);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isRoomsPage = pathname === "/rooms";

  return (
    <aside
      aria-label="Quick Actions"
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-2 transition-all duration-300 ${
        scrolled ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      {/* Scroll to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="hidden sm:flex h-11 w-11 items-center justify-center rounded-full bg-card/90 backdrop-blur-md text-foreground border border-border shadow-lg hover:bg-secondary transition-colors"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Ask a question shortcut on rooms page */}
      {isRoomsPage && (
        <a
          href="#ask-question"
          className="hidden md:inline-flex items-center gap-2 h-11 px-4 rounded-full bg-card/90 backdrop-blur-md text-foreground border border-border shadow-lg text-xs uppercase tracking-[0.08em] font-sourcesans font-semibold hover:bg-secondary transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-primary" />
          <span>{tRooms("askUs")}</span>
        </a>
      )}

      {/* Main Book Now CTA Button */}
      <a
        href={BOOKING_ENGINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground shadow-xl text-xs uppercase tracking-[0.08em] font-sourcesans font-semibold hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all"
      >
        <Calendar className="w-4 h-4" />
        <span>{tNav("checkAvailability")}</span>
      </a>
    </aside>
  );
}
