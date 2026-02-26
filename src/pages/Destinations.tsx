import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { destinations, categoryLabels } from '../data/destinations';
import type { Destination } from '../data/destinations';

type Filter = 'alla' | 'dagtag' | 'nattag' | 'internationellt';

const filters: { key: Filter; label: string }[] = [
  { key: 'alla', label: 'Alla' },
  { key: 'dagtag', label: 'Dagtåg' },
  { key: 'nattag', label: 'Nattåg' },
  { key: 'internationellt', label: 'Internationellt' },
];

export function Destinations() {
  const [activeFilter, setActiveFilter] = useState<Filter>('alla');

  const filteredDestinations = destinations.filter(
    (d) => activeFilter === 'alla' || d.category === activeFilter
  );

  return (
    <main>
      {/* Hero */}
      <section className="flex h-[50vh] items-center justify-center bg-snall-dark">
        <div className="text-center">
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">
            Alla destinationer
          </h1>
          <p className="mt-2 text-gray-400">Välj din nästa upplevelse</p>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-20 z-30 border-b border-gray-200 bg-snall-cream py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-4">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-colors ${
                activeFilter === f.key
                  ? 'bg-snall-red text-white'
                  : 'border border-gray-300 bg-white text-snall-dark hover:border-snall-red hover:text-snall-red'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}

function DestinationCard({
  destination,
  index,
}: {
  destination: Destination;
  index: number;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative h-[450px] cursor-pointer overflow-hidden rounded-2xl"
    >
      <Link to={`/destinationer/${destination.id}`} className="block h-full">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${destination.image})` }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        aria-hidden
      />
      {/* Category badge */}
      <div className="absolute right-4 top-4">
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-snall-dark">
          {categoryLabels[destination.category]}
        </span>
      </div>
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-snall-gold">
          {destination.country}
        </p>
        <h3 className="font-serif text-2xl font-bold text-white">
          {destination.name}
        </h3>
        <p className="text-sm text-white/80">{destination.tagline}</p>
        <p className="mt-3 font-bold text-white">
          Från {destination.priceFrom} kr
        </p>
      </div>
      </Link>
    </motion.div>
  );
}
