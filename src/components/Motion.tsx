import { animate, motion, useInView, useMotionValue } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

const blurEase = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

export function Reveal({ children, className = '', delay = 0, direction = 'up' }: RevealProps) {
  const offset = direction === 'up' ? { x: 0, y: 28 } : direction === 'left' ? { x: -28, y: 0 } : { x: 28, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: blurEase }}
    >
      {children}
    </motion.div>
  );
}

export function BlurReveal({ children, className = '', delay = 0, direction }: { children: ReactNode; className?: string; delay?: number; direction?: 'up' | 'left' | 'right' }) {
  const offset = direction === 'left' ? { x: -28, y: 0 } : direction === 'right' ? { x: 28, y: 0 } : { x: 0, y: 30 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: blurEase }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 20, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
      transition={{ duration: 0.7, ease: blurEase }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px 100px 0px', amount: 0.01 });
  const motionValue = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState('0');
  const match = useMemo(() => value.match(/^([^0-9]*)([0-9]+)(.*)$/), [value]);
  const prefix = match?.[1] ?? '';
  const target = Number(match?.[2] ?? 0);
  const suffix = match?.[3] ?? '';

  useEffect(() => {
    if (!match) return;

    const start = () => {
      const controls = animate(motionValue, target, {
        duration: 1.6,
        ease: 'easeOut',
        onUpdate: (latest) => setDisplayValue(`${prefix}${Math.round(latest)}${suffix}`),
      });
      return () => controls.stop();
    };

    if (inView) {
      return start();
    }

    const fallback = window.setTimeout(() => {
      setDisplayValue(`${prefix}${target}${suffix}`);
    }, 1000);

    return () => window.clearTimeout(fallback);
  }, [inView, match, motionValue, prefix, suffix, target]);

  return <span ref={ref}>{match ? displayValue : value}</span>;
}
