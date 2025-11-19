
export interface Product {
  id: number;
  name: string;
  artisan: string;
  price: number;
  image: string;
  images?: string[];
  category?: string;
  new?: boolean;
  verified?: boolean;
  warranty?: string;
  description?: string;
  features?: string[];
  stock?: number;
  rating?: number;
  reviews?: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Jarrón Artesanal Terracota",
    artisan: "María González",
    price: 45000,
    image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1762628437902-315a5efb810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY3JhZnRzbWFuJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM0ODgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1761410403735-108d974d9a76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMGFydGlzYW4lMjBzdHVkaW98ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    category: "Cerámica",
    new: true,
    description: "Hermoso jarrón hecho completamente a mano con técnicas ancestrales de alfarería. Cada pieza es única y cuenta con certificación de autenticidad blockchain.",
    features: [
      "100% hecho a mano",
      "Arcilla natural de Pomaire",
      "Técnica de torno tradicional",
      "Acabado esmaltado brillante",
      "Dimensiones: 30cm altura x 20cm diámetro",
      "Peso aproximado: 2.5kg"
    ],
    stock: 3,
    rating: 4.8,
    reviews: 24,
    verified: true,
    warranty: "1 año"
  },
  {
    id: 2,
    name: "Textil Mapuche Tradicional",
    artisan: "Pedro Levican",
    price: 68000,
    image: "https://images.unsplash.com/photo-1760727467662-5f0943d196a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMHRleHRpbGVzJTIwYXJ0aXNhbnxlbnwxfHx8fDE3NjM0ODgzODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Textiles",
    new: true
  },
  {
    id: 3,
    name: "Cuenco de Greda Natural",
    artisan: "Carolina Rojas",
    price: 32000,
    image: "https://images.unsplash.com/photo-1762628437902-315a5efb810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY3JhZnRzbWFuJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM0ODgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Cerámica",
    new: false
  },
  {
    id: 4,
    name: "Canasta Tejida a Mano",
    artisan: "Rosa Navarro",
    price: 28000,
    image: "https://images.unsplash.com/photo-1761410403735-108d974d9a76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMGFydGlzYW4lMjBzdHVkaW98ZW58MXx8fHwxNjM0ODgzODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Cestería",
    new: false
  },
  {
    id: 5,
    name: "Set de Platos Certificados",
    artisan: "Taller Valle Verde",
    price: 85000,
    image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDgSg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMHRleHRpbGVzJTIwYXJ0aXNhbnxlbnwxfHx8fDE3NjM0ODgzODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    verified: true,
    warranty: "2 años"
  },
  {
    id: 7,
    name: "Jarra Premium Vidriada",
    artisan: "Roberto Silva",
    price: 52000,
    image: "https://images.unsplash.com/photo-1762628437902-315a5efb810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY3JhZnRzbWFuJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM0ODgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    verified: true,
    warranty: "1 año"
  },
  {
    id: 8,
    name: "Greda de Pomaire",
    artisan: "Elena 'Nostalgias' Vargas",
    price: 15000,
    image: "https://images.unsplash.com/photo-1553787499-6f93a841d0a4?w=500",
  },
  {
    id: 9,
    name: "Tabla de asado",
    artisan: "Javier 'Maderas' Rojas",
    price: 25000,
    image: "https://images.unsplash.com/photo-1620463854356-f22336561969?w=500",
  },
  {
    id: 10,
    name: "Chal de lana",
    artisan: "Isabel 'Tejidos' Castro",
    price: 45000,
    image: "https://images.unsplash.com/photo-1597633244018-0201d0158aab?w=500",
  },
  {
    id: 11,
    name: "Manta de viaje",
    artisan: "Isabel 'Tejidos' Castro",
    price: 30000,
    image: "https://images.unsplash.com/photo-1580301593998-b2334948da65?w=500",
  },
  {
    id: 12,
    name: "Mortero de piedra",
    artisan: "Javier 'Maderas' Rojas",
    price: 20000,
    image: "https://images.unsplash.com/photo-1581598415299-52334948da65?w=500",
  },
  {
    id: 13,
    name: "Vasija de greda",
    artisan: "Elena 'Nostalgias' Vargas",
    price: 12000,
    image: "https://images.unsplash.com/photo-1578997982097-17c4d4a8d66c?w=500",
  }
];
