import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, UtensilsCrossed, Moon } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    iconColor: 'text-green-500',
    title: 'Klimatsmart',
    description:
      'Tåget är det mest klimatvänliga sättet att resa. Med Snälltåget gör du ett aktivt val för planeten.',
  },
  {
    icon: UtensilsCrossed,
    iconColor: 'text-snall-gold',
    title: 'Krogen ombord',
    description:
      'Vår restaurangvagn serverar riktigt god mat på porslin och dryck i glas. Som det ska vara.',
  },
  {
    icon: Moon,
    iconColor: 'text-blue-400',
    title: 'Sovkupéer',
    description:
      'Somna hemma, vakna framme. Våra bekväma sovkupéer gör nattresan till en upplevelse.',
  },
];

const stats = [
  { value: '2M+', label: 'Resenärer' },
  { value: '17+', label: 'År på spåret' },
  { value: '170', label: 'Mil längsta linje' },
  { value: '8', label: 'Länder' },
];

function AnimatedStat({ value, label, index }: { value: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center"
    >
      <span className="font-serif text-4xl font-bold text-gradient md:text-5xl">{value}</span>
      <span className="mt-1 text-sm uppercase tracking-wider text-gray-500">{label}</span>
    </motion.div>
  );
}

export function WhySnalltaget() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-4xl font-bold text-snall-dark md:text-5xl">
            Varför välja Snälltåget?
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 bg-snall-red" />
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl bg-snall-cream p-8 text-center"
            >
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-white/80">
                <feature.icon
                  className={`size-8 ${feature.iconColor}`}
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-snall-dark">
                {feature.title}
              </h3>
              <p className="mt-2 text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-12 py-16 md:gap-20">
          {stats.map((stat, index) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              label={stat.label}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
