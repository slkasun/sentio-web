/**
 * Customer cards for the product pages. Logos live in public/assets/clients/ at 2x their display
 * size; width/height here are the 1x display size (no layout shift).
 */
export interface Customer {
  name: string;
  kind: string;
  logo: { src: string; width: number; height: number };
  /** Card link (website or map), opened in a new tab */
  href: string;
  /** Shown under the name: a domain (link icon) or a street address (pin icon) */
  line: { text: string; icon: "link" | "pin" };
  products: string[];
}

export const RESTAURANT_CUSTOMERS: Customer[] = [
  {
    name: "Kurundu",
    kind: "Sri Lankan and Asian restaurant · Piliyandala",
    logo: { src: "/assets/clients/kurundu.webp", width: 93, height: 60 },
    href: "https://kurundurestaurant.lk/",
    line: { text: "kurundurestaurant.lk", icon: "link" },
    products: ["Sentio POS", "Sentio Manager"],
  },
  {
    name: "Saiware",
    kind: "Takeaway restaurant · Attidiya",
    logo: { src: "/assets/clients/saiware.webp", width: 96, height: 56 },
    href: "https://saiware.lk/",
    line: { text: "saiware.lk", icon: "link" },
    products: ["Sentio POS", "Sentio Manager"],
  },
];

export const PHARMACY_CUSTOMERS: Customer[] = [
  {
    name: "Shashi Pharmacy",
    kind: "Pharmacy · Attidiya",
    logo: { src: "/assets/clients/shashi-pharmacy.webp", width: 126, height: 38 },
    href: "https://www.google.com/maps/search/?api=1&query=Shashi%20Pharmacy%20Attidiya&query_place_id=ChIJh57BYllb4joR1fKv3ODAhmI",
    line: { text: "315/2 Attidiya Road", icon: "pin" },
    products: ["Sentio POS for Pharmacies", "Sentio Manager"],
  },
  {
    name: "Fellow Med",
    kind: "Clinic and pharmacy · Attidiya",
    logo: { src: "/assets/clients/fellow-med.webp", width: 126, height: 45 },
    href: "https://www.google.com/maps/search/?api=1&query=Fellow%20Med%20Attidiya&query_place_id=ChIJsa3bQc1b4joRz3tjsOpAq7c",
    line: { text: "107/A Bellantara Road", icon: "pin" },
    products: ["Sentio POS for Pharmacies", "Sentio Manager"],
  },
];

/** Home page logo carousel: pale single-colour logos for the dark background, or a text wordmark. */
export type HomeCustomer = { name: string; href: string } & (
  | { logo: Customer["logo"] }
  | { wordmark: { text: string; sinhala: string } }
);

const [kurundu, saiware] = RESTAURANT_CUSTOMERS;
const [shashi, fellowMed] = PHARMACY_CUSTOMERS;

export const HOME_CUSTOMERS: HomeCustomer[] = [
  { name: kurundu.name, href: kurundu.href, logo: { src: "/assets/clients/kurundu-light.webp", width: 87, height: 56 } },
  { name: shashi.name, href: shashi.href, logo: { src: "/assets/clients/shashi-pharmacy-light.webp", width: 170, height: 51 } },
  {
    name: "Thambili",
    href: "https://www.google.com/maps/search/?api=1&query=Thambili%20Nawala&query_place_id=ChIJQ6LRrAhZ4joRIH07E4eSL7c",
    wordmark: { text: "Thambili", sinhala: "තැඹිලි" },
  },
  { name: "The Playroom", href: "https://theplayroom.lk/", logo: { src: "/assets/clients/the-playroom-light.webp", width: 78, height: 56 } },
  { name: saiware.name, href: saiware.href, logo: { src: "/assets/clients/saiware-light.webp", width: 103, height: 56 } },
  { name: fellowMed.name, href: fellowMed.href, logo: { src: "/assets/clients/fellow-med-light.webp", width: 164, height: 56 } },
];
