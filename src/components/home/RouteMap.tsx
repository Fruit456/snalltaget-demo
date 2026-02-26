import { motion } from 'framer-motion';
import { ArrowRight, Sun, MoonStar, Train } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Route {
  id: string;
  from: string;
  to: string;
  type: 'day' | 'night';
  label: string;
  duration: string;
  gradient: string;
  isNew?: boolean;
}

const routes: Route[] = [
  {
    id: 'sthlm-kph',
    from: 'Stockholm',
    to: 'Köpenhamn',
    type: 'day',
    label: 'Dagtåg',
    duration: '5 timmar',
    gradient: 'from-sky-500/20 to-blue-600/20',
  },
  {
    id: 'sthlm-berlin',
    from: 'Stockholm',
    to: 'Berlin',
    type: 'night',
    label: 'Nattåg',
    duration: '14 timmar',
    gradient: 'from-amber-500/20 to-orange-600/20',
  },
  {
    id: 'sthlm-are',
    from: 'Stockholm',
    to: 'Åre',
    type: 'night',
    label: 'Nattåg',
    duration: '10 timmar',
    gradient: 'from-cyan-400/20 to-teal-600/20',
  },
  {
    id: 'malmo-oslo',
    from: 'Malmö',
    to: 'Oslo',
    type: 'day',
    label: 'Dagtåg',
    duration: '6 timmar',
    gradient: 'from-emerald-400/20 to-green-600/20',
    isNew: true,
  },
  {
    id: 'sthlm-hamburg',
    from: 'Stockholm',
    to: 'Hamburg',
    type: 'day',
    label: 'Dagtåg',
    duration: '10 timmar',
    gradient: 'from-rose-400/20 to-pink-600/20',
    isNew: true,
  },
  {
    id: 'sthlm-osterrike',
    from: 'Malmö',
    to: 'Salzburg',
    type: 'night',
    label: 'Nattåg',
    duration: '20 timmar',
    gradient: 'from-violet-400/20 to-purple-600/20',
  },
];

function RouteCard({ route, index }: { route: Route; index: number }) {
  const TypeIcon = route.type === 'day' ? Sun : MoonStar;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div
        className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br ${route.gradient} p-6 transition-all duration-300 hover:border-white/[0.12] hover:shadow-lg hover:shadow-white/[0.03]`}
      >
        {route.isNew && (
          <span className="absolute right-4 top-4 rounded-full bg-snall-red px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Nyhet
          </span>
        )}

        <div className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400">
          <TypeIcon className="size-3.5" />
          {route.label}
        </div>

        {/* From -> To with animated line */}
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="font-serif text-xl font-semibold text-white">{route.from}</p>
          </div>

          <div className="flex flex-1 items-center justify-center gap-1">
            <div className="h-[2px] w-2 rounded-full bg-snall-red" />
            <motion.div
              className="h-[2px] flex-1 bg-gradient-to-r from-snall-red to-snall-gold"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.08, ease: 'easeOut' }}
              style={{ originX: 0 }}
            />
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.9 + index * 0.08 }}
            >
              <Train className="size-4 text-snall-gold" />
            </motion.div>
            <motion.div
              className="h-[2px] flex-1 bg-gradient-to-r from-snall-gold to-snall-red"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.08, ease: 'easeOut' }}
              style={{ originX: 0 }}
            />
            <div className="h-[2px] w-2 rounded-full bg-snall-red" />
          </div>

          <div className="flex-1 text-right">
            <p className="font-serif text-xl font-semibold text-white">{route.to}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm text-gray-400">{route.duration}</span>
          <span className="flex items-center gap-1 text-sm font-medium text-snall-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Se avgångar <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function RouteMap() {
  return (
    <section className="bg-snall-dark px-4 py-24 text-white">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="font-serif text-4xl font-bold md:text-5xl">
            Vårt nätverk
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-snall-red" />
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            Från svenska fjällen till Europas storstäder. Dag- och nattåg som tar dig dit du vill.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {routes.map((route, index) => (
            <RouteCard key={route.id} route={route} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            to="/destinationer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-3 text-sm font-medium text-white transition-all hover:border-white/40 hover:bg-white/5"
          >
            Utforska alla linjer
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
