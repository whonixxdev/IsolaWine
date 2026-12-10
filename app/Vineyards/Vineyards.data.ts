export interface ImageSource {
  image: string | null;
  imageAlt: string;
}

export interface GrapeDetails {
  origin: string;
  character: string;
  aromas: string[];
  story: string[];
}

export interface GrapeVariety extends ImageSource {
  id: string;
  name: string;
  type: string;
  description: string;
  details: GrapeDetails;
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
    image: "/assets/imgs/Background/vineyards/Malvasianera.png",
    imageAlt: "Malvasia Nera grapes on the vine",
    details: {
      origin: "Southern Italy (Puglia)",
      character: "Medium body, soft tannins, gently perfumed",
      aromas: ["Black cherry", "Plum", "Violet", "Sweet spice"],
      story: [
        "Malvasia Nera is a dark-skinned member of the large Malvasia family, traditionally grown in the south of Italy, where it is often blended with other local red grapes to add perfume and roundness.",
        "Its wines are fruit-forward and fragrant, with ripe dark berries and a floral lift that make them approachable when young.",
      ],
    },
  },
  {
    id: "syrah",
    name: "Syrah",
    type: "Red grape",
    description:
      "A classic red grape that thrives in warm climates, giving deep colour and structure.",
    image: "/assets/imgs/Background/vineyards/syrahgrapes.png",
    imageAlt: "Syrah grapes on the vine",
    details: {
      origin: "Rhône Valley, France",
      character: "Full body, firm tannins, deep colour",
      aromas: ["Blackberry", "Black pepper", "Dark plum", "Smoky notes"],
      story: [
        "Syrah is one of the world’s great red grapes, first made famous in the northern Rhône Valley and now planted in warm regions all over the world.",
        "It loves sunshine and heat, which ripen its small, thick-skinned berries into wines with intense colour, structure and a signature peppery spice.",
      ],
    },
  },
  {
    id: "muscat-bleu",
    name: "Muscat Bleu",
    type: "Aromatic grape",
    description:
      "An aromatic grape with the distinctive perfume of the muscat family.",
    image: "/assets/imgs/Background/vineyards/muscatbleugrape.png",
    imageAlt: "Muscat Bleu grapes on the vine",
    details: {
      origin: "Hybrid variety bred in Switzerland",
      character: "Light to medium body, intensely aromatic",
      aromas: ["Grape blossom", "Red berries", "Rose petal", "Muscat spice"],
      story: [
        "Muscat Bleu is a blue-black hybrid grape that carries the unmistakable floral perfume of the muscat family.",
        "Its natural resistance to disease makes it well suited to humid growing conditions, and its fragrant berries give wines that are expressive, fruity and easy to enjoy.",
      ],
    },
  },
  {
    id: "chenin-blanc",
    name: "Chenin Blanc",
    type: "White grape",
    description:
      "A versatile white grape with bright acidity and a fresh, fruity character.",
    image: "/assets/imgs/Background/vineyards/cheninblancgrape.png",
    imageAlt: "Chenin Blanc grapes on the vine",
    details: {
      origin: "Loire Valley, France",
      character: "Bright acidity, fresh and versatile",
      aromas: ["Green apple", "Pear", "Quince", "Honey"],
      story: [
        "Chenin Blanc comes from the Loire Valley in France and is one of the most versatile white grapes, used for dry, off-dry, sweet and sparkling wines.",
        "Its naturally high acidity keeps the wines fresh and lively, even when the grapes ripen under a warm sun.",
      ],
    },
  },
  {
    id: "muscat-vallier",
    name: "Muscat St Vallier",
    type: "White grape",
    description:
      "A white grape variety with green berries and a distinctive French varietal heritage.",
    image: "/assets/imgs/Background/vineyards/muscatstvaliergrape.png",
    imageAlt: "Muscat St Vallier grapes on the vine",
    details: {
      origin: "French hybrid variety",
      character: "Light body, aromatic and refreshing",
      aromas: ["Citrus", "White flowers", "Green grape", "Tropical fruit"],
      story: [
        "Muscat St Vallier is a French hybrid white grape with green-golden berries and a gentle muscat perfume.",
        "Hardy and productive, it adapts well to warm climates and gives light, fragrant white wines with a clean, refreshing finish.",
      ],
    },
  },
];

export const VINEYARDS_FEATURES: VineyardsFeatureContent[] = [
  {
    id: "italian-knowledge-balinese-tradition",
    eyebrow: "Italy meets Bali",
    title: "Italian Knowledge and Balinese Tradition",
    paragraphs: [
      "Our vineyards are tended by a local Balinese team, working alongside our Sicilian viticulturist, Giacomo Anselmi, who personally trains our staff.",
      "Italian know-how guides the way we care for the vines, while the daily experience of our Balinese team shapes how that knowledge is applied to the island’s land and climate.",
    ],
    image: "/assets/imgs/Vineyards/poto4.webp",
    imageAlt:
      "A Balinese vineyard worker and a Sicilian viticulturist picking grapes together",
  },
  {
    id: "concept-of-terroir",
    eyebrow: "Terroir is in Buleleng Coast in the North of Bali",
    title: "Concept of Terroir",
    paragraphs: [
      "Terroir is everything that shapes a vine: the soil, the climate, the landscape, and the people who tend it.",
      "We craft unique Balinese wines driven by the concept of terroir; our volcanic soil, sun exposure, wind, climate, and topography create an intense and unique character in the grapes grown and wine produced. Our goal is to perfect this process, delivering the best to wine lovers worldwide.",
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