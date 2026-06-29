import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const uspData = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    ),
    title: 'Pengeringan Alami',
    description: 'Dijemur langsung di bawah terik matahari, menghasilkan kerupuk yang tahan lama dan awet disimpan dalam waktu yang lama.',
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66L12 14" />
        <path d="M11 2c0 0 5 2 5 8" />
        <path d="M15 6c0 0 3 1.5 3 5" />
        <path d="M7 4c0 0 2.5 1 3.5 4" />
      </svg>
    ),
    title: '100% Bebas Pengawet',
    description: 'Murni dari ubi pilihan hasil bumi desa, tanpa tambahan bahan kimia atau pengawet buatan apa pun.',
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12c0-4 3-7.5 3-7.5S12 2 12 2s-3 2.5-3 4.5S12 12 12 12z" />
        <path d="M12 12c-4 0-7.5 3-7.5 3S2 12 2 12s2.5-3 4.5-3S12 12 12 12z" />
        <path d="M12 12c0 4 3 7.5 3 7.5s-3 2.5-3 2.5-3-2.5-3-4.5S12 12 12 12z" />
        <path d="M12 12c4 0 7.5 3 7.5 3s2.5-3 2.5-3-2.5-3-4.5-3S12 12 12 12z" />
      </svg>
    ),
    title: 'Mekar Sempurna',
    description: 'Tidak bantat saat digoreng. Tekstur renyah dan mekar maksimal yang membuat kerupuk semakin nikmat.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function USPSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="usp-section" className="py-24 lg:py-32 bg-com-bg relative">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-body text-sm font-semibold text-com-accent uppercase tracking-widest mb-4">
            Mengapa Memilih Kami
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-com-primary mb-6">
            Keunggulan Produk Kami
          </h2>
          <p className="font-body text-lg text-com-secondary max-w-2xl mx-auto">
            Kerupuk ubi mentah kami diproses dengan metode tradisional turun-temurun yang menjamin kualitas dan cita rasa terbaik.
          </p>
        </motion.div>

        {/* USP Cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {uspData.map((usp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group bg-com-surface rounded-2xl p-8 lg:p-10 shadow-sm hover:shadow-xl hover:shadow-com-primary/5 border border-com-primary/5 hover:border-com-accent/20 transition-all duration-500 relative overflow-hidden"
            >
              {/* Background accent on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-com-accent/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-com-accent/10 group-hover:bg-com-accent/15 rounded-xl flex items-center justify-center text-com-accent mb-6 transition-colors duration-300">
                  {usp.icon}
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl lg:text-2xl text-com-primary mb-4">
                  {usp.title}
                </h3>
                <p className="font-body text-com-secondary leading-relaxed">
                  {usp.description}
                </p>
              </div>

              {/* Decorative number */}
              <span className="absolute top-6 right-6 font-heading text-6xl font-bold text-com-primary/3 select-none">
                {String(index + 1).padStart(2, '0')}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
