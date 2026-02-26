import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Ticket, UtensilsCrossed, Moon, MapPin } from 'lucide-react';

interface Step {
  icon: React.ElementType;
  label: string;
  title: string;
  description: string;
  image: string;
  time: string;
}

const steps: Step[] = [
  {
    icon: Ticket,
    label: '01',
    title: 'Kliv ombord',
    description: 'Stig på vid din station. Hitta din plats, sänk axlarna och låt resan börja. Ingen säkerhetskontroll, inga köer – bara tåg.',
    image: 'https://mnd-assets.mynewsdesk.com/image/upload/w_800,c_fill,ar_4:3,q_auto/c0s1rir5win21n53ggmz88',
    time: '17:45',
  },
  {
    icon: UtensilsCrossed,
    label: '02',
    title: 'Middag i Krogen',
    description: 'Vår restaurangvagn serverar riktigt god mat på porslin och dryck i glas. Boka bord – det är populärt. Landskapet rullar förbi utanför fönstret.',
    image: 'https://mnd-assets.mynewsdesk.com/image/upload/w_800,c_fill,ar_4:3,q_auto/6fbvkf5c7tcb9429mgr1we',
    time: '19:00',
  },
  {
    icon: Moon,
    label: '03',
    title: 'Sov gott i sovkupén',
    description: 'Fräscha lakan, mjuk kudde och tågets vagga. Somna hemma och låt natten göra jobbet. Inga mellanlandningar.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Nightjet_deluxe_compartment.jpg/1280px-Nightjet_deluxe_compartment.jpg',
    time: '22:00',
  },
  {
    icon: MapPin,
    label: '04',
    title: 'Vakna framme',
    description: 'Morgonkaffe i restaurangvagnen medan Berlin, Hamburg eller Alperna glider in utanför fönstret. Du är framme.',
    image: 'https://mnd-assets.mynewsdesk.com/image/upload/w_800,c_fill,ar_4:3,q_auto/bp1ch52ze7gr671sr84vjp',
    time: '07:30',
  },
];

function StepCard({ step, index }: { step: Step; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`flex flex-col gap-8 md:flex-row md:items-center md:gap-16 ${isEven ? '' : 'md:flex-row-reverse'}`}
    >
      {/* Image */}
      <div className="relative flex-1 overflow-hidden rounded-2xl">
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.6 }}
          className="aspect-[4/3] overflow-hidden rounded-2xl"
        >
          <img
            src={step.image}
            alt={step.title}
            className="size-full object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Time badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-sm">
          <div className="size-1.5 animate-pulse rounded-full bg-snall-red" />
          <span className="font-mono text-sm font-bold text-white">{step.time}</span>
        </div>
      </div>

      {/* Text content */}
      <div className="flex flex-1 flex-col">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-snall-red/10 text-snall-red">
            <step.icon className="size-6" />
          </div>
          <span className="font-mono text-sm font-bold text-snall-red">{step.label}</span>
        </div>

        <h3 className="mb-3 font-serif text-3xl font-bold text-white md:text-4xl">
          {step.title}
        </h3>

        <p className="text-lg leading-relaxed text-gray-400">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function JourneyExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-snall-dark px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-snall-gold">
            Upplev resan
          </span>
          <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Så reser du med oss
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-snall-red" />
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            En natt på tåget. Inget krångel, bara en riktigt bra resa från start till mål.
          </p>
        </motion.div>

        {/* Timeline line — desktop only */}
        <div className="pointer-events-none absolute left-1/2 top-[280px] hidden h-[calc(100%-380px)] w-px -translate-x-1/2 bg-white/[0.06] md:block">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-snall-red to-snall-gold"
          />
        </div>

        <div className="flex flex-col gap-20 md:gap-28">
          {steps.map((step, i) => (
            <StepCard key={step.label} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
