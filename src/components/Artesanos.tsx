
import { Card, CardContent, CardHeader } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { artisans } from "../data/artisans";
import { Link } from "react-router-dom";

export default function Artesanos() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-amber-900 mb-2">Nuestros Artesanos</h1>
        <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
          Conoce las manos y las historias detrás de cada pieza. Son el corazón de Valle Artesanal.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artisans.map((artisan) => (
          <Link to={`/artesanos/${artisan.id}`} key={artisan.id}>
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <img 
                    src={artisan.avatar} 
                    alt={artisan.name} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
              </CardHeader>
              <CardContent className="p-6 text-center -mt-16 relative z-10">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-white shadow-lg">
                  <AvatarImage src={artisan.avatar} alt={artisan.name} />
                  <AvatarFallback>{artisan.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold text-white mb-1">{artisan.name}</h2>
                <p className="text-amber-200">{artisan.location}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
