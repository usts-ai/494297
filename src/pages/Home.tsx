import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { brands, categories, lookbook, products } from '../data/products';

const filters = ['Tous', 'Sneakers', 'Running', 'Urbain', 'Lifestyle'];

const Home: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState('Tous');
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const filtered =
    activeFilter === 'Tous'
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === activeFilter.toLowerCase()
        );

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) / 25);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / 25);
  };

  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <Header />

      <section
        ref={heroRef}
        onMouseMove={onMouseMove}
        className="relative flex min-h-[100svh] items-end overflow-hidden"
      >
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1800&q=85"
            alt="Sneaker rouge emblématique"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity, x: springX, y: springY }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pb-28 lg:px-8"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mb-4 text-xs uppercase tracking-[0.4em] text-[#FF6F00] sm:text-sm"
          >
            Boutique multi-marques
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            SOLEA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mt-5 max-w-md text-base text-white/75 sm:text-lg"
          >
            Des sneakers iconiques aux modèles lifestyle — trouvez la paire qui
            porte votre rythme.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#catalogue"
              className="rounded-full bg-[#E60023] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#FF6F00] hover:shadow-[0_0_40px_rgba(230,0,35,0.35)]"
            >
              Explorer le catalogue
            </a>
            <a
              href="#collections"
              className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
            >
              Voir les collections
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/50"
        >
          Défiler
        </motion.div>
      </section>

      <section className="border-y border-white/10 bg-[#0a0a0a] py-4 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex w-max gap-10 whitespace-nowrap"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="text-sm font-semibold uppercase tracking-[0.35em] text-white/40 transition hover:text-[#E60023]"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#FF6F00]">Sélection</p>
            <h2
              className="mt-2 text-3xl font-bold sm:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Collections
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/50">
            Filtrez par univers et découvrez des modèles pensés pour chaque
            allure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#catalogue"
              onClick={() =>
                setActiveFilter(
                  cat.label.charAt(0).toUpperCase() + cat.label.slice(1)
                )
              }
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <img
                src={cat.image}
                alt={cat.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-black/20" />
              <div className="absolute inset-0 flex flex-col items-start justify-end p-5">
                <span
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {cat.label}
                </span>
                <span className="mt-1 text-xs uppercase tracking-widest text-white/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Découvrir →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <section
        id="nouveautes"
        className="relative overflow-hidden py-16 sm:py-20"
        style={{
          background:
            'linear-gradient(120deg, #E60023 0%, #FF6F00 55%, #000 100%)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h2
              className="text-3xl font-bold text-white sm:text-4xl md:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Jusqu&apos;à -30% sur la sélection
            </h2>
            <p className="mt-2 text-white/85">
              Offre limitée — sneakers et running de saison.
            </p>
          </div>
          <a
            href="#catalogue"
            className="rounded-full bg-black px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
          >
            Profiter de l&apos;offre
          </a>
        </div>
      </section>

      <section id="catalogue" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#FF6F00]">Catalogue</p>
            <h2
              className="mt-2 text-3xl font-bold sm:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Coups de cœur
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === f
                    ? 'bg-[#E60023] text-white'
                    : 'border border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-white/50">
            Aucun modèle dans cette catégorie pour le moment.
          </p>
        )}
      </section>

      <section id="lookbook" className="bg-[#0a0a0a] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-[#FF6F00]">Inspiration</p>
            <h2
              className="mt-2 text-3xl font-bold sm:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Lookbook
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {lookbook.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
                className="group relative aspect-[16/11] overflow-hidden sm:aspect-[16/10]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <h3
                    className="text-2xl font-bold sm:text-3xl"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/70">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Livraison rapide',
              text: 'Expédition sous 24h, suivi en temps réel.',
              accent: '#FF6F00',
            },
            {
              title: 'Paiement sécurisé',
              text: 'Carte, Stripe et PayPal — 3D Secure.',
              accent: '#4CAF50',
            },
            {
              title: 'Retours faciles',
              text: '30 jours pour changer d\u2019avis, sans stress.',
              accent: '#FFC0CB',
            },
            {
              title: 'Espace client',
              text: 'Commandes, favoris et historique centralisés.',
              accent: '#E60023',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
            >
              <div
                className="mb-4 h-1 w-10 rounded-full"
                style={{ background: item.accent }}
              />
              <h3
                className="text-lg font-semibold"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 70% 50%, #E6002333 0%, transparent 50%)',
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold sm:text-5xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Rejoignez le club SOLEA
          </motion.h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-white/55 sm:text-base">
            Accès anticipé aux drops, conseils stylistiques et offres exclusives
            — tout en français, tout pour vos prochaines foulées.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              readOnly
              placeholder="votre@email.fr"
              className="flex-1 rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#E60023]"
            />
            <button
              type="button"
              className="rounded-full bg-[#E60023] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#FF6F00]"
            >
              S&apos;inscrire
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
