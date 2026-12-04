"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import MagneticWrapper from "../components/animations/Magnetic/MagneticWrapper";
import WineActions from "./WineActions";
import { getWineVariants, type WineItemData } from "./Winedata";
import { labelFont, titleFont } from "./Winefonts";

const EASE = [0.22, 1, 0.36, 1] as const;
const EASE_IN = [0.64, 0, 0.78, 0] as const;
const VIEWPORT = { once: true, amount: 0.2 } as const;
const TITLE_VIEWPORT = { once: true, amount: 0.4 } as const;

const sectionLabelClass =
  "text-[11px] font-medium uppercase tracking-[0.22em] text-[#5A1C26]";

const bodyClass = "text-[14px] leading-[1.8] text-[#1E2A21]/80 sm:text-[15px]";

const titleClass = `${titleFont.className} text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.02] tracking-[0.01em] text-[#1E2A21]`;

const arrowClass =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#1E2A21]/45 bg-[#F8F6EF]/90 text-[#1E2A21] transition-colors duration-300 hover:border-[#1E2A21] hover:bg-[#1E2A21] hover:text-[#F8F6EF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A1C26] lg:h-14 lg:w-14";

const titleGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
  exit: { transition: { staggerChildren: 0.012 } },
};

const letterRise: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.5, ease: EASE } },
  exit: { y: "-110%", transition: { duration: 0.25, ease: EASE_IN } },
};

interface TitleWordsProps {
  text: string;
  animated: boolean;
}

function TitleWords({ text, animated }: TitleWordsProps) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="inline-flex whitespace-nowrap">
            {word.split("").map((char, charIndex) => (
              <span
                key={`${char}-${charIndex}`}
                className="-my-[0.1em] overflow-hidden py-[0.1em]"
              >
                {animated ? (
                  <motion.span variants={letterRise} className="inline-block">
                    {char}
                  </motion.span>
                ) : (
                  <span className="inline-block">{char}</span>
                )}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

interface AnimatedTitleProps {
  variants: WineItemData[];
  activeIndex: number;
}

function AnimatedTitle({ variants, activeIndex }: AnimatedTitleProps) {
  const sizerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [heights, setHeights] = useState<number[]>([]);
  const activeName = variants[activeIndex].name;
  const height = heights[activeIndex];

  useLayoutEffect(() => {
    const measure = () => {
      const next = sizerRefs.current.map((node) => node?.offsetHeight ?? 0);

      setHeights((previous) =>
        previous.length === next.length &&
        previous.every((value, index) => value === next[index])
          ? previous
          : next,
      );
    };

    measure();

    const observer = new ResizeObserver(measure);

    sizerRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [variants]);

  return (
    <div
      className="relative mt-4 transition-[height] duration-500 ease-out"
      style={height ? { height } : undefined}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-x-0 top-0"
      >
        {variants.map((variant, index) => (
          <div
            key={variant.id}
            ref={(node) => {
              sizerRefs.current[index] = node;
            }}
            className={titleClass}
          >
            <TitleWords text={variant.name} animated={false} />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.h2
          key={activeName}
          aria-label={activeName}
          variants={titleGroup}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={TITLE_VIEWPORT}
          className={titleClass}
        >
          <TitleWords text={activeName} animated />
        </motion.h2>
      </AnimatePresence>
    </div>
  );
}

interface WineItemProps {
  wine: WineItemData;
  index: number;
}

export default function WineItem({ wine, index }: WineItemProps) {
  const reversed = index % 2 === 1;
  const variants = getWineVariants(wine);
  const total = variants.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = variants[activeIndex];
  const previous = variants[(activeIndex - 1 + total) % total];
  const next = variants[(activeIndex + 1) % total];

  const showPrevious = () =>
    setActiveIndex((current) => (current - 1 + total) % total);
  const showNext = () => setActiveIndex((current) => (current + 1) % total);

  return (
    <article className="border-t border-[#D8D0C2] py-14 first:border-t-0 first:pt-0 lg:py-24 lg:first:pt-4">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.0, ease: EASE }}
          className={`lg:col-span-5 lg:row-start-1 ${
            reversed ? "lg:col-start-8" : "lg:col-start-1"
          }`}
        >
          <div className="group relative aspect-[4/5] w-full overflow-hidden">
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              {variants.map((variant, variantIndex) => (
                <motion.div
                  key={variant.id}
                  initial={false}
                  animate={{ opacity: variantIndex === activeIndex ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  aria-hidden={variantIndex !== activeIndex}
                  className="absolute inset-0"
                >
                  <Image
                    src={variant.image}
                    alt={variant.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-contain p-4 sm:p-6"
                  />
                </motion.div>
              ))}
            </div>

            {total > 1 ? (
              <>
                <div className="absolute left-0 top-1/2 z-10 -translate-y-1/2 sm:left-2">
                  <MagneticWrapper range={0.3}>
                    <div className="-m-4 p-4">
                      <button
                        type="button"
                        onClick={showPrevious}
                        aria-label={`Show ${previous.name}`}
                        className={arrowClass}
                      >
                        <ArrowLeft
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </MagneticWrapper>
                </div>

                <div className="absolute right-0 top-1/2 z-10 -translate-y-1/2 sm:right-2">
                  <MagneticWrapper range={0.3}>
                    <div className="-m-4 p-4">
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label={`Show ${next.name}`}
                        className={arrowClass}
                      >
                        <ArrowRight
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </MagneticWrapper>
                </div>
              </>
            ) : null}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
          className={`${labelFont.className} lg:row-start-1 lg:col-span-6 ${
            reversed ? "lg:col-start-1" : "lg:col-start-7"
          }`}
        >
          <p className="flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5A1C26]">
            <span aria-hidden="true" className="h-px w-10 bg-[#C49A3C]" />
            <span>{wine.type}</span>
          </p>

          <AnimatedTitle variants={variants} activeIndex={activeIndex} />

          <p className="sr-only" aria-live="polite">
            {active.name}
          </p>

          <div className="mt-6 max-w-[34rem] border-y border-[#D8D0C2] py-4">
            <p className={sectionLabelClass}>Grape Variety</p>
            <p className="mt-1.5 text-[15px] font-medium text-[#1E2A21]">
              {wine.grape}
            </p>
            {wine.notes ? (
              <p className="mt-1 text-[13px] italic text-[#1E2A21]/70">
                {wine.notes}
              </p>
            ) : null}
          </div>

          <dl className="mt-7 grid max-w-[34rem] grid-cols-1 gap-x-6 border-b border-[#D8D0C2] sm:grid-cols-3">
            {wine.specs.map((spec) => (
              <div
                key={spec.label}
                className="border-t border-[#D8D0C2] py-3.5 sm:border-t-0"
              >
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[#1E2A21]/60">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-[13px] font-medium text-[#1E2A21]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 grid max-w-[34rem] gap-6 sm:grid-cols-2 sm:gap-8">
            <div>
              <h3 className={sectionLabelClass}>Tasting notes</h3>
              <p className={`${bodyClass} mt-2`}>{wine.tasting}</p>
            </div>
            <div>
              <h3 className={sectionLabelClass}>Food pairing</h3>
              <p className={`${bodyClass} mt-2`}>{wine.pairing}</p>
            </div>
          </div>

          <div className="mt-9 lg:mt-10">
            <WineActions name={active.name} type={wine.type} />
          </div>
        </motion.div>
      </div>
    </article>
  );
}