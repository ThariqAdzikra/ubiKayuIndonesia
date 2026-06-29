import { motion } from 'framer-motion';
import komunitasImg from '../assets/komunitas-umkm.png';

export default function StorytellingSection() {
  return (
    <section id="storytelling-section" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={komunitasImg}
          alt="Komunitas UMKM Desa Alam Panjang"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-com-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-com-primary/40 via-transparent to-com-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative Element */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-1 bg-com-accent rounded-full" />
          </div>

          <span className="inline-block font-body text-sm font-semibold text-com-accent uppercase tracking-widest mb-6">
            Cerita Kami
          </span>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white mb-8 leading-tight">
            Setiap Pembelian, Satu Langkah untuk Desa
          </h2>

          <p className="font-body text-lg md:text-xl text-white/85 leading-relaxed mb-8 max-w-3xl mx-auto">
            Di balik setiap keping kerupuk ubi mentah ini, ada tangan-tangan terampil ibu-ibu 
            Desa Alam Panjang yang bekerja dengan penuh dedikasi. Mereka mewarisi resep dan 
            teknik turun-temurun yang telah menjadi bagian dari identitas desa.
          </p>

          <p className="font-body text-lg md:text-xl text-white/85 leading-relaxed mb-12 max-w-3xl mx-auto">
            Dengan memesan kerupuk ubi kami, Anda tidak hanya mendapatkan produk berkualitas 
            premium — Anda turut <strong className="text-com-accent font-semibold">memberdayakan perekonomian warga desa</strong> dan 
            melestarikan tradisi kuliner yang berharga.
          </p>

          {/* Impact Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: '20+', label: 'Pengrajin' },
              { value: '1', label: 'Desa' },
              { value: '∞', label: 'Dampak' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-heading text-3xl md:text-4xl text-com-accent font-bold mb-1">
                  {stat.value}
                </p>
                <p className="font-body text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
