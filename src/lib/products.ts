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

export const products: Product[] = [
  {
    slug: "ile-top",
    name: "Ilè Top",
    sku: "LVS-ILE-TOP",
    price: 250,
    category: "Tops",
    tagline: "An everyday essential with a refined silhouette.",
    description:
      "The Ilè Top is cut from a mid-weight woven cotton with a soft, dry hand. A grandad collar, half placket and dropped shoulder give it an unhurried, generous line that sits easily over trousers or denim.",
    details: [
      "Relaxed fit with dropped shoulder",
      "Grandad collar, four-button placket",
      "100% woven cotton, 160gsm",
      "Curved hem, side vents",
      "Model is 6'1\" wearing size M",
    ],
    care: [
      "Machine wash cold on a gentle cycle",
      "Wash with like colours",
      "Do not bleach or tumble dry",
      "Warm iron on reverse",
    ],
    colors: [
      { name: "Cream", hex: "#EFE9DE", image: img.ileTopCream },
      { name: "Black", hex: "#12100E", image: img.ileTopBlack },
      { name: "Burnt Orange", hex: "#C65A24", image: img.ileTopOrange },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 42,
    featured: true,
    newArrival: true,
  },
  {
    slug: "ile-shirt",
    name: "Ilè Shirt",
    sku: "LVS-ILE-SHT",
    price: 250,
    category: "Tops",
    tagline: "A short-sleeve shirt with quiet structure.",
    description:
      "A boxy short-sleeve shirt in a deep earth brown. Full button placket, camp-adjacent collar and a curved hem designed to be worn open or closed.",
    details: [
      "Boxy fit, short sleeve",
      "Full button-through placket",
      "100% woven cotton, 160gsm",
      "Curved hem",
    ],
    care: [
      "Machine wash cold on a gentle cycle",
      "Do not bleach or tumble dry",
      "Warm iron on reverse",
    ],
    colors: [{ name: "Deep Brown", hex: "#4A2C18", image: img.ileShirtBrown }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 18,
    featured: true,
  },
  {
    slug: "ile-trousers",
    name: "Ilè Trousers",
    sku: "LVS-ILE-TRS",
    price: 250,
    category: "Trousers",
    tagline: "A wide, easy trouser for everyday movement.",
    description:
      "An elasticated drawcord trouser cut wide through the leg and cropped just above the ankle. Made in the same cotton as the Ilè Top so the two can be worn as a set.",
    details: [
      "Wide leg, cropped length",
      "Elasticated waist with drawcord",
      "100% woven cotton, 160gsm",
      "Side seam pockets",
    ],
    care: [
      "Machine wash cold on a gentle cycle",
      "Do not bleach or tumble dry",
      "Warm iron on reverse",
    ],
    colors: [
      { name: "Cream", hex: "#EFE9DE", image: img.ileTrousersCream },
      { name: "Black", hex: "#12100E", image: img.ileTrousersBlack },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 27,
    featured: true,
    newArrival: true,
  },
  {
    slug: "blanc-hoodie",
    name: "Blanc Hoodie",
    sku: "LVS-BLC-HD",
    price: 100,
    category: "Essentials",
    tagline: "Relaxed, comfortable, pre-loved.",
    description:
      "A heavyweight pullover hood from our pre-loved basics category. Every piece is inspected by hand — expect light fading or wash wear, minor pilling and the occasional faint mark. We never sell items with major damage.",
    details: [
      "Oversized fit, kangaroo pocket",
      "Brushed fleece back",
      "Pre-loved: inspected and cleaned",
      "Sold as-is — review photos before purchase",
    ],
    care: ["Machine wash cold", "Wash inside out", "Do not tumble dry"],
    colors: [
      { name: "Sand", hex: "#C3A98B", image: img.hoodieTan, model: img.modelHoodieTan },
      { name: "Sage", hex: "#8C9B80", image: img.hoodieSage, model: img.modelHoodieSage },
      { name: "Heather Grey", hex: "#C9C9C9", image: img.hoodieGrey, model: img.modelHoodieGrey },
      { name: "Cobalt", hex: "#1878B8", image: img.hoodieBlue, model: img.modelHoodieBlue },
    ],
    sizes: ["M", "L", "XL"],
    inventory: 64,
    featured: true,
  },
  {
    slug: "blanc-zip-hoodie",
    name: "Blanc Zip Hoodie",
    sku: "LVS-BLC-ZP",
    price: 100,
    category: "Essentials",
    tagline: "The zip-through, layered easily.",
    description:
      "A full-zip hooded sweat from our pre-loved basics category. Cropped through the body with a relaxed sleeve. Inspected piece by piece, sold as it is.",
    details: [
      "Full-length zip, hooded",
      "Relaxed body, ribbed cuffs and hem",
      "Pre-loved: inspected and cleaned",
      "Sold as-is — review photos before purchase",
    ],
    care: ["Machine wash cold", "Wash inside out", "Do not tumble dry"],
    colors: [
      { name: "Black", hex: "#151515", image: img.zipBlack, model: img.modelZipBlack },
      { name: "Powder Blue", hex: "#A9C6E0", image: img.zipBlue, model: img.modelZipBlue },
    ],
    sizes: ["M", "L", "XL"],
    inventory: 31,
    newArrival: true,
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const categories: { name: Category; image: string; blurb: string }[] = [
  { name: "Tops", image: img.ileTopOrange, blurb: "Shirts and tops in woven cotton" },
  { name: "Trousers", image: img.ileTrousersCream, blurb: "Wide, easy, everyday" },
  { name: "Essentials", image: img.hoodieTan, blurb: "Pre-loved basics" },
];
