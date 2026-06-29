import { motion } from 'framer-motion';
import caraMenggorengImg from '../assets/cara-menggoreng.png';
import tipsPenyimpananImg from '../assets/tips-penyimpanan.png';

const educationData = [
  {
    image: caraMenggorengImg,
    imageAlt: 'Proses menggoreng kerupuk ubi hingga mekar sempurna',
    title: 'Cara Menggoreng yang Tepat',
    subtitle: 'Panduan Konsumen',
    steps: [
      'Panaskan minyak goreng hingga cukup panas (sekitar 170–180°C). Gunakan api sedang.',
      'Masukkan kerupuk mentah sedikit demi sedikit agar mekar rata.',
      'Goreng hingga mengembang sempurna dan berwarna keemasan, lalu tiriskan.',
      'Sajikan selagi hangat untuk kenikmatan tekstur renyah yang maksimal.',
    ],
  },
  {
    image: tipsPenyimpananImg,
    imageAlt: 'Kerupuk mentah tersimpan rapi dalam wadah kedap udara',
    title: 'Tips Penyimpanan',
    subtitle: 'Agar Tahan Lama',
    steps: [
      'Simpan di tempat kering dan sejuk, hindari paparan sinar matahari langsung.',
      'Gunakan wadah kedap udara atau plastik klip untuk mencegah kelembapan.',
      'Jangan mencampur dengan bahan makanan lain yang mengandung air.',
      'Dengan penyimpanan benar, kerupuk mentah bertahan hingga berbulan-bulan.',
    ],
  },
];

export default function EducationSection() {
  return (
    <section id="education-section" className="py-24 lg:py-32 bg-com-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block font-body text-sm font-semibold text-com-accent uppercase tracking-widest mb-4">
            Panduan Konsumen
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-com-primary mb-6">
            Maksimalkan Kelezatannya
          </h2>
          <p className="font-body text-lg text-com-secondary max-w-2xl mx-auto">
            Ikuti panduan kami untuk hasil kerupuk goreng yang sempurna.
          </p>
        </motion.div>

        <div className="space-y-24 lg:space-y-32">
          {educationData.map((item, index) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7 }}
                className={index % 2 !== 0 ? 'lg:order-2' : ''}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img src={item.image} alt={item.imageAlt} className="w-full h-[350px] lg:h-[450px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-com-primary/30 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 bg-com-surface/90 backdrop-blur-sm rounded-lg px-4 py-2">
                    <p className="font-body text-sm font-semibold text-com-accent">{item.subtitle}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={index % 2 !== 0 ? 'lg:order-1' : ''}
              >
                <span className="inline-block font-body text-sm font-semibold text-com-accent uppercase tracking-widest mb-3">
                  {item.subtitle}
                </span>
                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-com-primary mb-8">{item.title}</h3>
                <div className="space-y-5">
                  {item.steps.map((step, si) => (
                    <motion.div key={si} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 + si * 0.1 }} className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-8 h-8 bg-com-accent/10 rounded-full flex items-center justify-center">
                        <span className="font-body text-sm font-bold text-com-accent">{si + 1}</span>
                      </div>
                      <p className="font-body text-com-secondary leading-relaxed pt-1">{step}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
