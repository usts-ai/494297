import React from 'react';
import { motion } from 'framer-motion';
import type { Product } from '../data/products';

type Props = {
  product: Product;
  index: number;
};

const ProductCard: React.FC<Props> = ({ product, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#111]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

        {product.tag && (
          <span
            className="absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white"
            style={{
              background:
                product.tag === 'Promo'
                  ? '#FF6F00'
                  : product.tag === 'Nouveau'
                    ? '#4CAF50'
                    : '#E60023',
            }}
          >
            {product.tag}
          </span>
        )}

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="absolute bottom-4 left-4 right-4 translate-y-4 rounded-full bg-white py-3 text-xs font-semibold uppercase tracking-widest text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          Aperçu rapide
        </motion.button>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#FF6F00]">
          {product.brand}
        </p>
        <h3
          className="text-base font-semibold text-white sm:text-lg"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-medium text-white">{product.price} €</span>
          {product.oldPrice && (
            <span className="text-sm text-white/40 line-through">
              {product.oldPrice} €
            </span>
          )}
        </div>
        <p className="text-xs text-white/40">
          {product.color} · {product.category}
        </p>
      </div>
    </motion.article>
  );
};

export default ProductCard;
