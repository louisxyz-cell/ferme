export interface Room {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  capacity: number;
  surface: number;
  pricePerNight: number;
  amenities: string[];
  images: string[];
}

export const rooms: Room[] = [
  {
    slug: "capucine",
    name: "Capucine",
    subtitle: "Suite avec salon",
    description:
      "La suite Capucine vous accueille dans un espace généreux mêlant chambre et salon. Mobilier chiné, béton ciré, robinetterie en laiton brossé et carrelage zellige composent un décor raffiné, où chaque détail évoque le charme authentique de la Provence. Profitez d'un lit king-size Tediber, d'une salle de bains avec douche italienne et d'un coin salon pour vous détendre.",
    capacity: 2,
    surface: 30,
    pricePerNight: 180,
    amenities: [
      "Lit king-size 160x200",
      "Salon privé",
      "Douche italienne",
      "Robinetterie or brossé",
      "Linge de lit en percale de coton",
      "Produits d'accueil",
      "Sèche-cheveux",
      "Wi-Fi gratuit",
      "Climatisation",
    ],
    images: ["/images/fenetre-volets.jpg", "/images/facade-detail.jpg"],
  },
  {
    slug: "clarisse",
    name: "Clarisse",
    subtitle: "Chambre de charme",
    description:
      "La chambre Clarisse allie simplicité et élégance dans un écrin de matériaux nobles. Lit double confortable, grande salle de bains avec douche italienne et vue sur la campagne provençale. Les finitions en zellige, béton ciré et bois de cyprès créent une atmosphère douce et apaisante.",
    capacity: 2,
    surface: 20,
    pricePerNight: 140,
    amenities: [
      "Lit double 160x200",
      "Grande salle de bains",
      "Douche italienne",
      "Robinetterie or brossé",
      "Linge de lit en percale de coton",
      "Produits d'accueil",
      "Sèche-cheveux",
      "Wi-Fi gratuit",
      "Climatisation",
    ],
    images: ["/images/facade-fleurs.jpg", "/images/ferme-facade-verte.jpg"],
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}
