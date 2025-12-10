export interface Product {
  id: number;
  name: string;
  artisan: string;
  price: number;
  image: string;
  category?: string;
  new?: boolean;
  verified?: boolean;
  warranty?: string;
  description?: string;
  features?: string[];
  stock?: number;
  blockchainHash?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Jarrón Artesanal Terracota",
    artisan: "María González",
    price: 45000,
    image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?auto=format&fit=crop&w=800",
    category: "Cerámica",
    new: true,
    description: "Hermoso jarrón hecho a mano con técnicas ancestrales de la zona central de Chile. Cada pieza es única y refleja la dedicación de María en cada detalle.",
    verified: true,
    warranty: "30 días de garantía",
    features: ["100% artesanal", "Terracota natural", "Diseño único", "Certificado de autenticidad"],
    stock: 5,
    blockchainHash: "0x7a8f9d2b3c4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a"
  },
  {
    id: 2,
    name: "Textil Mapuche Tradicional",
    artisan: "Pedro Levican",
    price: 68000,
    image: "https://images.unsplash.com/photo-1528576361265-2686dfc38a40?auto=format&fit=crop&w=800",
    category: "Textiles",
    new: true,
    description: "Textil confeccionado con técnicas ancestrales mapuche. Los diseños y colores representan la cosmovisión de nuestro pueblo.",
    verified: true,
    warranty: "Garantía de autenticidad cultural",
    features: ["Teñido natural", "Lana de oveja chilena", "Diseño tradicional", "Certificado mapuche"],
    stock: 3,
    blockchainHash: "0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2"
  },
  {
    id: 3,
    name: "Cuenco de Greda Natural",
    artisan: "Carolina Rojas",
    price: 32000,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800",
    category: "Cerámica",
    description: "Cuenco elaborado en greda natural, perfecto para servir alimentos o como pieza decorativa. Cocción tradicional en horno de leña.",
    features: ["Greda 100% natural", "Cocción artesanal", "Apto para alimentos"],
    stock: 8,
    verified: true,
    blockchainHash: "0x2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3"
  },
  {
    id: 4,
    name: "Canasta Tejida a Mano",
    artisan: "Rosa Navarro",
    price: 28000,
    image: "https://images.unsplash.com/photo-1595248725316-5cb5878952e0?auto=format&fit=crop&w=800",
    category: "Cestería",
    description: "Canasta tejida completamente a mano con fibras naturales de la zona. Ideal para almacenamiento o decoración.",
    features: ["Fibras naturales", "Tejido a mano", "Resistente y durable"],
    stock: 12,
    blockchainHash: "0x3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4"
  },
  {
    id: 5,
    name: "Set de Platos Certificados",
    artisan: "Taller Valle Verde",
    price: 85000,
    image: "https://images.unsplash.com/photo-1594404756602-595202150685?auto=format&fit=crop&w=800",
    category: "Cerámica",
    verified: true,
    description: "Set de 6 platos artesanales con certificación blockchain. Diseño contemporáneo con técnicas tradicionales.",
    features: ["Set de 6 piezas", "Certificado blockchain", "Apto para microondas", "Acabado esmaltado"],
    stock: 4,
    warranty: "60 días de garantía",
    blockchainHash: "0x4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5"
  },
  {
    id: 6,
    name: "Tabla de Asado en Madera Nativa",
    artisan: "Javier 'Maderas' Rojas",
    price: 25000,
    image: "https://images.unsplash.com/photo-1620463854356-f22336561969?w=500",
    category: "Maderería",
    description: "Tabla de asado tallada en madera nativa de la Araucanía. Perfecta para servir y presentar carnes.",
    features: ["Madera nativa certificada", "Tallado a mano", "Acabado natural con aceites"],
    stock: 15,
    blockchainHash: "0x5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6"
  },
  {
    id: 7,
    name: "Frutero en Mimbre",
    artisan: "Rosa Navarro",
    price: 22000,
    image: "https://images.unsplash.com/photo-1586080255479-024b4c084e7d?auto=format&fit=crop&w=800",
    category: "Cestería",
    description: "Frutero tejido en mimbre natural, perfecto para decorar tu cocina con estilo artesanal.",
    features: ["Mimbre 100% natural", "Tejido artesanal", "Ventilación óptima para frutas"],
    stock: 10,
    blockchainHash: "0x6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7"
  },
  {
    id: 8,
    name: "Mantel Bordado a Mano",
    artisan: "María González",
    price: 55000,
    image: "https://images.unsplash.com/photo-1585933646395-bf62f2f9d71b?auto=format&fit=crop&w=800",
    category: "Textiles",
    new: true,
    description: "Mantel bordado a mano con motivos florales tradicionales chilenos. Pieza única de colección.",
    features: ["Bordado a mano", "100% algodón", "Diseño exclusivo"],
    stock: 2,
    verified: true,
    blockchainHash: "0x7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8"
  }
];
