import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { destinations } from '../../data/destinations';

const featuredDestinations = destinations.filter((d) => d.featured);

export function DestinationGrid() {
  return (
    <section className="bg-snall-cream px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-serif text-4xl font-bold text-snall-dark md:text-5xl">
            Upptäck dina destinationer
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 bg-snall-red" />
          <p className="mt-3 text-gray-500">
            Från skandinaviska fjällen till Europas metropoler
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-[400px] cursor-pointer overflow-hidden rounded-2xl"
            >
              <Link to={`/destinationer/${destination.id}`} className="block h-full">
                {/* Image layer with scale on hover */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${destination.image})` }}
                  />
                </div>
                {/* Dark gradient overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                  aria-hidden
                />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-snall-gold">
                    {destination.country}
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {destination.name}
                  </h3>
                  <p className="text-sm text-white/70">{destination.tagline}</p>
                  {/* Hover reveal */}
                  <div className="mt-4 flex flex-wrap items-center gap-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="flex items-center gap-1.5 text-sm text-white/90">
                      <Clock className="size-4" />
                      {destination.travelTime}
                    </span>
                    <span className="font-bold text-white">
                      Från {destination.priceFrom} kr
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-snall-gold">
                      Utforska
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            to="/destinationer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-snall-red px-8 py-3 font-semibold text-snall-red transition-colors hover:bg-snall-red hover:text-white"
          >
            Se alla destinationer
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
