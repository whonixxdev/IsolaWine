export interface StatItem {
  value: string;
  label: string;
}

export interface ExperienceItem {
  number: string;
  title: string;
  text: string;
}

export interface WineShowcaseItem {
  id: string;
  title: string;
  note: string;
  price?: string;
  image: string;
  alt: string;
  href: string;
}

export const SERIF_FONT = { fontFamily: '"Cormorant Garamond", Georgia, serif' };

export const GATE_WINDOW = "M586 300L676 210H836L926 300V982H586Z";

export const BOTTLE_VISIBLE_RATIO = 0.8;

export const STATS: StatItem[] = [
  { value: "2012", label: "Founded" },
  { value: "Bali", label: "Produced in" },
  { value: "Italian", label: "Winemaking" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: "01",
    title: "Vineyard Walk",
    text: "Walk among the vines and take in the natural beauty of Bali.",
  },
  {
    number: "02",
    title: "Winery Visit",
    text: "Discover the place where Isola Wine is made.",
  },
  {
    number: "03",
    title: "Wine Tasting",
    text: "Take your time and enjoy the experience in good company.",
  },
];

export const WINE_SHOWCASE: WineShowcaseItem[] = [
  {
    id: "standar-rosso-reg",
    title: "Rosso",
    note: "Red wine",
    image: "/assets/imgs/botol/standar/StandarRossoreg.png",
    alt: "Isola Rosso bottle",
    href: "/Shop",
  },
  {
    id: "standar-bianco",
    title: "Bianco",
    note: "White wine",
    image: "/assets/imgs/botol/standar/StandarBianco.png",
    alt: "Isola Bianco bottle",
    href: "/Shop",
  },
  // {
  //   id: "limited-riserva",
  //   title: "Riserva Syrah",
  //   note: "Limited edition",
  //   image: "/assets/imgs/botol/standar/StandarSyrahRiserve.PNG",
  //   alt: "Isola Riserva limited edition bottle",
  //   href: "/Shop",
  // },
  {
    id: "standar-moscato-dolce-reg",
    title: "Moscato Dolce",
    note: "Sweet white",
    image: "/assets/imgs/botol/standar/StandarMoscatoDolcereg.png",
    alt: "Isola Moscato Dolce bottle",
    href: "/Shop",
  },
  {
    id: "standar-rubino-dolce",
    title: "Rubino Dolce",
    note: "Sweet red",
    image: "/assets/imgs/botol/standar/StandarRubinoDolce.png",
    alt: "Isola Rubino Dolce bottle",
    href: "/Shop",
  },
  {
    id: "standar-bianco-raw",
    title: "Bianco Raw",
    note: "Raw white",
    image: "/assets/imgs/botol/standar/StandarBiancoRaw.png",
    alt: "Isola Bianco Raw bottle",
    href: "/Shop",
  },
  {
    id: "standar-rosso-raw",
    title: "Rosso Raw",
    note: "Raw red",
    image: "/assets/imgs/botol/standar/StandarRossoRaw.png",
    alt: "Isola Rosso Raw bottle",
    href: "/Shop",
  },
  // {
  //   id: "limited-bianco",
  //   title: "Bianco Limited",
  //   note: "Limited · White",
  //   image: "/assets/imgs/botol/limited/LimitedBianco.png",
  //   alt: "Isola Bianco Limited bottle",
  //   href: "/Shop",
  // },
  // {
  //   id: "limited-moscato-dolce",
  //   title: "Moscato Dolce Limited",
  //   note: "Limited · Sweet",
  //   image: "/assets/imgs/botol/limited/LimitedMoscatoDolce.png",
  //   alt: "Isola Moscato Dolce Limited bottle",
  //   href: "/Shop",
  // },
  // {
  //   id: "limited-rosato",
  //   title: "Rosato Limited",
  //   note: "Limited · Rosé",
  //   image: "/assets/imgs/botol/limited/LimitedRosato.png",
  //   alt: "Isola Rosato Limited bottle",
  //   href: "/Shop",
  // },
  // {
  //   id: "limited-rosso",
  //   title: "Rosso Limited",
  //   note: "Limited · Red",
  //   image: "/assets/imgs/botol/limited/LimitedRosso.png",
  //   alt: "Isola Rosso Limited bottle",
  //   href: "/Shop",
  // },
];