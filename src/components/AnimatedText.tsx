import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<CharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  if (prefersReducedMotion) {
    return (
      <p ref={containerRef} className={className} style={style}>
        {text}
      </p>
    );
  }

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wIdx) => {
        const wordChars = word.split('');
        const wordElement = (
          <span key={`word-${wIdx}`} className="inline-block whitespace-nowrap">
            {wordChars.map((char, cIdx) => {
              const start = charIndex / totalChars;
              const end = (charIndex + 1) / totalChars;
              charIndex += 1;
              return (
                <AnimatedChar
                  key={`char-${wIdx}-${cIdx}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </span>
        );

        const hasSpaceAfter = wIdx < words.length - 1;
        if (hasSpaceAfter) {
          charIndex += 1;
        }

        return (
          <React.Fragment key={`frag-${wIdx}`}>
            {wordElement}
            {hasSpaceAfter && ' '}
          </React.Fragment>
        );
      })}
    </p>
  );
};
