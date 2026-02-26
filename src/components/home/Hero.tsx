import { motion } from 'framer-motion';
import { MapPin, ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const fromOptions = ['Stockholm', 'Malmö', 'Göteborg'];
const toOptions = ['Köpenhamn', 'Berlin', 'Åre', 'Oslo', 'Hamburg', 'Österrike'];

export function Hero() {
  const [from, setFrom] = useState('Stockholm');
  const [to, setTo] = useState('Köpenhamn');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const selectStyle =
    'w-full rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:border-snall-gold focus:outline-none focus:ring-2 focus:ring-snall-gold/50';

  return (
    <section className="relative flex h-screen w-full items-start justify-center overflow-hidden">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{
          backgroundImage: `url(https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Sn%C3%A4llt%C3%A5get_Riddarhuset_01.jpg/1920px-Sn%C3%A4llt%C3%A5get_Riddarhuset_01.jpg)`,
        }}
      />
      {/* Dark overlay gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-transparent"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-24 text-center md:pt-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.p
            variants={itemVariants}
            className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-snall-gold"
          >
            VÄLKOMMEN OMBORD
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mb-4 font-serif text-4xl font-bold leading-tight text-white md:mb-6 md:text-7xl lg:text-8xl"
          >
            Res annorlunda
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mb-8 max-w-2xl text-base text-white/80 md:mb-10 md:text-xl"
          >
            Snälltåget tar dig från Sverige till Europas mest spännande städer. Med
            nattåg, restaurangvagn och sovkupéer – precis som tågresor ska vara.
          </motion.p>

          {/* Glassmorphism booking widget */}
          <motion.div
            variants={itemVariants}
            className="glass w-full max-w-3xl rounded-2xl p-4 md:p-6"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-4">
              <div className="flex-1">
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white">
                  Varifrån
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/70" />
                  <select
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className={`${selectStyle} pl-10`}
                  >
                    {fromOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-snall-dark text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex-1">
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white">
                  Vart
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/70" />
                  <select
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className={`${selectStyle} pl-10`}
                  >
                    {toOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-snall-dark text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-snall-red px-8 py-3 font-semibold text-white transition-colors hover:bg-snall-red-dark md:w-auto"
              >
                Sök resa
                <ArrowRight className="size-5" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator — positioned relative to the section, not the content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex flex-col items-center gap-1"
        >
          <ChevronDown className="size-8 text-white/70" strokeWidth={2} />
        </motion.div>
      </motion.div>
    </section>
  );
}
