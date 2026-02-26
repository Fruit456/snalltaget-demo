import { useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef, type RefObject } from 'react';

export function useScrollProgress(): {
  ref: RefObject<HTMLDivElement | null>;
  progress: MotionValue<number>;
  y: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return { ref, progress: scrollYProgress, y };
}
