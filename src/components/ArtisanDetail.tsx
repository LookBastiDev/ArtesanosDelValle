import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { artisans } from "../data/artisans";
import { MapPin, Instagram, Facebook, Award, Shield, ArrowLeft } from "lucide-react";

interface Props {
  id: number | null;
  onNavigate: (view: string, id?: number) => void;
}

export default function ArtisanDetail({ id, onNavigate }: Props) {
  const artisan = artisans.find(a => a.id === id);

  if (!artisan) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Artesano no encontrado</p>
        <Button onClick={() => onNavigate('artesanos')}>Volver a artesanos</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        onClick={() => onNavigate('artesanos')}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a Artesanos
      </Button>

      {/* Artisan Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2">
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <Avatar className="w-32 h-32">
              <AvatarImage src={artisan.avatar} alt={artisan.name} />
              <AvatarFallback>{artisan.name.charAt(0)}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-amber-900">{artisan.name}</h1>
                <Badge className="bg-amber-700">{artisan.specialty}</Badge>
              </div>
              
              <div className="flex items-center gap-2 text-neutral-600 mb-4">
                <MapPin className="w-4 h-4" />
                <p>{artisan.location}</p>
              </div>

              <p className="text-neutral-700 mb-4">{artisan.bio}</p>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-700" />
                  <span className="text-neutral-700">{artisan.yearsExperience} años de experiencia</span>
                </div>
              </div>

              {artisan.socialMedia && (
                <div className="flex gap-3 mt-4">
                  {artisan.socialMedia.instagram && (
                    <button className="flex items-center gap-2 text-neutral-600 hover:text-amber-700 transition-colors">
                      <Instagram className="w-5 h-5" />
                      <span>{artisan.socialMedia.instagram}</span>
                    </button>
                  )}
                  {artisan.socialMedia.facebook && (
                    <button className="flex items-center gap-2 text-neutral-600 hover:text-amber-700 transition-colors">
                      <Facebook className="w-5 h-5" />
                      <span>{artisan.socialMedia.facebook}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Big Five Profile */}
        {artisan.bigFiveProfile && (
          <Card>
            <CardHeader>
              <CardTitle>Perfil de Personalidad (Big Five)</CardTitle>
              <p className="text-neutral-600">Para recomendaciones personalizadas</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-neutral-700">Apertura</span>
                  <span className="text-amber-700">{artisan.bigFiveProfile.openness}%</span>
                </div>
                <Progress value={artisan.bigFiveProfile.openness} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-neutral-700">Responsabilidad</span>
                  <span className="text-amber-700">{artisan.bigFiveProfile.conscientiousness}%</span>
                </div>
                <Progress value={artisan.bigFiveProfile.conscientiousness} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-neutral-700">Extroversión</span>
                  <span className="text-amber-700">{artisan.bigFiveProfile.extraversion}%</span>
                </div>
                <Progress value={artisan.bigFiveProfile.extraversion} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-neutral-700">Amabilidad</span>
                  <span className="text-amber-700">{artisan.bigFiveProfile.agreeableness}%</span>
                </div>
                <Progress value={artisan.bigFiveProfile.agreeableness} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-neutral-700">Neuroticismo</span>
                  <span className="text-amber-700">{artisan.bigFiveProfile.neuroticism}%</span>
                </div>
                <Progress value={artisan.bigFiveProfile.neuroticism} className="h-2" />
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Products Section */}
      <div>
        <h2 className="text-amber-900 mb-6">Productos de {artisan.name}</h2>
        
        {artisan.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {artisan.products.map((product) => (
              <Card 
                key={product.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onNavigate('product-detail', product.id)}
              >
                <CardHeader className="p-0">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover" 
                    />
                    {product.verified && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-green-600">
                          <Shield className="w-3 h-3 mr-1" />
                          Verificado
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="text-amber-700 mb-1">{product.category}</p>
                  <CardTitle className="mb-2">{product.name}</CardTitle>
                  <p className="text-amber-900">${product.price.toLocaleString('es-CL')}</p>
                  <Button 
                    className="w-full mt-4 bg-amber-700 hover:bg-amber-800" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('product-detail', product.id);
                    }}
                  >
                    Ver producto
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-neutral-600">Este artesano aún no tiene productos disponibles.</p>
        )}
      </div>
    </div>
  );
}
