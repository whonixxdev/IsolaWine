export interface WineShopItem {
  id: string;
  number: string;
  name: string;
  varietal: string;
  image: string;
  imageAlt: string;
}

export const WINE_SHOP_ITEMS: WineShopItem[] = [
  {
    id: "standar-bianco",
    number: "01",
    name: "ISOLA BIANCO",
    varietal: "Muscat St. Vallier and Chenin Blanc",
    image: "/assets/imgs/botol/standar/StandarBianco.png",
    imageAlt: "Isola Bianco standard bottle",
  },
  {
    id: "standar-bianco-raw",
    number: "02",
    name: "ISOLA BIANCO RAW",
    varietal: "100% Muscat St Vallier",
    image: "/assets/imgs/botol/standar/StandarBiancoRaw.png",
    imageAlt: "Isola Bianco Raw bottle",
  },
  {
    id: "standar-moscato-dolce-reg",
    number: "03",
    name: "ISOLA MOSCATO DOLCE",
    varietal: "100% Muscat St. Vallier",
    image: "/assets/imgs/botol/standar/StandarMoscatoDolcereg.png",
    imageAlt: "Isola Moscato Dolce regular bottle",
  },
  {
    id: "standar-rosato-reg",
    number: "04",
    name: "ISOLA ROSATO",
    varietal: "Malvasia Nera and Muscat Bleu",
    image: "/assets/imgs/botol/standar/StandarRosatoreg.png",
    imageAlt: "Isola Rosato regular bottle",
  },
  {
    id: "standar-rosso-raw",
    number: "05",
    name: "ISOLA ROSSO RAW",
    varietal: "Malvasia Nera and Syrah",
    image: "/assets/imgs/botol/standar/StandarRossoRaw.png",
    imageAlt: "Isola Rosso Raw bottle",
  },
  {
    id: "standar-rosso-reg",
    number: "06",
    name: "ISOLA ROSSO",
    varietal: "Malvasia Nera and Syrah",
    image: "/assets/imgs/botol/standar/StandarRossoreg.png",
    imageAlt: "Isola Rosso standard bottle",
  },
  {
    id: "standar-rubino-dolce",
    number: "07",
    name: "ISOLA RUBINO DOLCE",
    varietal: "100% Malvasia Nera",
    image: "/assets/imgs/botol/standar/StandarRubinoDolce.png",
    imageAlt: "Isola Rubino Dolce bottle",
  },
  {
    id: "standar-syrah-riserve",
    number: "08",
    name: "ISOLA RISERVA SYRAH",
    varietal: "100% Syrah",
    image: "/assets/imgs/botol/standar/StandarSyrahRiserve.PNG",
    imageAlt: "Isola Riserva Syrah bottle",
  },
];