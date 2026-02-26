import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { timelineEvents } from '../data/timeline';
import type { TimelineEvent } from '../data/timeline';

const stats = [
  { value: '19', label: 'År på spåren' },
  { value: '5', label: 'Länder' },
  { value: '~170', label: 'Mil längsta linje' },
  { value: '6', label: 'Linjer' },
];

function TimelineCard({
  event,
  isLeft,
}: {
  event: TimelineEvent;
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full"
    >
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-lg md:p-6">
        <p
          className={`font-serif text-3xl font-bold ${
            event.highlight ? 'text-snall-red' : 'text-gray-400'
          }`}
        >
          {event.year}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-snall-dark">
          {event.title}
        </h3>
        <p className="mt-2 text-gray-600">{event.description}</p>
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <main>
      {/* Hero */}
      <section className="flex min-h-[40vh] items-center justify-center bg-snall-dark py-20 md:min-h-[50vh]">
        <div className="text-center px-4">
          <h1 className="font-serif text-3xl font-bold text-white md:text-5xl">
            Det lilla tågbolaget med stora drömmar
          </h1>
          <p className="mt-4 text-gray-400">
            Sedan 2007 har vi utmanat och förnyat tågresor i Sverige och Europa
          </p>
        </div>
      </section>

      {/* Intro text */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-lg leading-relaxed text-gray-700">
          Snälltåget är det lilla tågbolaget som tar dig mellan Köpenhamn, Malmö
          och Stockholm året runt. Med nattåg reser du från Sverige till Åre,
          Berlin, Hamburg, Dresden och de österrikiska Alperna. All vår trafik
          körs enbart på intäkter från biljetterna vi säljer – vi kör när
          efterfrågan finns.
        </p>
      </section>

      {/* Timeline */}
      <section className="bg-snall-cream py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-serif text-4xl font-bold text-snall-dark"
        >
          Vår resa
        </motion.h2>
        <div className="relative mx-auto max-w-4xl px-4 pt-12">
          {/* Center line — desktop centered, mobile left-aligned */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-snall-red md:left-1/2 md:-translate-x-1/2" />
          {/* Events */}
          <div className="space-y-10 md:space-y-16">
            {timelineEvents.map((event, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={`${event.year}-${event.title}`}
                  className="relative flex flex-col md:flex-row md:items-center"
                >
                  {/* Dot on timeline — mobile left, desktop center */}
                  <div className="absolute left-[26px] top-6 size-3 rounded-full bg-snall-red md:left-1/2 md:top-1/2 md:size-4 md:-translate-x-1/2 md:-translate-y-1/2" />
                  {/* Mobile: always right of line */}
                  <div className="pl-14 md:hidden">
                    <TimelineCard event={event} index={index} isLeft={false} />
                  </div>
                  {/* Desktop: alternating */}
                  <div className="hidden md:flex md:w-full md:flex-row">
                    {isLeft ? (
                      <>
                        <div className="flex w-1/2 justify-end pr-12">
                          <TimelineCard event={event} index={index} isLeft={true} />
                        </div>
                        <div className="w-1/2" />
                      </>
                    ) : (
                      <>
                        <div className="w-1/2" />
                        <div className="flex w-1/2 justify-start pl-12">
                          <TimelineCard event={event} index={index} isLeft={false} />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-snall-dark py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 px-4 md:flex md:flex-wrap md:justify-center md:gap-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-white"
            >
              <span className="font-serif text-4xl font-bold text-gradient md:text-5xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm uppercase tracking-wider text-gray-400">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
