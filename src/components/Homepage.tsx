import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight, Instagram, Heart, ShoppingCart, Sparkles, Shield } from "lucide-react";
import { useState } from "react";
import { products } from "../data/products";

interface HomepageProps {
  onViewProduct: (id: number) => void;
}

export default function Homepage({ onViewProduct }: HomepageProps) {
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    {
      title: "Historias hechas a mano en el Valle",
      subtitle: "Cada pieza cuenta la historia de un artesano",
      image: "https://images.unsplash.com/photo-1761124739063-8a1464438cdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnRzJTIwaGFuZG1hZGV8ZW58MXx8fHwxNzYzNDg4MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  // Filter products for "Exploradores Creativos" - New and innovative items
  const exploradoresProducts = products.filter(p => p.new).slice(0, 4);
  
  // Filter products for "Garantía y Confianza" - Verified items
  const garantiaProducts = products.filter(p => p.verified).slice(0, 3);

  const instagramPosts = [
    { id: 1, image: "https://images.unsplash.com/photo-1761124739063-8a1464438cdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnRzJTIwaGFuZG1hZGV8ZW58MXx8fHwxNzYzNDg4MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080", username: "@maria.artesana", likes: 234, productId: 1 },
    { id: 2, image: "https://images.unsplash.com/photo-1760727467662-5f0943d196a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMHRleHRpbGVzJTIwYXJ0aXNhbnxlbnwxfHx8fDE3NjM0ODgzODN8MA&ixlib=rb-4.1.0&q=80&w=1080", username: "@textiles.valle", likes: 189, productId: 2 },
    { id: 3, image: "https://images.unsplash.com/photo-1762628437902-315a5efb810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY3JhZnRzbWFuJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM0ODgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080", username: "@caro.ceramica", likes: 312, productId: 3 },
    { id: 4, image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080", username: "@valleverde.taller", likes: 267, productId: 5 },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner - Storytelling */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <ImageWithFallback
          src={heroSlides[heroSlide].image}
          alt="Hero banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <Badge className="mb-4 bg-amber-600 hover:bg-amber-700">Autenticidad Verificada</Badge>
              <h1 className="text-white mb-4">{heroSlides[heroSlide].title}</h1>
              <p className="text-white/90 mb-8">
                {heroSlides[heroSlide].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => exploradoresProducts.length > 0 && onViewProduct(exploradoresProducts[0].id)} size="lg" className="bg-amber-600 hover:bg-amber-700">
                  Explorar Catálogo
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Conocer Artesanos
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Carrusel 1: Para Exploradores Creativos (Alta Apertura) */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <h2 className="text-neutral-900">Para Exploradores Creativos</h2>
              </div>
              <p className="text-neutral-600">Piezas únicas seleccionadas para tu estilo aventurero</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {exploradoresProducts.map((product) => (
              <Card key={product.id} className="group cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden aspect-square">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.new && (
                      <Badge className="absolute top-3 left-3 bg-amber-600">Nuevo</Badge>
                    )}
                    <button className="absolute top-3 right-3 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-4 h-4 text-neutral-600" />
                    </button>
                  </div>
                  <div className="p-4">
                    <Badge variant="outline" className="mb-2">{product.category}</Badge>
                    <h3 className="text-neutral-900 mb-1">{product.name}</h3>
                    <p className="text-neutral-500 mb-3">por {product.artisan}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-amber-700">${product.price.toLocaleString('es-CL')}</span>
                      <Button size="sm" variant="outline" onClick={() => onViewProduct(product.id)}>
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Carrusel 2: Garantía y Confianza (Alta Responsabilidad) */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-green-600" />
                <h2 className="text-neutral-900">Garantía y Confianza</h2>
              </div>
              <p className="text-neutral-600">Productos verificados con garantía extendida</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {garantiaProducts.map((product) => (
              <Card key={product.id} className="group cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden aspect-square">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.verified && (
                      <div className="absolute top-3 left-3 flex gap-2">
                        <Badge className="bg-green-600">✓ Verificado</Badge>
                        <Badge variant="secondary">{product.warranty}</Badge>
                      </div>
                    )}
                    <button className="absolute top-3 right-3 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-4 h-4 text-neutral-600" />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">Blockchain Certified</span>
                    </div>
                    <h3 className="text-neutral-900 mb-1">{product.name}</h3>
                    <p className="text-neutral-500 mb-3">por {product.artisan}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-amber-700">${product.price.toLocaleString('es-CL')}</span>
                      <Button size="sm" variant="outline" onClick={() => onViewProduct(product.id)}>
                        Ver Detalles
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Social Commerce - Instagram Feed */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Instagram className="w-6 h-6 text-pink-600" />
              <h2 className="text-neutral-900">#HechoEnElValle</h2>
            </div>
            <p className="text-neutral-600">
              Únete a nuestra comunidad de artesanos y amantes del arte
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((post) => (
              <div key={post.id} className="group relative cursor-pointer overflow-hidden rounded-lg aspect-square">
                <ImageWithFallback
                  src={post.image}
                  alt={`Instagram post by ${post.username}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  <div className="flex items-center gap-1 text-white">
                    <Heart className="w-5 h-5" />
                    <span>{post.likes}</span>
                  </div>
                  <p className="text-white">{post.username}</p>
                  <Button size="sm" variant="secondary" onClick={() => onViewProduct(post.productId)}>
                    Ver Producto
                  </Button>
                </div>
                <div className="absolute top-2 right-2">
                  <ShoppingCart className="w-5 h-5 text-white drop-shadow-lg" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" className="gap-2">
              <Instagram className="w-4 h-4" />
              Seguir @valleartesanal
            </Button>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-amber-50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-neutral-900 mb-2">Autenticidad Verificada</h3>
              <p className="text-neutral-600">
                Cada pieza certificada con tecnología Blockchain
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-neutral-900 mb-2">Hecho con Amor</h3>
              <p className="text-neutral-600">
                Directamente de las manos de artesanos locales
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-neutral-900 mb-2">Envío Seguro</h3>
              <p className="text-neutral-600">
                Retiro en tienda o envío a todo Chile
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}