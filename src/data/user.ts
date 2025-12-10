import { products, Product } from "./products";

export interface Order {
  id: string;
  date: string;
  status: "Entregado" | "En camino" | "Procesando" | "Cancelado";
  total: number;
  items: {
    product: Product;
    quantity: number;
  }[];
  trackingNumber?: string;
  blockchainVerified?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  address?: string;
  orders: Order[];
  preferences?: {
    categories: string[];
    priceRange: { min: number; max: number };
  };
  bigFiveProfile?: {
    openness: number;
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number;
  };
}

export const user: UserProfile = {
  name: "Ana Contreras",
  email: "ana.contreras@email.com",
  avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
  phone: "+56 9 8765 4321",
  address: "Av. Providencia 1234, Santiago, Región Metropolitana",
  orders: [
    {
      id: "VALLE-78923",
      date: "15 de Octubre, 2023",
      status: "Entregado",
      total: 45000,
      items: [
        {
          product: products[0],
          quantity: 1
        }
      ],
      trackingNumber: "CH789456123",
      blockchainVerified: true
    },
    {
      id: "VALLE-78924",
      date: "22 de Octubre, 2023",
      status: "En camino",
      total: 96000,
      items: [
        {
          product: products[1],
          quantity: 1
        },
        {
          product: products[3],
          quantity: 1
        }
      ],
      trackingNumber: "CH789456789",
      blockchainVerified: true
    },
    {
      id: "VALLE-78925",
      date: "05 de Noviembre, 2023",
      status: "Procesando",
      total: 85000,
      items: [
        {
          product: products[4],
          quantity: 1
        }
      ],
      blockchainVerified: false
    }
  ],
  preferences: {
    categories: ["Cerámica", "Textiles"],
    priceRange: { min: 20000, max: 100000 }
  },
  bigFiveProfile: {
    openness: 88,
    conscientiousness: 75,
    extraversion: 65,
    agreeableness: 82,
    neuroticism: 42
  }
};

// Mock cart data
export interface CartItem {
  product: Product;
  quantity: number;
}

export const initialCart: CartItem[] = [
  {
    product: products[0],
    quantity: 1
  },
  {
    product: products[5],
    quantity: 2
  }
];
