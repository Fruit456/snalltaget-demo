import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Train, Plane, Leaf, Clock, Wallet, Wifi } from 'lucide-react';

interface Comparison {
  label: string;
  icon: React.ElementType;
  train: { value: number; unit: string; display: string };
  flight: { value: number; unit: string; display: string };
  winner: 'train' | 'flight' | 'tie';
  description: string;
}

const comparisons: Comparison[] = [
  {
    label: 'CO₂-utsläpp',
    icon: Leaf,
    train: { value: 0.6, unit: 'kg', display: '0.6 kg' },
    flight: { value: 118, unit: 'kg', display: '118 kg' },
    winner: 'train',
    description: 'Stockholm–Berlin, per person',
  },
  {
    label: 'Total restid',
    icon: Clock,
    train: { value: 14, unit: 'tim', display: '14 tim' },
    flight: { value: 5, unit: 'tim', display: '~5 tim' },
    winner: 'train',
    description: 'Dörr till dörr inkl. incheckning & transfer',
  },
  {
    label: 'Pris från',
    icon: Wallet,
    train: { value: 399, unit: 'kr', display: '399 kr' },
    flight: { value: 1200, unit: 'kr', display: '~1 200 kr' },
    winner: 'train',
    description: 'Stockholm–Berlin, enkel resa',
  },
  {
    label: 'Fri Wi-Fi',
    icon: Wifi,
    train: { value: 1, unit: '', display: 'Ja, hela resan' },
    flight: { value: 0, unit: '', display: 'Sällan gratis' },
    winner: 'train',
    description: 'Jobba eller streama ombord',
  },
];

function ComparisonRow({ comp, index }: { comp: Comparison; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const trainPct = comp.label === 'CO₂-utsläpp'
    ? (comp.train.value / comp.flight.value) * 100
    : comp.label === 'Fri Wi-Fi' ? 100 : (comp.train.value / Math.max(comp.train.value, comp.flight.value)) * 100;
  const flightPct = comp.label === 'CO₂-utsläpp'
    ? 100
    : comp.label === 'Fri Wi-Fi' ? 30 : (comp.flight.value / Math.max(comp.train.value, comp.flight.value)) * 100;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-snall-red/10">
          <comp.icon className="size-5 text-snall-red" />
        </div>
        <div>
          <h3 className="font-semibold text-white">{comp.label}</h3>
          <p className="text-xs text-gray-500">{comp.description}</p>
        </div>
      </div>

      {/* Train bar */}
      <div className="mb-3">
        <div className="mb-1.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Train className="size-4 text-emerald-400" />
            Tåg
          </div>
          <span className="font-mono text-sm font-bold text-emerald-400">
            {comp.train.display}
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={isInView ? { width: `${Math.max(trainPct, 4)}%` } : {}}
            transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Flight bar */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Plane className="size-4 text-gray-500" />
            Flyg
          </div>
          <span className="font-mono text-sm font-bold text-gray-500">
            {comp.flight.display}
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-gray-600 to-gray-500"
            initial={{ width: 0 }}
            animate={isInView ? { width: `${Math.max(flightPct, 4)}%` } : {}}
            transition={{ duration: 1, delay: 0.4 + index * 0.1, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function TrainVsFlight() {
  return (
    <section className="bg-[#0a0a0f] px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Smarta val
          </span>
          <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Tåg vs. Flyg
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-snall-red" />
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            Stockholm–Berlin. Samma resa, helt olika upplevelse — och klimatavtryck.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {comparisons.map((comp, i) => (
            <ComparisonRow key={comp.label} comp={comp} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-12 max-w-2xl rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center"
        >
          <p className="text-lg text-emerald-300">
            Med nattåget <span className="font-bold">sover du bort restiden</span> och sparar en hotellnatt.
            Du vaknar utvilad i Berlin — med <span className="font-bold">99.5% lägre CO₂-avtryck</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
