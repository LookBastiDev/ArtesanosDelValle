import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Shield, Heart, Share2, Truck, Store, Play, ChevronRight, Star, CheckCircle } from "lucide-react";
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Producto no encontrado</h1>
        <p className="text-neutral-600 mt-2">
          El producto que buscas no existe o fue removido.
        </p>
        <Button onClick={() => navigate('/products')} className="mt-4">
          Volver a Productos
        </Button>
      </div>
    );
  }
  
  const productImages = product.images || [product.image];
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-neutral-600 mb-6">
          <Link to="/">Inicio</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products">Productos</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Product Images */}
          <div>
            <div className="relative mb-4 rounded-2xl overflow-hidden aspect-square bg-neutral-100">
              <ImageWithFallback
                src={productImages[selectedImage]}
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
              {productImages.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`rounded-lg overflow-hidden aspect-square ${
                    selectedImage === idx ? "ring-2 ring-amber-600" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Product view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <Badge variant="outline" className="mb-3">{product.category || 'General'}</Badge>
              <h1 className="text-neutral-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        product.rating && i < Math.floor(product.rating)
                          ? "fill-amber-500 text-amber-500"
                          : "text-neutral-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-neutral-600">
                    {product.rating} ({product.reviews} reseñas)
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-amber-700">${product.price.toLocaleString("es-CL")}</span>
                <span className="text-neutral-500">CLP</span>
              </div>
              <p className="text-neutral-600">{product.description}</p>
            </div>

            {/* Blockchain Verification */}
            {product.verified && (
              <Card className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-green-600 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-green-900 mb-1">Autenticidad Verificada</h3>
                      <p className="text-green-700 mb-3">
                        Esta pieza está certificada en blockchain
                      </p>
                      <Link to="/traceability">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-green-600 text-green-700 hover:bg-green-600 hover:text-white"
                        >
                          Verificar Trazabilidad Blockchain
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quantity & Add to Cart */}
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <label className="text-neutral-700 mb-2 block">Cantidad</label>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </Button>
                    <span className="w-12 text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.min(product.stock || 1, quantity + 1))}
                    >
                      +
                    </Button>
                  </div>
                </div>
                {product.stock && (
                  <div className="text-neutral-600">
                    Solo {product.stock} disponibles
                  </div>
                )}
              </div>

              <Button className="w-full bg-amber-600 hover:bg-amber-700 mb-3" size="lg">
                Agregar al Carrito
              </Button>
              <Button className="w-full" variant="outline" size="lg">
                Comprar Ahora
              </Button>
            </div>

            {/* Delivery Options */}
            <div className="border-t pt-6 mb-6">
              <h3 className="text-neutral-900 mb-4">Opciones de Entrega</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    deliveryMethod === "delivery"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-amber-600 mt-1" />
                    <div className="text-left">
                      <div className="text-neutral-900 mb-1">Envío a Domicilio</div>
                      <div className="text-neutral-600">3-5 días hábiles</div>
                      <div className="text-amber-700">$5.000</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    deliveryMethod === "pickup"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Store className="w-5 h-5 text-amber-600 mt-1" />
                    <div className="text-left">
                      <div className="text-neutral-900 mb-1">Retiro en Tienda</div>
                      <div className="text-neutral-600">Click & Collect</div>
                      <div className="text-green-700">Gratis</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Features */}
            {product.features && (
              <div className="border-t pt-6">
                <h3 className="text-neutral-900 mb-4">Características</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral-600">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Artisan Section - Humanización */}
        <section className="mb-12 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 md:p-8">
          <h2 className="text-neutral-900 mb-6">Conoce al Artesano</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Artisan Info */}
            <div>
              <div className="flex items-start gap-4 mb-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"} alt={product.artisan} />
                  <AvatarFallback>{product.artisan.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-neutral-900 mb-1">{product.artisan}</h3>
                  <p className="text-neutral-600 mb-1">Pomaire, Valle Central</p>
                  <Badge variant="secondary">25 años de experiencia</Badge>
                </div>
              </div>

              <p className="text-neutral-700 mb-6">
                Artesano de cuarta generación especializado en cerámica tradicional chilena.
              </p>

              <div className="flex gap-3">
                <Button variant="outline">Ver Perfil Completo</Button>
                <Button variant="outline">Más Productos</Button>
              </div>
            </div>

            {/* Artisan Video */}
            <div>
              <div className="relative rounded-xl overflow-hidden aspect-video bg-neutral-900">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1762628437902-315a5efb810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY3JhZnRzbWFuJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM0ODgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Video del artesano"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-neutral-900 ml-1" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white">
                    Ver cómo se crea esta pieza
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Details Tabs */}
        <section className="mb-12">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl">
              <TabsTrigger value="details">Detalles</TabsTrigger>
              <TabsTrigger value="shipping">Envío y Devoluciones</TabsTrigger>
              <TabsTrigger value="reviews">Reseñas ({product.reviews || 0})</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-neutral-900 mb-4">Descripción Detallada</h3>
                  <p className="text-neutral-600 mb-4">
                    {product.description}
                  </p>
                  <p className="text-neutral-600 mb-4">
                    El proceso de creación incluye modelado en torno, secado natural, primera quema a 900°C, 
                    aplicación de esmalte y quema final a 1200°C. Este proceso garantiza la durabilidad y 
                    resistencia de cada pieza.
                  </p>
                  {product.warranty && (
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <h4 className="text-neutral-900 mb-2">Garantía de {product.warranty}</h4>
                      <p className="text-neutral-600">
                        Cubrimos cualquier defecto de fabricación. Cada pieza es inspeccionada minuciosamente antes del envío.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="shipping" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-neutral-900 mb-4">Opciones de Envío</h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex gap-3">
                      <Truck className="w-5 h-5 text-amber-600 mt-1" />
                      <div>
                        <div className="text-neutral-900 mb-1">Envío a Domicilio</div>
                        <p className="text-neutral-600">
                          Entrega en 3-5 días hábiles. Embalaje especial para productos frágiles.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Store className="w-5 h-5 text-amber-600 mt-1" />
                      <div>
                        <div className="text-neutral-900 mb-1">Retiro en Tienda (Click & Collect)</div>
                        <p className="text-neutral-600">
                          Disponible en nuestras tiendas de Santiago y Valparaíso. Gratis.
                        </p>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-neutral-900 mb-4">Política de Devoluciones</h3>
                  <p className="text-neutral-600">
                    Aceptamos devoluciones dentro de 30 días. El producto debe estar en perfectas condiciones 
                    y con su certificado de autenticidad blockchain.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-amber-700 mb-1">{product.rating || 'N/A'}</div>
                      <div className="flex gap-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              product.rating && i < Math.floor(product.rating)
                                ? "fill-amber-500 text-amber-500"
                                : "text-neutral-300"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-neutral-600">{product.reviews || 0} reseñas</div>
                    </div>
                  </div>
                  {/* Reviews would be mapped here */}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Related Products */}
        <section>
          <h2 className="text-neutral-900 mb-6">Productos Relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((item) => (
              <Card key={item.id} className="group cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate(`/products/${item.id}`)}>
                <CardContent className="p-0">
                  <div className="relative overflow-hidden aspect-square rounded-t-lg">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-neutral-900 mb-2">{item.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-amber-700">${item.price.toLocaleString("es-CL")}</span>
                      <Button size="sm" variant="outline">Ver Producto</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
