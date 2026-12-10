"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { AnimatePresence, motion, type Variants } from "motion/react";
import ImageSlot from "./ImageSlot";
import SectionHeading from "./SectionHeading";
import {
  GRAPE_SECTION,
  GRAPE_VARIETIES,
  type GrapeVariety,
} from "./Vineyards.data";

const nameFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const bodyFont = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const EASE = [0.22, 1, 0.36, 1] as const;

const gridGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardRise: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const introRise: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/**
 * Desktop (lg): grid 6 kolom, tiap card span 2 kolom.
 * Baris 1 → card 1, 2, 3 (penuh).
 * Baris 2 → card 4 mulai di kolom 2, card 5 ikut di kolom 4–5,
 * sehingga 2 card bawah berada di tengah.
 */
const desktopPlacement = (index: number) =>
  index === 3 ? "lg:col-span-2 lg:col-start-2" : "lg:col-span-2";

export default function GrapeVarieties() {
  const [selected, setSelected] = useState<GrapeVariety | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openDetail = (
    variety: GrapeVariety,
    trigger: HTMLButtonElement,
  ) => {
    triggerRef.current = trigger;
    setSelected(variety);
  };

  const closeDetail = useCallback(() => {
    setSelected(null);
    // kembalikan fokus ke card yang diklik (aksesibilitas keyboard)
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section className="relative w-full px-[6vw] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1280px]">
        <SectionHeading
          eyebrow={GRAPE_SECTION.eyebrow}
          title={GRAPE_SECTION.title}
        />

        <motion.p
          variants={introRise}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className={`${bodyFont.className} mx-auto mt-7 max-w-[46rem] text-center text-[14px] font-light leading-[1.8] text-[#1E2A21]/75 sm:text-[15px] lg:mt-9 lg:text-[16px]`}
        >
          {GRAPE_SECTION.intro}
        </motion.p>

        <motion.div
          variants={gridGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-6 lg:gap-6"
        >
          {GRAPE_VARIETIES.map((variety, index) => (
            <motion.article
              key={variety.id}
              variants={cardRise}
              className={`group relative flex flex-row overflow-hidden rounded-[1.125rem] border border-[#1E2A21]/15 transition-colors duration-500 hover:border-[#1E2A21]/40 has-[button:focus-visible]:border-[#5A1C26] sm:flex-col ${desktopPlacement(index)}`}
            >
              <ImageSlot
                src={variety.image}
                alt={variety.imageAlt}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 38vw"
                className="aspect-square w-[38%] shrink-0 sm:aspect-[4/3] sm:w-full"
                imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div className="flex flex-1 flex-col justify-center p-4 sm:justify-start sm:p-6">
                <h3
                  className={`${nameFont.className} text-[1.5rem] font-normal leading-tight text-[#1E2A21] sm:text-[1.625rem]`}
                >
                  {variety.name}
                </h3>
                <p
                  className={`${bodyFont.className} mt-3 text-[13px] font-light leading-[1.7] text-[#1E2A21]/75 sm:text-[14px]`}
                >
                  {variety.description}
                </p>
              </div>

              {/* Tombol transparan menutupi seluruh card → seluruh card bisa diklik */}
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`View details about ${variety.name}`}
                onClick={(e) => openDetail(variety, e.currentTarget)}
                className="absolute inset-0 z-10 cursor-pointer rounded-[1.125rem] focus:outline-none"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>

      <GrapeDetailModal variety={selected} onClose={closeDetail} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Popup detail: gambar di kiri, penjelasan di kanan (desktop/tablet)  */
/* ------------------------------------------------------------------ */

function GrapeDetailModal({
  variety,
  onClose,
}: {
  variety: GrapeVariety | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Esc untuk menutup + kunci scroll halaman saat popup terbuka
  useEffect(() => {
    if (!variety) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [variety, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {variety && (
        <motion.div
          key="grape-modal"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close details"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[#1E2A21]/60 backdrop-blur-[3px]"
          />

          {/* Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`grape-title-${variety.id}`}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative grid max-h-[90vh] w-full max-w-[1040px] grid-cols-1 overflow-y-auto rounded-[1.25rem] bg-[#F7F6F2] shadow-[0_30px_80px_-20px_rgba(30,42,33,0.45)] md:grid-cols-[1fr_1.05fr] md:overflow-hidden"
          >
            {/* Kiri: gambar */}
            <ImageSlot
              src={variety.image}
              alt={variety.imageAlt}
              sizes="(min-width: 768px) 520px, 100vw"
              className="aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[34rem]"
            />

            {/* Kanan: penjelasan */}
            <div className="flex flex-col p-6 sm:p-8 md:max-h-[90vh] md:overflow-y-auto lg:p-12">
              <p
                className={`${bodyFont.className} text-[13px] font-normal text-[#5A1C26]`}
              >
                {variety.type}
              </p>
              <h3
                id={`grape-title-${variety.id}`}
                className={`${nameFont.className} mt-1 text-[2.25rem] font-normal leading-[1.05] text-[#1E2A21] lg:text-[2.75rem]`}
              >
                {variety.name}
              </h3>

              <div
                className={`${bodyFont.className} mt-5 space-y-4 text-[14px] font-light leading-[1.8] text-[#1E2A21]/80 lg:text-[15px]`}
              >
                {variety.details.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              <dl
                className={`${bodyFont.className} mt-7 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#1E2A21]/15 pt-6 text-[14px] sm:grid-cols-2`}
              >
                <div>
                  <dt className="font-normal text-[#1E2A21]/55">Origin</dt>
                  <dd className="mt-1 font-light text-[#1E2A21]">
                    {variety.details.origin}
                  </dd>
                </div>
                <div>
                  <dt className="font-normal text-[#1E2A21]/55">Character</dt>
                  <dd className="mt-1 font-light text-[#1E2A21]">
                    {variety.details.character}
                  </dd>
                </div>
              </dl>

              <div className={`${bodyFont.className} mt-6`}>
                <p className="text-[14px] font-normal text-[#1E2A21]/55">
                  Aromas & flavours
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {variety.details.aromas.map((aroma) => (
                    <li
                      key={aroma}
                      className="rounded-full border border-[#5A1C26]/25 px-3.5 py-1.5 text-[13px] font-light text-[#5A1C26]"
                    >
                      {aroma}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tombol tutup */}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F2]/90 text-[#1E2A21] shadow-sm transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1C26] sm:right-4 sm:top-4"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}