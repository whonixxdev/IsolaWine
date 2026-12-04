export interface ImageSource {
  image: string | null;
  imageAlt: string;
}

export interface GrapeVariety extends ImageSource {
  id: string;
  name: string;
  type: string;
  description: string;
}

export interface VineyardsFeatureContent extends ImageSource {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export const VINEYARDS_HERO: ImageSource = {
  image: "/assets/imgs/Background/vineyards/BackgroundVineyards.png",
  imageAlt: "Ripe dark grapes on the vine at the Isola vineyards in Bali",
};

export const GRAPE_SECTION = {
  eyebrow: "Italian grapes in the tropics",
  title: "Grape Varieties",
  intro:
    "Our vineyards grow a small selection of grape varieties on the island of Bali, cultivated with organic methods and tended by our local team under the guidance of our Sicilian winemaker.",
};

export const GRAPE_VARIETIES: GrapeVariety[] = [
  {
    id: "malvasia-nera",
    name: "Malvasia Nera",
    type: "Red grape",
    description:
      "A dark-skinned Italian grape known for its aromatic, fruit-forward character.",
    image: "/assets/imgs/background/vineyards/Malvasianera.png",
    imageAlt: "Malvasia Nera grapes on the vine",
  },
  {
    id: "syrah",
    name: "Syrah",
    type: "Red grape",
    description:
      "A classic red grape that thrives in warm climates, giving deep colour and structure.",
    image: "/assets/imgs/background/vineyards/syrahgrapes.png",
    imageAlt: "Syrah grapes on the vine",
  },
  {
    id: "muscat-bleu",
    name: "Muscat Bleu",
    type: "Aromatic grape",
    description:
      "An aromatic grape with the distinctive perfume of the muscat family.",
    image: "/assets/imgs/background/vineyards/muscatbleugrape.png",
    imageAlt: "Muscat Bleu grapes on the vine",
  },
  {
    id: "chenin-blanc",
    name: "Chenin Blanc",
    type: "White grape",
    description:
      "A versatile white grape with bright acidity and a fresh, fruity character.",
    image: "/assets/imgs/background/vineyards/cheninblancgrape.png",
    imageAlt: "Chenin Blanc grapes on the vine",
  },
  {
    id: "muscat-vallier",
    name: "Muscat St Vallier",
    type: "White grape",
    description:
      "A white grape variety with green berries and a distinctive French varietal heritage.",
    image: "/assets/imgs/background/vineyards/muscatstvaliergrape.png",
    imageAlt: "Muscat St Vallier grapes on the vine",
  },
];

export const VINEYARDS_FEATURES: VineyardsFeatureContent[] = [
  {
    id: "italian-knowledge-balinese-tradition",
    eyebrow: "Italy meets Bali",
    title: "Italian Knowledge and Balinese Tradition",
    paragraphs: [
      "Our vineyards are tended by a local Balinese team, working alongside our Sicilian winemaker, Giacomo Anselmi, who personally trains our staff.",
      "Italian know-how guides the way we care for the vines, while the daily experience of our Balinese team shapes how that knowledge is applied to the island’s land and climate.",
      "Together they follow organic principles and the highest European standards, in the vineyard as in the winery.",
    ],
    image: "/assets/imgs/Vineyards/poto4.webp",
    imageAlt:
      "A Balinese vineyard worker and an Italian winemaker picking grapes together",
  },
  {
    id: "concept-of-terroir",
    eyebrow: "Terroir",
    title: "Concept of Terroir",
    paragraphs: [
      "Terroir is everything that shapes a vine: the soil, the climate, the landscape, and the people who tend it.",
      "At Isola Wine, our terroir is the Buleleng Coast in North Bali. Our vines grow in volcanic soil, close to the sea and next to rice fields, in a tropical setting very different from the classic wine regions of Europe. We train them high, in a tent-like shape, to keep the grapes in the shade and let the air move through, and we use no synthetic substances on the plants.",
      "Italian viticulture meets Balinese tradition here, and every bottle of Isola is grown, made, and bottled 100% in Bali. That is what gives our wines a sense of place that is truly their own.",
    ],
    image: "/assets/imgs/Vineyards/poto2.webp",
    imageAlt: "A vineyard worker holding a bunch of freshly picked grapes",
  },
];

export const VINEYARDS_CLOSING = {
  eyebrow: "From the vine",
  title: "Discover our wines",
  text: "Every bottle of Isola begins in these vineyards.",
  href: "/Gallery/wine",
};
