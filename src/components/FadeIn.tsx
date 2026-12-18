import React, { useMemo } from 'react';
import { motion, HTMLMotionProps, useReducedMotion } from 'framer-motion';

type ElementTag = 'div' | 'section' | 'header' | 'nav' | 'article' | 'span' | 'p' | 'h1' | 'h2' | 'h3';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementTag;
  className?: string;
}

type MotionHtmlComponent = React.ComponentType<HTMLMotionProps<'div'>>;

const motionTags: Record<ElementTag, MotionHtmlComponent> = {
  div: motion.create('div') as MotionHtmlComponent,
  section: motion.create('section') as MotionHtmlComponent,
  header: motion.create('header') as MotionHtmlComponent,
  nav: motion.create('nav') as MotionHtmlComponent,
  article: motion.create('article') as MotionHtmlComponent,
  span: motion.create('span') as MotionHtmlComponent,
  p: motion.create('p') as MotionHtmlComponent,
  h1: motion.create('h1') as MotionHtmlComponent,
  h2: motion.create('h2') as MotionHtmlComponent,
  h3: motion.create('h3') as MotionHtmlComponent,
};

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const MotionComponent = useMemo(() => motionTags[as], [as]);

  return (
    <MotionComponent
      className={className}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x, y }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.15 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </MotionComponent>
  );
};
