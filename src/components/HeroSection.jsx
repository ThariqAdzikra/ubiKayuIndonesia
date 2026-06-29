import { motion } from 'framer-motion';
import heroImg from '../assets/hero-kerupuk.png';

export default function HeroSection() {
  const scrollToOrder = () => {
    const el = document.getElementById('order-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero-section"
      className="min-h-screen flex items-center bg-com-bg relative overflow-hidden"
    >
      {/* Subtle decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-com-accent/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-com-secondary/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="order-2 lg:order-1"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-com-accent/10 text-com-accent px-4 py-2 rounded-full text-sm font-medium font-body mb-6"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            Produk Unggulan Desa Alam Panjang
          </motion.div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-com-primary leading-tight mb-6">
            Renyahnya Tradisi{' '}
            <span className="relative inline-block">
              di Setiap Gigitan
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                className="absolute bottom-1 left-0 w-full h-3 bg-com-accent/15 -z-10 origin-left rounded"
              />
            </span>
          </h1>

          <p className="font-body text-lg md:text-xl text-com-secondary leading-relaxed mb-8 max-w-xl">
            Kerupuk ubi mentah premium Desa Alam Panjang. Mekar sempurna, tanpa pengawet, cocok untuk peluang usaha Anda.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              onClick={scrollToOrder}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-com-accent hover:bg-com-accent-hover text-white font-body font-semibold px-8 py-4 rounded-xl shadow-lg shadow-com-accent/25 transition-colors duration-300 cursor-pointer"
            >
              Pesan Sekarang
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V8H8" />
              </svg>
            </motion.button>

            <motion.a
              href="#usp-section"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-com-surface hover:bg-com-primary/5 text-com-primary font-body font-semibold px-8 py-4 rounded-xl border-2 border-com-primary/10 transition-colors duration-300"
            >
              Pelajari Lebih
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </motion.a>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex gap-8 mt-12 pt-8 border-t border-com-primary/10"
          >
            {[
              { value: '100%', label: 'Alami' },
              { value: '0', label: 'Pengawet' },
              { value: '5 Kg', label: 'Min. Order' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-heading text-2xl md:text-3xl text-com-accent font-bold">{stat.value}</p>
                <p className="font-body text-sm text-com-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="order-1 lg:order-2 relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-com-primary/10">
            <img
              src={heroImg}
              alt="Kerupuk ubi mentah premium dalam keranjang bambu"
              className="w-full h-[400px] lg:h-[550px] object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-com-primary/20 via-transparent to-transparent" />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-com-surface rounded-xl p-4 shadow-xl shadow-com-primary/10 border border-com-primary/5"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-com-accent/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-com-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <p className="font-body text-xs text-com-secondary">Terjamin</p>
                <p className="font-heading text-sm font-bold text-com-primary">Tanpa Pengawet</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
