import { Product, products } from './products';

export interface Artisan {
  id: number;
  name: string;
  location: string;
  avatar: string;
  bio: string;
  specialty: string;
  yearsExperience: number;
  products: Product[];
  socialMedia?: {
    instagram?: string;
    facebook?: string;
  };
  bigFiveProfile?: {
    openness: number;
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number;
  };
}

export const artisans: Artisan[] = [
  {
    id: 1,
    name: "María González",
    location: "Pomaire, Valle Central",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    bio: "Artesana de cuarta generación especializada en cerámica y textiles. Mi familia ha trabajado la greda de Pomaire durante más de 100 años, manteniendo vivas las técnicas ancestrales que aprendí de mi abuela.",
    specialty: "Cerámica y Textiles",
    yearsExperience: 25,
    products: products.filter(p => p.artisan === "María González"),
    socialMedia: {
      instagram: "@maria.ceramica",
      facebook: "MariaGonzalezArtesania"
    },
    bigFiveProfile: {
      openness: 85,
      conscientiousness: 92,
      extraversion: 65,
      agreeableness: 88,
      neuroticism: 30
    }
  },
  {
    id: 2,
    name: "Pedro Levican",
    location: "Temuco, Araucanía",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    bio: "Tejedor mapuche que mantiene viva la tradición textil de mi pueblo. Cada pieza cuenta una historia ancestral a través de sus diseños y colores naturales extraídos de plantas nativas.",
    specialty: "Textilería Mapuche",
    yearsExperience: 18,
    products: products.filter(p => p.artisan === "Pedro Levican"),
    socialMedia: {
      instagram: "@pedro.textilmapuche"
    },
    bigFiveProfile: {
      openness: 78,
      conscientiousness: 88,
      extraversion: 55,
      agreeableness: 90,
      neuroticism: 25
    }
  },
  {
    id: 3,
    name: "Carolina Rojas",
    location: "Quinchamalí, Ñuble",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400",
    bio: "Ceramista especializada en greda negra de Quinchamalí. Trabajo con técnicas transmitidas de generación en generación, creando piezas únicas con alma y tradición.",
    specialty: "Cerámica en Greda",
    yearsExperience: 15,
    products: products.filter(p => p.artisan === "Carolina Rojas"),
    socialMedia: {
      instagram: "@carolina.greda",
      facebook: "CarolinaRojasArtesana"
    },
    bigFiveProfile: {
      openness: 82,
      conscientiousness: 90,
      extraversion: 60,
      agreeableness: 85,
      neuroticism: 35
    }
  },
  {
    id: 4,
    name: "Rosa Navarro",
    location: "Chimbarongo, O'Higgins",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    bio: "Maestra cestera con más de 30 años de experiencia. En Chimbarongo aprendí el arte del mimbre, creando piezas funcionales que combinan tradición y diseño contemporáneo.",
    specialty: "Cestería en Mimbre",
    yearsExperience: 32,
    products: products.filter(p => p.artisan === "Rosa Navarro"),
    socialMedia: {
      instagram: "@rosa.mimbre"
    },
    bigFiveProfile: {
      openness: 75,
      conscientiousness: 95,
      extraversion: 70,
      agreeableness: 92,
      neuroticism: 28
    }
  },
  {
    id: 5,
    name: "Javier 'Maderas' Rojas",
    location: "Villarrica, Araucanía",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    bio: "Ebanista y artesano en maderas nativas de la Araucanía. Trabajo con especies como el Raulí y Coigüe, respetando los ciclos de la naturaleza y creando piezas que duran generaciones.",
    specialty: "Maderería Artesanal",
    yearsExperience: 22,
    products: products.filter(p => p.artisan === "Javier 'Maderas' Rojas"),
    socialMedia: {
      instagram: "@javier.maderas",
      facebook: "MaderasRojas"
    },
    bigFiveProfile: {
      openness: 80,
      conscientiousness: 93,
      extraversion: 50,
      agreeableness: 87,
      neuroticism: 32
    }
  },
  {
    id: 6,
    name: "Taller Valle Verde",
    location: "San Felipe, Valparaíso",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    bio: "Colectivo de artesanos que trabaja la cerámica con enfoque en sostenibilidad y diseño contemporáneo. Pioneros en implementar trazabilidad blockchain en artesanía chilena.",
    specialty: "Cerámica Contemporánea",
    yearsExperience: 8,
    products: products.filter(p => p.artisan === "Taller Valle Verde"),
    socialMedia: {
      instagram: "@tallervalleverde",
      facebook: "TallerValleVerde"
    },
    bigFiveProfile: {
      openness: 95,
      conscientiousness: 88,
      extraversion: 75,
      agreeableness: 80,
      neuroticism: 38
    }
  }
];
