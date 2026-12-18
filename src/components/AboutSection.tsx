import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const ABOUT_TEXT =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

const CORNER_OBJECTS = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: '3D moon sculpture',
    positionClass: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',
    sizeClass: 'w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D geometric object',
    positionClass: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    sizeClass: 'w-[100px] sm:w-[140px] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: '3D modular block sculpture',
    positionClass: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',
    sizeClass: 'w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D abstract composition',
    positionClass: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    sizeClass: 'w-[130px] sm:w-[170px] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20"
      style={{ overflowX: 'clip' }}
    >
      {/* Four decorative 3D corner objects */}
      {CORNER_OBJECTS.map((item) => (
        <div
          key={item.alt}
          className={`absolute pointer-events-none select-none z-0 ${item.positionClass} ${item.sizeClass}`}
        >
          <FadeIn delay={item.delay} x={item.x} y={0} duration={0.9}>
            <SafeImage
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-auto object-contain block"
              fallbackClassName="aspect-square rounded-2xl opacity-30"
            />
          </FadeIn>
        </div>
      ))}

      {/* Centered content stack */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};
