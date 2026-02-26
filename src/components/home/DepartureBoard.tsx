import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Clock, Users, ArrowRight } from 'lucide-react';

interface Departure {
  id: string;
  time: string;
  destination: string;
  via: string;
  type: 'Dagtåg' | 'Nattåg';
  platform: string;
  price: number;
  seatsLeft: number;
  status: 'I tid' | 'Boarding' | 'Avgått';
}

const departures: Departure[] = [
  { id: '1', time: '08:15', destination: 'Köpenhamn', via: 'Linköping, Malmö', type: 'Dagtåg', platform: '15', price: 199, seatsLeft: 12, status: 'Boarding' },
  { id: '2', time: '10:30', destination: 'Hamburg', via: 'Malmö, Köpenhamn', type: 'Dagtåg', platform: '15', price: 349, seatsLeft: 34, status: 'I tid' },
  { id: '3', time: '17:45', destination: 'Berlin', via: 'Malmö, Hamburg', type: 'Nattåg', platform: '12', price: 399, seatsLeft: 8, status: 'I tid' },
  { id: '4', time: '18:20', destination: 'Åre', via: 'Sundsvall, Östersund', type: 'Nattåg', platform: '3', price: 299, seatsLeft: 3, status: 'I tid' },
  { id: '5', time: '20:00', destination: 'Salzburg', via: 'Malmö, Hamburg, München', type: 'Nattåg', platform: '15', price: 499, seatsLeft: 15, status: 'I tid' },
  { id: '6', time: '22:10', destination: 'Dresden', via: 'Malmö, Berlin', type: 'Nattåg', platform: '12', price: 429, seatsLeft: 21, status: 'I tid' },
];

function useCurrentTime() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  return time;
}

function StatusBadge({ status }: { status: Departure['status'] }) {
  const colors = {
    'I tid': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    'Boarding': 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse',
    'Avgått': 'bg-gray-500/20 text-gray-500 border-gray-500/30',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${colors[status]}`}>
      {status}
    </span>
  );
}

function SeatsIndicator({ seats }: { seats: number }) {
  const urgency = seats <= 5 ? 'text-red-400' : seats <= 15 ? 'text-amber-400' : 'text-emerald-400';
  return (
    <div className={`flex items-center gap-1.5 text-sm font-medium ${urgency}`}>
      <Users className="size-3.5" />
      {seats <= 5 ? `Bara ${seats} kvar!` : `${seats} platser`}
    </div>
  );
}

function DepartureRow({ dep, index }: { dep: Departure; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.07 }}
      className="group border-b border-white/[0.06] px-4 py-4 transition-colors hover:bg-white/[0.03]"
    >
      {/* Desktop row */}
      <div className="hidden items-center gap-4 md:grid md:grid-cols-[80px_1fr_120px_100px_100px_100px]">
        <div className="font-mono text-xl font-bold tracking-tight text-white">
          {dep.time}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-serif text-lg font-semibold text-white">{dep.destination}</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-gray-400">{dep.type}</span>
          </div>
          <p className="truncate text-xs text-gray-500">via {dep.via}</p>
        </div>
        <StatusBadge status={dep.status} />
        <SeatsIndicator seats={dep.seatsLeft} />
        <div>
          <span className="text-xs text-gray-500">Från</span>
          <p className="text-lg font-bold text-white">{dep.price} kr</p>
        </div>
        <div className="flex justify-end">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 rounded-lg bg-snall-red px-4 py-2 text-sm font-semibold text-white opacity-80 transition-opacity group-hover:opacity-100">
            Boka <ArrowRight className="size-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Mobile card */}
      <div className="flex flex-col gap-3 md:hidden">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xl font-bold text-white">{dep.time}</span>
              <StatusBadge status={dep.status} />
            </div>
            <p className="mt-1 font-serif text-lg font-semibold text-white">{dep.destination}</p>
            <p className="text-xs text-gray-500">via {dep.via}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-500">Från</span>
            <p className="text-xl font-bold text-white">{dep.price} kr</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <SeatsIndicator seats={dep.seatsLeft} />
          <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 rounded-lg bg-snall-red px-4 py-2 text-sm font-semibold text-white">
            Boka <ArrowRight className="size-3.5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function DepartureBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const now = useCurrentTime();

  const timeStr = now.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <section ref={ref} className="bg-[#0a0a0f] px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="size-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">Live avgångar</span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-white md:text-5xl">
              Avgångar Stockholm C
            </h2>
            <p className="mt-2 capitalize text-gray-500">{dateStr}</p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3">
            <Clock className="size-5 text-snall-gold" />
            <span className="font-mono text-2xl font-bold tracking-tight text-white">
              {isInView ? timeStr : '00:00:00'}
            </span>
          </div>
        </motion.div>

        {/* Table header — desktop */}
        <div className="mb-1 hidden border-b border-white/10 px-4 pb-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500 md:grid md:grid-cols-[80px_1fr_120px_100px_100px_100px]">
          <span>Avgång</span>
          <span>Destination</span>
          <span>Status</span>
          <span>Platser</span>
          <span>Pris</span>
          <span />
        </div>

        <div className="divide-y divide-white/[0.04] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
          {departures.map((dep, i) => (
            <DepartureRow key={dep.id} dep={dep} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex items-center justify-between"
        >
          <p className="text-xs text-gray-600">
            Avgångar uppdateras i realtid. Priser gäller 2:a klass.
          </p>
          <button className="flex items-center gap-1 text-sm font-medium text-snall-gold transition-colors hover:text-snall-gold/80">
            Alla avgångar <ArrowRight className="size-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
