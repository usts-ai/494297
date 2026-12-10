import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { label: 'Nouveautés', href: '#nouveautes' },
  { label: 'Collections', href: '#collections' },
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Lookbook', href: '#lookbook' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-md shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="group relative z-50">
            <span
              className="font-display text-2xl tracking-[0.2em] text-white sm:text-3xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              SOLEA
            </span>
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#E60023] transition-all duration-300 group-hover:w-full" />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative text-sm font-medium uppercase tracking-widest text-white/80 transition-colors hover:text-white"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#FF6F00] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Rechercher"
              className="hidden rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white sm:block"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Compte"
              className="hidden rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white sm:block"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Panier"
              onClick={() => setCartOpen((v) => !v)}
              className="relative rounded-full p-2 text-white transition hover:bg-white/10"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6h15l-1.5 9h-12z" strokeLinejoin="round" />
                <path d="M6 6L5 3H2" strokeLinecap="round" />
                <circle cx="9" cy="20" r="1.2" fill="currentColor" />
                <circle cx="17" cy="20" r="1.2" fill="currentColor" />
              </svg>
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E60023] text-[10px] font-bold text-white">
                2
              </span>
            </button>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-6 bg-white"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-6 bg-white"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-6 bg-white"
              />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {cartOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute right-4 top-full mt-2 w-[min(90vw,320px)] overflow-hidden rounded-2xl border border-white/10 bg-black/95 p-4 text-white shadow-2xl sm:right-8"
            >
              <p className="mb-3 text-xs uppercase tracking-widest text-white/50">Panier</p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&q=80"
                    alt="Pulse Runner"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Pulse Runner Rouge</p>
                    <p className="text-xs text-white/50">Taille 42 · ×1</p>
                    <p className="text-sm text-[#FF6F00]">149 €</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=120&q=80"
                    alt="Cloud Walker"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Cloud Walker</p>
                    <p className="text-xs text-white/50">Taille 40 · ×1</p>
                    <p className="text-sm text-[#FF6F00]">139 €</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-sm text-white/60">Total</span>
                <span className="text-lg font-semibold">288 €</span>
              </div>
              <button
                type="button"
                className="mt-3 w-full rounded-full bg-[#E60023] py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#FF6F00]"
              >
                Commander
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black md:hidden"
          >
            <motion.nav
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ delay: 0.1 }}
              className="flex h-full flex-col items-center justify-center gap-8"
            >
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="text-3xl font-semibold uppercase tracking-widest text-white"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <span className="mt-6 text-xs uppercase tracking-[0.3em] text-[#E60023]">
                Boutique chaussures
              </span>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
