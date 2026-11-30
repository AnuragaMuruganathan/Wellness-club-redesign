export const RESERVATION_URL = "https://wellness-club.holywings.com/reservation";
export const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=6282342751204";

export const navItems = [
  { label: "The club", href: "#club", id: "club" },
  { label: "Facilities", href: "#facilities", id: "facilities" },
  { label: "Recovery", href: "#recovery", id: "recovery" },
  { label: "Faces", href: "#ambassadors", id: "ambassadors" },
  { label: "Membership", href: "#membership", id: "membership" },
  { label: "Visit", href: "#visit", id: "visit" },
];

export const facilities = [
  {
    name: "Hyrox.",
    image: "hyrox",
    description: "Official Hyrox Training Center. Strength, endurance, and performance in one arena.",
    className: "facility-card--feature",
  },
  {
    name: "Functional Training.",
    image: "functional-training",
    description: "Purposeful strength for the way you move.",
    className: "",
  },
  {
    name: "Hot Studio.",
    image: "hot-studio",
    description: "Heated yoga, Pilates, and breathwork above the ocean.",
    className: "",
  },
  {
    name: "Running Track.",
    image: "running-track",
    description: "Open-air miles on the edge of Berawa Beach.",
    className: "facility-card--wide",
  },
];

export const recoveries = [
  {
    name: "Ice Bath & Cold Plunge",
    image: "ice-bath",
    description: "Cold therapy to reduce inflammation, boost circulation, and accelerate recovery.",
    detail: "Cold therapy",
  },
  {
    name: "Aufguss",
    image: "aufguss",
    description: "A European sauna ritual of heat, steam, and essential oils, performed beside the ocean.",
    detail: "Thermal ritual",
  },
  {
    name: "Spa",
    image: "spa",
    description: "Restorative treatments to relax the body and recharge the mind after training.",
    detail: "Restorative care",
  },
  {
    name: "Sauna",
    image: "sauna",
    description: "An oceanfront Finnish sauna ritual designed to relax the body and reset the mind.",
    detail: "Oceanfront heat",
  },
];

export const ambassadors = [
  { name: "Josh Berlari", image: "josh-berlari" },
  { name: "Jennifer Bachdim", image: "jennifer-bachdim" },
  { name: "Johnny Tieu", image: "johnny-tieu" },
];

export type PricePackage = {
  duration: string;
  price: string;
  oldPrice?: string;
  benefit: string;
  featured: boolean;
};

export const memberships: PricePackage[] = [
  { duration: "1 Month", price: "3.999.000", benefit: "A flexible start", featured: false },
  { duration: "3 Months", price: "9.999.000", benefit: "5% off F&B and spa", featured: false },
  { duration: "6 Months", price: "17.999.000", benefit: "10% off F&B and spa", featured: false },
  { duration: "12 Months", price: "29.999.000", benefit: "15% off F&B and spa", featured: true },
];

export const passes: PricePackage[] = [
  { duration: "1 Day", price: "549.000", benefit: "Up to 4 classes", featured: false },
  { duration: "3 Days", price: "999.000", oldPrice: "1.349.000", benefit: "Up to 4 classes daily", featured: true },
  { duration: "7 Days", price: "2.099.000", benefit: "Up to 4 classes daily", featured: false },
];
