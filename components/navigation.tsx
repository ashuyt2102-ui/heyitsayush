"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Moon, Sun } from "lucide-react";
import { site } from "@/lib/data";
import { scrollTo } from "./providers";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  }, []);

  const handleLinkClick = useCallback(
    (href: string) => {
      setIsOpen(false);
      setIsSearchOpen(false);
      if (href.startsWith("#")) {
        scrollTo(href);
      } else {
        router.push(href);
      }
    },
    [router],
  );

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-40 border-b border-white/5 bg-charcoal/80 backdrop-blur-md"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between px-6 lg:px-12 py-4 lg:py-6">
          <Link
            href="#"
            className="flex items-center gap-2"
            onClick={() => {
              setIsOpen(false);
              setIsSearchOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="text-champagne font-serif font-bold text-xl tracking-tighter select-none">
              {site.monogram}
            </span>
            <span className="hidden sm:block text-off-white font-semibold text-xs tracking-[0.2em] uppercase opacity-80 select-none">
              {site.name}
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-6 2xl:gap-8">
            {site.nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="nav-link text-xs font-semibold tracking-wider uppercase text-off-white/60 hover:text-off-white transition-colors select-none"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
              >
                {item.label}
              </Link>
            ))}
            <button
              className="hidden sm:flex items-center gap-2 border border-white/10 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-off-white hover:text-champagne hover:border-champagne transition-all select-none"
              onClick={() => setIsSearchOpen((v) => !v)}
            >
              <Search className="w-3 h-3" />
              <span>Search</span>
            </button>
            <ThemeToggle onClick={toggleTheme} />
          </div>

          <div className="xl:hidden flex items-center gap-3">
            <ThemeToggle onClick={toggleTheme} />
            <button
              className="w-10 h-10 rounded-none flex items-center justify-center border border-white/10 hover:bg-white/5 transition-colors"
              aria-label="Open menu"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-charcoal"
          >
            <div className="px-6 py-5 sm:py-8 flex items-center justify-between border-b border-white/5">
              <span className="text-champagne font-serif font-bold text-xl tracking-tighter">
                {site.monogram}
              </span>
              <div className="flex items-center gap-3">
                <ThemeToggle onClick={toggleTheme} />
                <button
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-white/5 transition-colors"
                  aria-label="Close menu"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-1 flex flex-col justify-center px-6 sm:px-8 py-8 sm:py-10"
            >
              <ul className="space-y-1">
                {site.nav.map((item) => (
                  <li key={item.label}>
                    <motion.div whileHover={{ x: 4 }} className="mb-2 sm:mb-5">
                      <button
                        className="block w-full py-1 text-left text-[clamp(1.75rem,7vw,2.5rem)] font-serif font-bold text-off-white tracking-tighter select-none focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-4"
                        onClick={() => {
                          setIsOpen(false);
                          handleLinkClick(item.href);
                        }}
                      >
                        {item.label}
                      </button>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <div className="mt-12 flex flex-col gap-4">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-grey text-sm tracking-wider uppercase hover:text-champagne transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-grey text-sm tracking-wider uppercase hover:text-champagne transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="text-muted-grey text-sm tracking-wider uppercase hover:text-champagne transition-colors"
                >
                  Email
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Search overlay (minimal) */}
      <AnimatePresence>
        {isSearchOpen ? (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-50 bg-charcoal flex flex-col"
          >
            <div className="px-6 py-8 flex items-center justify-between border-b border-white/5">
              <span className="text-champagne font-serif font-bold text-xl tracking-tighter">
                {site.monogram}
              </span>
              <div className="flex items-center gap-3">
                <ThemeToggle onClick={toggleTheme} />
                <button
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-white/5 transition-colors"
                  aria-label="Close search"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center px-6">
              <input
                type="text"
                placeholder="Search projects…"
                className="w-full max-w-xl bg-transparent border-b border-white/20 pb-2 text-2xl font-light text-off-white placeholder-muted-grey/50 outline-none transition-colors focus:border-champagne"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ThemeToggle({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      onClick={onClick}
    >
      <Sun className="theme-toggle-icon theme-toggle-sun w-4 h-4" aria-hidden="true" />
      <Moon className="theme-toggle-icon theme-toggle-moon w-4 h-4" aria-hidden="true" />
    </button>
  );
}
