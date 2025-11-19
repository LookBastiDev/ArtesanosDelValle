import { products, Product } from "./products";

export interface Order {
  id: string;
  date: string;
  status: "Entregado" | "En camino" | "Procesando";
  total: number;
  items: Product[];
}

export interface UserProfile {
  name: string;
  email: string;
  memberSince: string;
  avatar: string;
  shippingAddress: string;
  orders: Order[];
}

export const user: UserProfile = {
  name: "Ana Contreras",
  email: "ana.contreras@email.com",
  memberSince: "Enero 2023",
  avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
  shippingAddress: "Av. Siempre Viva 742, Santiago, Chile",
  orders: [
    {
      id: "VALLE-78923",
      date: "15 de Octubre, 2023",
      status: "Entregado",
      total: 45000,
      items: [products.find(p => p.id === 1)!]
    },
    {
      id: "VALLE-78551",
      date: "22 de Septiembre, 2023",
      status: "Entregado",
      total: 50000,
      items: [products.find(p => p.id === 9)!, products.find(p => p.id === 12)!]
    },
    {
      id: "VALLE-78104",
      date: "05 de Agosto, 2023",
      status: "Entregado",
      total: 45000,
      items: [products.find(p => p.id === 10)!]
    }
  ]
};
