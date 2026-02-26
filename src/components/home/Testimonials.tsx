import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  route: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Emma Lindqvist',
    role: 'Frilansare, Stockholm',
    text: 'Nattåget till Berlin är magiskt. Jag somnade vid Malmö och vaknade med utsikt över tysk landsbygd. Sovkupén var skön, frukosten fantastisk. Flyger aldrig mer.',
    rating: 5,
    route: 'Stockholm → Berlin',
    avatar: 'EL',
  },
  {
    id: '2',
    name: 'Marcus Johansson',
    role: 'Familj med 2 barn',
    text: 'Barnen ÄLSKADE tågresan till Åre. De sprang mellan kupéerna, åt god mat i restaurangen och somnade lyckliga. Så mycket enklare än att flyga med skidor och barn.',
    rating: 5,
    route: 'Stockholm → Åre',
    avatar: 'MJ',
  },
  {
    id: '3',
    name: 'Sofia Andersson',
    role: 'Hållbarhetskonsult',
    text: 'Som klimatmedveten resenär är Snälltåget perfekt. Men det handlar inte bara om klimatet — resan i sig är en upplevelse. Krogen ombord överraskade verkligen.',
    rating: 5,
    route: 'Malmö → Köpenhamn',
    avatar: 'SA',
  },
  {
    id: '4',
    name: 'David Eriksson',
    role: 'Tech-entreprenör',
    text: 'Jobbar hela vägen till Köpenhamn med gratis Wi-Fi och en kopp kaffe. 5 timmar produktiv tid istället för 5 timmar förlorad tid med flyg, incheckning och väntan.',
    rating: 5,
    route: 'Stockholm → Köpenhamn',
    avatar: 'DE',
  },
  {
    id: '5',
    name: 'Ingrid Bergman',
    role: 'Pensionär, Göteborg',
    text: 'Min man och jag tog nattåget till Österrike. Vi kände oss som i en film. Restaurangvagnen, landskapet, sovkupén — allt var perfekt. Vi har redan bokat nästa resa.',
    rating: 5,
    route: 'Malmö → Salzburg',
    avatar: 'IB',
  },
  {
    id: '6',
    name: 'Alexander Ström',
    role: 'Fotograf',
    text: 'Resan ÄR destinationen. Soluppgången någonstans i Tyskland, frukost i restaurangvagnen, och sen kliva av i Hamburg. Mina bästa bilder tog jag ombord.',
    rating: 5,
    route: 'Stockholm → Hamburg',
    avatar: 'AS',
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < rating ? 'fill-snall-gold text-snall-gold' : 'text-gray-600'}`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors hover:border-white/[0.12] hover:bg-white/[0.04]"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <Stars rating={testimonial.rating} />
          <Quote className="size-5 text-white/10" />
        </div>

        <p className="mb-6 text-[15px] leading-relaxed text-gray-300">
          "{testimonial.text}"
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-snall-red/20 text-sm font-bold text-snall-red">
            {testimonial.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{testimonial.name}</p>
            <p className="text-xs text-gray-500">{testimonial.role}</p>
          </div>
        </div>
        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-gray-400">
          {testimonial.route}
        </span>
      </div>
    </motion.div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-snall-dark px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-snall-gold">
            Resenärer berättar
          </span>
          <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Älskad av tusentals resenärer
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-snall-red" />
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            Varje resa skapar nya berättelser. Här är några av dem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-6 md:flex md:flex-row md:items-center md:justify-center md:gap-12 md:px-8"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-white md:text-3xl">4.6</p>
            <Stars rating={5} />
            <p className="mt-1 text-xs text-gray-500">Snittbetyg</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white md:text-3xl">12 000+</p>
            <p className="mt-1 text-xs text-gray-500">Recensioner</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white md:text-3xl">94%</p>
            <p className="mt-1 text-xs text-gray-500">Rekommenderar</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white md:text-3xl">350 000+</p>
            <p className="mt-1 text-xs text-gray-500">Resenärer 2025</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
