import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Sofa, Bed, Moon, ArrowRight, ArrowLeft } from 'lucide-react';

const fromOptions = ['Stockholm', 'Malmö', 'Göteborg'];
const toOptions = ['Köpenhamn', 'Berlin', 'Åre', 'Oslo', 'Hamburg', 'Österrike'];

const comfortOptions = [
  {
    id: 'sittvagn',
    title: 'Sittvagn',
    description: 'Bekväma säten för dagresor',
    price: 199,
    icon: Sofa,
  },
  {
    id: 'liggvagn',
    title: 'Liggvagn',
    description: 'Ligga ner under natten',
    price: 399,
    icon: Bed,
  },
  {
    id: 'sovkupe',
    title: 'Sovkupé',
    description: 'Privat kupé med sängar',
    price: 599,
    icon: Moon,
  },
];

export function Booking() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [from, setFrom] = useState('Stockholm');
  const [to, setTo] = useState('Köpenhamn');
  const [outwardDate, setOutwardDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [comfort, setComfort] = useState<string | null>(null);

  const canProceed = () => {
    if (step === 0) return true;
    if (step === 1) return !!outwardDate;
    if (step === 2) return !!comfort;
    return true;
  };

  const handleNext = () => {
    if (step < 3 && canProceed()) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  };

  const selectedComfort = comfortOptions.find((c) => c.id === comfort);

  return (
    <main>
      {/* Hero */}
      <section className="flex h-[30vh] flex-col items-center justify-center bg-gradient-to-b from-snall-dark to-snall-dark-light">
        <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
          Boka din resa
        </h1>
        {/* Step indicator */}
        <div className="mt-8 flex items-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div
                className={`flex size-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors ${
                  step === i
                    ? 'border-snall-red bg-snall-red text-white'
                    : 'border-white/40 text-white/60'
                }`}
              >
                {i + 1}
              </div>
              {i < 3 && (
                <div
                  className={`mx-1 h-0.5 w-8 md:w-12 ${
                    step > i ? 'bg-snall-red' : 'bg-white/30'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Step content */}
      <div className="mx-auto max-w-2xl px-4 py-12">
        <AnimatePresence mode="wait" custom={direction}>
          {step === 0 && (
            <motion.div
              key="step0"
              custom={direction}
              initial={{ opacity: 0, x: -30 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 * direction }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-snall-dark">
                Välj rutt
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Varifrån
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <select
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white p-4 pl-12 text-snall-dark focus:border-snall-red focus:outline-none focus:ring-2 focus:ring-snall-red/20"
                    >
                      {fromOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Vart
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <select
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white p-4 pl-12 text-snall-dark focus:border-snall-red focus:outline-none focus:ring-2 focus:ring-snall-red/20"
                    >
                      {toOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              initial={{ opacity: 0, x: -30 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 * direction }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-snall-dark">
                Välj datum
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Utresedatum
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      value={outwardDate}
                      onChange={(e) => setOutwardDate(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white p-4 pl-12 text-snall-dark focus:border-snall-red focus:outline-none focus:ring-2 focus:ring-snall-red/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Återresedatum (valfritt)
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white p-4 pl-12 text-snall-dark focus:border-snall-red focus:outline-none focus:ring-2 focus:ring-snall-red/20"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              initial={{ opacity: 0, x: -30 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 * direction }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-snall-dark">
                Välj komfort
              </h2>
              <div className="grid gap-4 sm:grid-cols-1">
                {comfortOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = comfort === opt.id;
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      onClick={() => setComfort(opt.id)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`flex items-center gap-4 rounded-xl border-2 bg-white p-6 text-left shadow-sm transition-colors ${
                        isSelected
                          ? 'border-snall-red ring-2 ring-snall-red/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div
                        className={`flex size-14 items-center justify-center rounded-xl ${
                          isSelected ? 'bg-snall-red/10' : 'bg-snall-cream'
                        }`}
                      >
                        <Icon
                          className={`size-7 ${
                            isSelected ? 'text-snall-red' : 'text-gray-600'
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-snall-dark">
                          {opt.title}
                        </h3>
                        <p className="text-sm text-gray-600">{opt.description}</p>
                      </div>
                      <span className="font-bold text-snall-red">
                        Från {opt.price} kr
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              initial={{ opacity: 0, x: -30 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 * direction }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-snall-dark">
                Sammanfattning
              </h2>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-gray-600">Rutt</span>
                    <span className="font-medium text-snall-dark">
                      {from} → {to}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-gray-600">Utresedatum</span>
                    <span className="font-medium text-snall-dark">
                      {outwardDate || '—'}
                    </span>
                  </div>
                  {returnDate && (
                    <div className="flex justify-between border-b border-gray-100 pb-3">
                      <span className="text-gray-600">Återresedatum</span>
                      <span className="font-medium text-snall-dark">
                        {returnDate}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-3">
                    <span className="text-gray-600">Komfort</span>
                    <span className="font-medium text-snall-dark">
                      {selectedComfort
                        ? `${selectedComfort.title} (från ${selectedComfort.price} kr)`
                        : '—'}
                    </span>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-snall-red py-4 font-semibold text-white hover:bg-snall-red-dark"
                >
                  Gå till betalning
                  <ArrowRight className="size-5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <motion.button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            whileHover={{ scale: step > 0 ? 1.02 : 1 }}
            whileTap={{ scale: step > 0 ? 0.98 : 1 }}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 font-medium transition-colors ${
              step === 0
                ? 'cursor-not-allowed text-gray-400'
                : 'text-snall-dark hover:bg-gray-100'
            }`}
          >
            <ArrowLeft className="size-5" />
            Tillbaka
          </motion.button>
          {step < 3 && (
            <motion.button
              type="button"
              onClick={handleNext}
              disabled={!canProceed()}
              whileHover={{ scale: canProceed() ? 1.02 : 1 }}
              whileTap={{ scale: canProceed() ? 0.98 : 1 }}
              className={`flex items-center gap-2 rounded-xl px-6 py-3 font-medium transition-colors ${
                canProceed()
                  ? 'bg-snall-red text-white hover:bg-snall-red-dark'
                  : 'cursor-not-allowed bg-gray-300 text-gray-500'
              }`}
            >
              Nästa
              <ArrowRight className="size-5" />
            </motion.button>
          )}
        </div>
      </div>
    </main>
  );
}
