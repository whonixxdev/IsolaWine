import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { User } from "lucide-react";
import TextTitle from "@/app/components/ui/title/Texttitle";
import { bodyFont } from "@/app/About/about-fonts";

const quoteFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

interface NoteItem {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  name: string;
  role: string;
  image: string | null;
  imageAlt: string;
  reverseLayout?: boolean;
}

const NOTES: NoteItem[] = [
  {
    id: "ceo-note",
    eyebrow: "A NOTE FROM OUR CEO",
    title: "Welcome",
    paragraphs: [
      "Since 2012, we have dedicated ourselves to crafting wines of international distinction in a tropical climate—uniting time-honored Italian winemaking heritage with Bali’s rich volcanic terroir and farming traditions. Every bottle is an expression of our land, patience, and craftsmanship. We invite you to experience the story behind Isola Wine.",
    ],
    name: "Agung Bagus Pratiksa Linggih",
    role: "CEO, Isola Wine",
    image: "/assets/imgs/team/AgungBagusPratiksaLinggih.jpg",
    imageAlt: "Agung Bagus Pratiksa Linggih, CEO of Isola Wine",
    reverseLayout: false,
  },
  {
    id: "giacomo-note",
    eyebrow: "A NOTE FROM OUR WINEMAKER & AGRONOMIST",
    title: "Terroir & Craft",
    paragraphs: [
      "Since the beginning, I wanted to create unique products, quality Balinese wine following the concept of Terroir. This means that the characteristic taste and flavour of the wines we produce here are uniquely Isola. Isola wines cannot be reproduced anywhere else because of our soil and climate.",
      "I believe Isola wines will be internationally recognised for their unique characteristics and humble journey in wanting to deliver only the best to our wine lovers.",
    ],
    name: "Giacomo Anselmi",
    role: "Winemaker and Agronomist, Isola Wine",
    image: null,
    imageAlt: "Giacomo Anselmi, Winemaker and Agronomist at Isola Wine",
    reverseLayout: true,
  },
];

export default function AboutWelcome() {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-6 py-24 md:space-y-32 md:py-32">
      {NOTES.map((note) => (
        <section key={note.id} className="w-full">
          <div className="grid items-center gap-12 md:grid-cols-12 md:gap-14 lg:gap-20">
            <div
              className={
                note.reverseLayout
                  ? "md:order-1 md:col-span-5"
                  : "md:order-2 md:col-span-5"
              }
            >
              <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl bg-[#1E2A21]/[0.06]">
                {note.image ? (
                  <Image
                    src={note.image}
                    alt={note.imageAlt}
                    fill
                    sizes="(min-width: 768px) 448px, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center"
                  >
                    <User
                      size={64}
                      strokeWidth={1}
                      className="text-[#1E2A21]/30"
                    />
                  </div>
                )}
              </div>
            </div>

            <div
              className={
                note.reverseLayout
                  ? "md:order-2 md:col-span-7"
                  : "md:order-1 md:col-span-7"
              }
            >
              <TextTitle
                eyebrow={note.eyebrow}
                title={note.title}
                as="h2"
                titleClassName="text-4xl sm:text-5xl md:text-[4.15rem]"
                className="[&_.shrink-0]:-mr-[0.28em] [&_.shrink-0]:text-[13px] [&_.shrink-0]:tracking-[0.28em]"
              />

              <figure className="relative mt-8">
                <span
                  aria-hidden="true"
                  className={`${quoteFont.className} pointer-events-none -mb-6 block select-none text-6xl leading-none text-[#5A1C26]/25`}
                >
                  “
                </span>

                <div className="space-y-4">
                  {note.paragraphs.map((paragraph, index) => (
                    <blockquote
                      key={index}
                      className={`${quoteFont.className} text-[clamp(1.2rem,1.8vw,1.48rem)] italic leading-[1.68] text-[#1E2A21]/95`}
                    >
                      {paragraph}
                    </blockquote>
                  ))}
                </div>

                <figcaption
                  className={`${bodyFont.className} mt-8 flex items-center justify-end gap-4 border-t border-[#1E2A21]/20 pt-6 text-right`}
                >
                  <div>
                    <span className="block text-[17px] font-semibold tracking-wide text-[#1E2A21]">
                      {note.name}
                    </span>
                    <span className="mt-1 block text-xs font-medium uppercase tracking-[0.22em] text-[#5A1C26]">
                      {note.role}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-8 w-[2px] bg-[#5A1C26]"
                  />
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}