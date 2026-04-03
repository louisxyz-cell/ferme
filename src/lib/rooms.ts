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
  quantity: number;
  hasTerrasse: boolean;
}

export interface SeasonPricing {
  haute: number;
  epauleHaute: number;
  moyenne: number;
  basse: number;
}

export const seasonPricing: Record<string, SeasonPricing> = {
  "chambre-a": { haute: 348, epauleHaute: 276, moyenne: 216, basse: 156 },
  "chambre-b": { haute: 283, epauleHaute: 224, moyenne: 176, basse: 127 },
  "chambre-c": { haute: 450, epauleHaute: 357, moyenne: 279, basse: 202 },
  "gite-d": { haute: 406, epauleHaute: 322, moyenne: 252, basse: 182 },
};

export const rooms: Room[] = [
  {
    slug: "chambre-a",
    name: "Chambre A",
    subtitle: "Chambre avec terrasse privée",
    description:
      "Trois chambres de 24m² avec terrasse privée offrant une vue imprenable sur la campagne provençale. Un espace lumineux et raffiné où se mêlent béton ciré, zellige et bois de cyprès. Lit king-size Tediber, linge en percale de coton Bonsoirs, salle de bains avec douche italienne et robinetterie or brossé Agostini. La terrasse privée prolonge le séjour en plein air, face aux collines de Forcalquier.",
    capacity: 2,
    surface: 24,
    pricePerNight: 240,
    quantity: 3,
    hasTerrasse: true,
    amenities: [
      "Lit king-size 160x200 Tediber",
      "Terrasse privée",
      "Douche italienne",
      "Robinetterie or brossé Agostini",
      "Linge de lit percale de coton Bonsoirs",
      "Miroir LED chauffant",
      "Produits d'accueil",
      "Sèche-cheveux",
      "Wi-Fi haut débit",
      "Climatisation",
      "Coffre-fort",
      "Accès piscine",
    ],
    images: ["/images/fenetre-volets.jpg", "/images/facade-detail.jpg"],
  },
  {
    slug: "chambre-b",
    name: "Chambre B",
    subtitle: "Chambre cosy",
    description:
      "Une chambre intime de 20 à 24m², cocon de douceur au coeur de la ferme. Matériaux nobles et design soigné pour un séjour paisible. Lit king-size, salle de bains avec douche italienne et finitions en zellige. L'ambiance mêle le charme des murs en pierre de la bâtisse provençale à un confort hôtelier contemporain.",
    capacity: 2,
    surface: 22,
    pricePerNight: 195,
    quantity: 1,
    hasTerrasse: false,
    amenities: [
      "Lit king-size 160x200 Tediber",
      "Douche italienne",
      "Robinetterie or brossé Agostini",
      "Linge de lit percale de coton Bonsoirs",
      "Miroir LED chauffant",
      "Produits d'accueil",
      "Sèche-cheveux",
      "Wi-Fi haut débit",
      "Climatisation",
      "Coffre-fort",
      "Accès piscine",
    ],
    images: ["/images/facade-fleurs.jpg", "/images/ferme-facade-verte.jpg"],
  },
  {
    slug: "chambre-c",
    name: "Chambre C",
    subtitle: "Suite premium avec terrasse",
    description:
      "Notre suite de 35m² avec terrasse privée, l'hébergement le plus spacieux de la maison. Un vaste espace baigné de lumière provençale, avec coin salon, dressing ouvert en béton ciré et bois, et une salle de bains généreuse. La terrasse offre un panorama exceptionnel sur les collines et les champs de lavande. Mobilier chiné, lampes design &Tradition et Gubi, tapis en jute naturel.",
    capacity: 2,
    surface: 35,
    pricePerNight: 310,
    quantity: 1,
    hasTerrasse: true,
    amenities: [
      "Lit king-size 160x200 Tediber",
      "Grande terrasse privée",
      "Coin salon",
      "Dressing ouvert",
      "Douche italienne",
      "Robinetterie or brossé Agostini",
      "Linge de lit percale de coton Bonsoirs",
      "Miroir LED chauffant",
      "Lampe Gravity Gubi",
      "Télévision 43\"",
      "Produits d'accueil",
      "Sèche-cheveux",
      "Wi-Fi haut débit",
      "Climatisation",
      "Coffre-fort",
      "Accès piscine",
    ],
    images: ["/images/ferme-exterieur.jpg", "/images/jardin-arbres.jpg"],
  },
  {
    slug: "gite-d",
    name: "Gîte D",
    subtitle: "Gîte indépendant",
    description:
      "Un gîte indépendant de 40m² pour un séjour en totale autonomie. Entrée privée, coin cuisine équipé, espace salon et chambre séparée. L'idéal pour des séjours prolongés ou pour ceux qui cherchent davantage d'intimité. Finitions haut de gamme identiques aux chambres : béton ciré, zellige, robinetterie or brossé, literie Tediber. Profitez du jardin privatif tout en ayant accès à la piscine et aux espaces communs.",
    capacity: 3,
    surface: 40,
    pricePerNight: 280,
    quantity: 1,
    hasTerrasse: true,
    amenities: [
      "Lit king-size 160x200 Tediber",
      "Entrée indépendante",
      "Coin cuisine équipé",
      "Salon privé",
      "Douche italienne",
      "Robinetterie or brossé Agostini",
      "Linge de lit percale de coton Bonsoirs",
      "Miroir LED chauffant",
      "Télévision 43\"",
      "Produits d'accueil",
      "Sèche-cheveux",
      "Wi-Fi haut débit",
      "Climatisation",
      "Coffre-fort",
      "Accès piscine",
    ],
    images: ["/images/hero-ferme.jpg", "/images/jardin-provence.jpg"],
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}
