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
