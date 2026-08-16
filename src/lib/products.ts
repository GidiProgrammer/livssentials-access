import ileShirtBrown from "@/assets/ile-shirt-brown.json";
import ileTopBlack from "@/assets/ile-top-black.json";
import ileTopCream from "@/assets/ile-top-cream.json";
import ileTopOrange from "@/assets/ile-top-orange.json";
import ileTrousersBlack from "@/assets/ile-trousers-black.json";
import ileTrousersCream from "@/assets/ile-trousers-cream.json";
import hoodieTan from "@/assets/hoodie-tan.json";
import hoodieSage from "@/assets/hoodie-sage.json";
import hoodieGrey from "@/assets/hoodie-grey.json";
import hoodieBlue from "@/assets/hoodie-blue.json";
import zipBlack from "@/assets/zip-black.json";
import zipBlue from "@/assets/zip-blue.json";
import modelHoodieTan from "@/assets/model-hoodie-tan.json";
import modelHoodieSage from "@/assets/model-hoodie-sage.json";
import modelHoodieGrey from "@/assets/model-hoodie-grey.json";
import modelHoodieBlue from "@/assets/model-hoodie-blue.json";
import modelHoodieBlueLight from "@/assets/model-hoodie-blue-light.json";
import modelZipBlack from "@/assets/model-zip-black.json";
import modelZipBlue from "@/assets/model-zip-blue.json";
import teesFlatlay from "@/assets/tees-flatlay.json";

export const img = {
  ileShirtBrown: ileShirtBrown.url,
  ileTopBlack: ileTopBlack.url,
  ileTopCream: ileTopCream.url,
  ileTopOrange: ileTopOrange.url,
  ileTrousersBlack: ileTrousersBlack.url,
  ileTrousersCream: ileTrousersCream.url,
  hoodieTan: hoodieTan.url,
  hoodieSage: hoodieSage.url,
  hoodieGrey: hoodieGrey.url,
  hoodieBlue: hoodieBlue.url,
  zipBlack: zipBlack.url,
  zipBlue: zipBlue.url,
  modelHoodieTan: modelHoodieTan.url,
  modelHoodieSage: modelHoodieSage.url,
  modelHoodieGrey: modelHoodieGrey.url,
  modelHoodieBlue: modelHoodieBlue.url,
  modelHoodieBlueLight: modelHoodieBlueLight.url,
  modelZipBlack: modelZipBlack.url,
  modelZipBlue: modelZipBlue.url,
  teesFlatlay: teesFlatlay.url,
};

export type Category = "Tops" | "Trousers" | "Essentials";

export type ColorOption = {
  name: string;
  hex: string;
  image: string;
  model?: string;
};

export type Product = {
  slug: string;
  name: string;
  sku: string;
  price: number;
  category: Category;
  tagline: string;
  description: string;
  details: string[];
  care: string[];
  colors: ColorOption[];
  sizes: string[];
  inventory: number;
  newArrival?: boolean;
  featured?: boolean;
};

export const CURRENCY = "GHC";

export const formatPrice = (value: number) =>
  `${CURRENCY} ${value.toLocaleString("en-US")}`;

export const categories: { name: Category; image: string; blurb: string }[] = [
  { name: "Tops", image: img.ileTopOrange, blurb: "Shirts and tops in woven cotton" },
  { name: "Trousers", image: img.ileTrousersCream, blurb: "Wide, easy, everyday" },
  { name: "Essentials", image: img.hoodieTan, blurb: "Pre-loved basics" },
];
