import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socials = [
    { label: 'Instagram', href: '#' },
    { label: 'TikTok', href: '#' },
    { label: 'Pinterest', href: '#' },
    { label: 'Facebook', href: '#' },
  ];

  const columns = [
    {
      title: 'Boutique',
      links: ['Nouveautés', 'Sneakers', 'Running', 'Promotions'],
    },
    {
      title: 'Service',
      links: ['Livraison', 'Retours', 'Suivi commande', 'FAQ'],
    },
    {
      title: 'Légal',
      links: ['Mentions légales', 'CGV', 'Confidentialité', 'Cookies'],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 20% 0%, #E60023 0%, transparent 45%), radial-gradient(ellipse at 80% 100%, #FF6F00 0%, transparent 40%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-14 overflow-hidden">
          <motion.p
            initial={{ x: 0 }}
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="flex whitespace-nowrap text-5xl font-bold uppercase tracking-tight text-white/10 sm:text-7xl md:text-8xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            SOLEA · MARCHEZ DIFFÉREMENT · SOLEA · MARCHEZ DIFFÉREMENT ·&nbsp;
          </motion.p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a
              href="#top"
              className="text-3xl tracking-[0.2em] text-white"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              SOLEA
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Boutique multi-marques de chaussures. Des sneakers iconiques aux
              modèles lifestyle, trouvez la paire qui affirme votre style.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="group relative overflow-hidden rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-wider text-white/70 transition-colors hover:border-[#E60023] hover:text-white"
                >
                  <span className="relative z-10">{s.label}</span>
                  <span className="absolute inset-0 origin-left scale-x-0 bg-[#E60023] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6F00]">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#catalogue"
                      className="inline-block text-sm text-white/60 transition-all duration-300 hover:translate-x-1 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/40">
            © 2026 SOLEA — Tous droits réservés
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-white/40">
            <span className="transition hover:text-[#4CAF50]">Paiement sécurisé</span>
            <span className="transition hover:text-[#FFC0CB]">Livraison 48h</span>
            <span className="transition hover:text-[#FF6F00]">Retours 30 jours</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
