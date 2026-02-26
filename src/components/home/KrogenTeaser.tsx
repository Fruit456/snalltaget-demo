import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const KROGEN_URL = 'https://www.snalltaget.se/krogen-ombord';

export function KrogenTeaser() {
  return (
    <section className="relative h-[500px] overflow-hidden md:h-[600px]">
      {/* Parallax background */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)`,
        }}
        aria-hidden
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" aria-hidden />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center"
      >
        <motion.p
          variants={itemVariants}
          transition={{ duration: 0.5 }}
          className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-snall-gold"
        >
          KROGEN OMBORD
        </motion.p>
        <motion.h2
          variants={itemVariants}
          transition={{ duration: 0.5 }}
          className="mb-6 font-serif text-3xl font-bold text-white md:text-6xl"
        >
          Mat & dryck som det ska vara
        </motion.h2>
        <motion.p
          variants={itemVariants}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-base text-white/80 md:text-lg"
        >
          I vår restaurangvagn serverar vi riktigt god mat på porslin och goda drycker i
          glas. Boka bord i förväg – det är populärt.
        </motion.p>
        <motion.a
          href={KROGEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          variants={itemVariants}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 inline-flex items-center gap-2 rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-snall-dark"
        >
          Upptäck Krogen
          <ExternalLink className="size-5" />
        </motion.a>
      </motion.div>
    </section>
  );
}
