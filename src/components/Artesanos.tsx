import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { artisans } from "../data/artisans";
import { MapPin, Instagram, Facebook } from "lucide-react";

interface Props {
  onNavigate: (view: string, id?: number) => void;
}

export default function Artesanos({ onNavigate }: Props) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-amber-900 mb-2">Nuestros Artesanos</h1>
        <p className="text-neutral-600">Conoce a los maestros detrás de cada creación #HechoEnElValle</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artisans.map((artisan) => (
          <div 
            key={artisan.id} 
            onClick={() => onNavigate('artisan-detail', artisan.id)} 
            className="cursor-pointer"
          >
            <Card className="hover:shadow-xl transition-shadow group">
              <CardHeader className="p-0 relative">
                <div className="h-64 overflow-hidden rounded-t-lg">
                  <img 
                    src={artisan.avatar} 
                    alt={artisan.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-amber-700">{artisan.specialty}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h2 className="text-amber-900 mb-2">{artisan.name}</h2>
                
                <div className="flex items-center gap-2 text-neutral-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  <p>{artisan.location}</p>
                </div>

                <p className="text-neutral-700 mb-4 line-clamp-3">{artisan.bio}</p>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-neutral-500">Experiencia</p>
                    <p className="text-amber-900">{artisan.yearsExperience} años</p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Productos</p>
                    <p className="text-amber-900">{artisan.products.length}</p>
                  </div>
                </div>

                {artisan.socialMedia && (
                  <div className="flex gap-3 mt-4">
                    {artisan.socialMedia.instagram && (
                      <button 
                        onClick={(e) => e.stopPropagation()}
                        className="text-neutral-600 hover:text-amber-700 transition-colors"
                      >
                        <Instagram className="w-5 h-5" />
                      </button>
                    )}
                    {artisan.socialMedia.facebook && (
                      <button 
                        onClick={(e) => e.stopPropagation()}
                        className="text-neutral-600 hover:text-amber-700 transition-colors"
                      >
                        <Facebook className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
