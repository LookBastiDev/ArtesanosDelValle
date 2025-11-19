import { Product, products } from './products';

export interface Artisan {
  id: number;
  name: string;
  nickname?: string;
  location: string;
  avatar: string;
  experience: string;
  bio: string;
  videoUrl: string;
  products: Product[];
}

export const artisans: Artisan[] = [
  {
    id: 1,
    name: "María González",
    location: "Pomaire, Valle Central",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    experience: "25 años de experiencia",
    bio: "Artesana de cuarta generación especializada en cerámica tradicional chilena. Su trabajo se inspira en los colores y texturas del campo chileno, creando piezas que son a la vez rústicas y elegantes.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-pottery-studio-4223-large.mp4",
    products: products.filter(p => p.artisan === "María González")
  },
  {
    id: 2,
    name: "Javier 'Maderas' Rojas",
    location: "Villarrica, Araucanía",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    experience: "15 años de experiencia",
    bio: "Ebanista y artesano en maderas nativas. Javier rescata maderas caídas para darles una nueva vida en forma de tablas, cuencos y esculturas que resaltan la belleza natural de la veta.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-sanding-a-piece-of-wood-4224-large.mp4",
    products: products.filter(p => p.artisan === "Javier 'Maderas' Rojas")
  },
  {
    id: 3,
    name: "Isabel 'Tejidos' Castro",
    location: "Chiloé, Los Lagos",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    experience: "30 años de experiencia",
    bio: "Maestra tejedora que utiliza técnicas ancestrales de Chiloé. Sus chales, mantas y telares son tejidos en lana de oveja teñida con pigmentos naturales de la isla.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-sewing-a-dress-4222-large.mp4",
    products: products.filter(p => p.artisan === "Isabel 'Tejidos' Castro")
  },
  {
    id: 4,
    name: "Elena 'Nostalgias' Vargas",
    location: "Pomaire, Valle Central",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    experience: "40 años de experiencia",
    bio: "Alfarera tradicional de Pomaire, conocida por sus vasijas y pailas de greda que mantienen el estilo y la técnica que le enseñó su abuela. Sus piezas son un viaje al pasado.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-potter-at-work-4225-large.mp4",
    products: products.filter(p => p.artisan === "Elena 'Nostalgias' Vargas")
  }
];
