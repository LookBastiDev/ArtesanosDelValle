import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Shield, Heart, Share2, Truck, Store, Play, ChevronRight, Star, CheckCircle, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { products } from "../data/products";
import { artisans } from "../data/artisans";

interface ProductDetailProps {
  id: number | null;
  onViewTraceability: () => void;
}

export default function ProductDetail({ id, onViewTraceability }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");

  // Find the product by ID
  const product = products.find(p => p.id === id);
  
  // Find the artisan
  const artisan = product ? artisans.find(a => a.name === product.artisan) : null;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-neutral-900 mb-4">Producto no encontrado</h2>
          <p className="text-neutral-600">El producto que buscas no existe.</p>
        </div>
      </div>
    );
  }

  // Create array of images (using the same image multiple times for demo)
  const images = [product.image, product.image, product.image];

  // Related products
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-neutral-600 mb-6">
          <span>Inicio</span>
          <ChevronRight className="w-4 h-4" />
          <span>{product.category || "Productos"}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Product Images */}
          <div>
            <div className="relative mb-4 rounded-2xl overflow-hidden aspect-square bg-neutral-100">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.verified && (
                <Badge className="absolute top-4 left-4 bg-green-600">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verificado
                </Badge>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <button className="bg-white rounded-full p-3 shadow-lg hover:bg-neutral-50">
                  <Heart className="w-5 h-5 text-neutral-600" />
                </button>
                <button className="bg-white rounded-full p-3 shadow-lg hover:bg-neutral-50">
                  <Share2 className="w-5 h-5 text-neutral-600" />
                </button>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-4">
              {images.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square rounded-lg overflow-hidden ${
                    selectedImage === idx ? "ring-2 ring-amber-600" : ""
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Product image ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-neutral-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                <span>4.8</span>
                <span className="text-neutral-500">(24 reseñas)</span>
              </div>
              {product.verified && (
                <Badge className="bg-green-600">
                  <Shield className="w-3 h-3 mr-1" />
                  Blockchain Verified
                </Badge>
              )}
            </div>

            <p className="text-neutral-700 mb-6">
              {product.description || "Pieza artesanal única, hecha a mano con dedicación y técnicas tradicionales."}
            </p>

            {/* Price */}
            <div className="bg-amber-50 rounded-xl p-6 mb-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-amber-900">${product.price.toLocaleString('es-CL')}</span>
                <span className="text-neutral-600">IVA incluido</span>
              </div>
              <p className="text-neutral-600">
                {product.stock && product.stock < 10 ? `Solo ${product.stock} disponibles` : "En stock"}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-neutral-700 mb-2">Cantidad</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-neutral-300 flex items-center justify-center hover:bg-neutral-50"
                >
                  -
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-neutral-300 flex items-center justify-center hover:bg-neutral-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="mb-6">
              <label className="block text-neutral-700 mb-3">Método de entrega</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-colors ${
                    deliveryMethod === "delivery"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <Truck className="w-6 h-6 text-amber-700" />
                  <span>Envío a domicilio</span>
                  <span className="text-neutral-600">3-5 días hábiles</span>
                </button>
                <button
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-colors ${
                    deliveryMethod === "pickup"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <Store className="w-6 h-6 text-amber-700" />
                  <span>Retiro en tienda</span>
                  <span className="text-neutral-600">Gratis</span>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 w-full">
                Agregar al Carrito
              </Button>
              <Button size="lg" variant="outline" className="w-full">
                Comprar Ahora
              </Button>
            </div>

            {/* Blockchain Verification */}
            {product.blockchainHash && (
              <div className="mt-6 p-4 bg-green-50 rounded-xl">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-green-900 mb-1">Autenticidad Verificada</p>
                    <p className="text-green-700 mb-2">
                      Este producto cuenta con certificación blockchain
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={onViewTraceability}
                      className="border-green-600 text-green-700 hover:bg-green-100"
                    >
                      Ver Trazabilidad
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="details" className="mb-12">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Detalles</TabsTrigger>
            <TabsTrigger value="artisan">Artesano</TabsTrigger>
            <TabsTrigger value="reviews">Reseñas</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-neutral-900 mb-4">Características</h3>
                <ul className="space-y-2">
                  {product.features ? product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  )) : (
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <span>100% artesanal</span>
                    </li>
                  )}
                </ul>
                {product.warranty && (
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-neutral-700">
                      <strong>Garantía:</strong> {product.warranty}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="artisan" className="mt-6">
            {artisan ? (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-6">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={artisan.avatar} alt={artisan.name} />
                      <AvatarFallback>{artisan.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-neutral-900 mb-1">{artisan.name}</h3>
                      <p className="text-neutral-600 mb-2">{artisan.location}</p>
                      <p className="text-neutral-700">{artisan.yearsExperience} años de experiencia</p>
                    </div>
                  </div>
                  <p className="text-neutral-700 mb-4">{artisan.bio}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-neutral-500 mb-1">Especialidad</p>
                      <p className="text-neutral-900">{artisan.specialty}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 mb-1">Productos</p>
                      <p className="text-neutral-900">{artisan.products.length} en catálogo</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-6">
                  <p className="text-neutral-600">Información del artesano no disponible.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
                      <span className="text-amber-900">4.8</span>
                    </div>
                    <p className="text-neutral-600">24 reseñas</p>
                  </div>
                </div>
                <p className="text-neutral-600">Las reseñas de clientes aparecerán aquí.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-neutral-900 mb-6">Productos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relProduct) => (
                <Card key={relProduct.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="relative aspect-square overflow-hidden rounded-t-lg">
                      <ImageWithFallback
                        src={relProduct.image}
                        alt={relProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-neutral-900 mb-2">{relProduct.name}</h3>
                      <p className="text-amber-700">${relProduct.price.toLocaleString('es-CL')}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
