import { useState } from 'react';
import { motion } from 'framer-motion';

const WA_NUMBER = '6281234567890'; // Ganti dengan nomor BUMDes
const PRICE_PER_KG = 25000; // Harga per kg (sesuaikan)
const MIN_ORDER = 5;

export default function OrderSection() {
  const [quantity, setQuantity] = useState(MIN_ORDER);

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 0) setQuantity(val);
  };

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => Math.max(MIN_ORDER, q - 1));

  const totalPrice = quantity * PRICE_PER_KG;

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

  const generateWALink = () => {
    const message = encodeURIComponent(
      `Halo BUMDes Alam Panjang! 👋\n\nSaya ingin memesan kerupuk ubi mentah:\n📦 Jumlah: ${quantity} Kg\n💰 Estimasi: ${formatRupiah(totalPrice)}\n\nMohon informasi ketersediaan dan pengiriman. Terima kasih! 🙏`
    );
    return `https://wa.me/${WA_NUMBER}?text=${message}`;
  };

  return (
    <section id="order-section" className="py-24 lg:py-32 bg-com-bg relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-com-accent/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-body text-sm font-semibold text-com-accent uppercase tracking-widest mb-4">
            Pemesanan
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-com-primary mb-6">
            Pesan Sekarang
          </h2>
          <p className="font-body text-lg text-com-secondary max-w-2xl mx-auto">
            Minimum pemesanan {MIN_ORDER} Kg. Langsung terhubung dengan BUMDes via WhatsApp.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-com-surface rounded-3xl shadow-2xl shadow-com-primary/8 border border-com-primary/5 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-com-accent to-com-accent-hover px-8 py-6">
              <h3 className="font-heading text-2xl text-white mb-1">Form Pemesanan Grosir</h3>
              <p className="font-body text-white/80 text-sm">Kerupuk Ubi Mentah Premium — Desa Alam Panjang</p>
            </div>

            {/* Body */}
            <div className="p-8 lg:p-10">
              {/* Info */}
              <div className="bg-com-accent/5 rounded-xl p-5 mb-8 border border-com-accent/10">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-com-accent mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <p className="font-body text-sm text-com-secondary">
                    Harga <strong className="text-com-primary">{formatRupiah(PRICE_PER_KG)}/Kg</strong>. Minimum order <strong className="text-com-primary">{MIN_ORDER} Kg</strong>. Harga bisa berubah untuk pemesanan besar.
                  </p>
                </div>
              </div>

              {/* Quantity Input */}
              <div className="mb-8">
                <label className="block font-body text-sm font-semibold text-com-primary mb-3">
                  Jumlah Pesanan (Kg)
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={decrement}
                    className="w-12 h-12 bg-com-bg hover:bg-com-primary/5 border border-com-primary/10 rounded-xl flex items-center justify-center text-com-primary font-bold text-xl transition-colors cursor-pointer"
                  >
                    −
                  </button>
                  <input
                    id="order-quantity"
                    type="number"
                    min={MIN_ORDER}
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="flex-1 h-12 bg-com-bg border border-com-primary/10 rounded-xl text-center font-body text-xl font-bold text-com-primary focus:outline-none focus:ring-2 focus:ring-com-accent/30 focus:border-com-accent transition-all"
                  />
                  <button
                    onClick={increment}
                    className="w-12 h-12 bg-com-bg hover:bg-com-primary/5 border border-com-primary/10 rounded-xl flex items-center justify-center text-com-primary font-bold text-xl transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
                {quantity < MIN_ORDER && (
                  <p className="font-body text-sm text-red-500 mt-2">Minimum pemesanan {MIN_ORDER} Kg.</p>
                )}
              </div>

              {/* Price Summary */}
              <div className="bg-com-bg rounded-xl p-5 mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-body text-com-secondary">Harga per Kg</span>
                  <span className="font-body font-semibold text-com-primary">{formatRupiah(PRICE_PER_KG)}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-body text-com-secondary">Jumlah</span>
                  <span className="font-body font-semibold text-com-primary">{quantity} Kg</span>
                </div>
                <div className="border-t border-com-primary/10 my-3" />
                <div className="flex justify-between items-center">
                  <span className="font-body font-semibold text-com-primary">Estimasi Total</span>
                  <span className="font-heading text-2xl font-bold text-com-accent">{formatRupiah(totalPrice)}</span>
                </div>
              </div>

              {/* CTA */}
              <motion.a
                href={generateWALink()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-center gap-3 font-body font-bold text-lg text-white py-4 rounded-xl shadow-lg transition-colors duration-300 ${
                  quantity >= MIN_ORDER
                    ? 'bg-com-accent hover:bg-com-accent-hover shadow-com-accent/25'
                    : 'bg-gray-400 cursor-not-allowed pointer-events-none'
                }`}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Hubungi BUMDes via WhatsApp
              </motion.a>

              <p className="font-body text-xs text-com-secondary/70 text-center mt-4">
                Anda akan diarahkan ke WhatsApp dengan pesan otomatis.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
