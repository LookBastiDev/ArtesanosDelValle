import { useParams, Link, useNavigate } from "react-router-dom";
import { artisans } from "../data/artisans";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { MapPin, Award, ShoppingCart } from "lucide-react";

export default function ArtisanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const artisan = artisans.find(a => a.id === Number(id));

  if (!artisan) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Artesano no encontrado</h1>
        <p className="text-neutral-600 mt-2">
          El artesano que buscas no existe o fue removido.
        </p>
        <Button onClick={() => navigate('/artesanos')} className="mt-4">
          Volver a Artesanos
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50">
      <div className="container mx-auto px-4 py-8">
        {/* Video Header */}
        <section className="mb-12 rounded-2xl overflow-hidden shadow-lg">
          <div className="relative h-64 md:h-96">
            <video
              className="w-full h-full object-cover"
              src={artisan.videoUrl}
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
            <div className="absolute bottom-0 left-0 p-8">
               <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{artisan.name}</h1>
               <div className="flex items-center gap-2 text-amber-200">
                 <MapPin className="w-5 h-5" />
                 <span>{artisan.location}</span>
               </div>
            </div>
          </div>
        </section>

        {/* Artisan Bio */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-1">
            <Card className="p-6 text-center">
               <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-white shadow-lg">
                  <AvatarImage src={artisan.avatar} alt={artisan.name} />
                  <AvatarFallback>{artisan.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <p className="text-neutral-700 mb-4">{artisan.bio}</p>
                <div className="flex items-center justify-center gap-2 text-green-700">
                  <Award className="w-5 h-5" />
                  <span>{artisan.experience}</span>
                </div>
            </Card>
          </div>
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
            <h2 className="text-3xl font-bold text-amber-900 mb-6">Sus Creaciones</h2>
            {artisan.products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {artisan.products.map(product => (
                  <Link to={`/products/${product.id}`} key={product.id}>
                    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
                      <CardHeader className="p-0">
                        <img src={product.image} alt={product.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform"/>
                      </CardHeader>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                        <div className="flex justify-between items-center">
                          <p className="text-amber-800 font-semibold">${product.price.toLocaleString('es-CL')}</p>
                          <Button size="sm" variant="outline" onClick={(e) => { e.preventDefault(); e.stopPropagation(); /* Add to cart logic */ }}>
                             <ShoppingCart className="w-4 h-4 mr-2"/> Agregar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-neutral-600">Este artesano aún no tiene productos publicados.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
