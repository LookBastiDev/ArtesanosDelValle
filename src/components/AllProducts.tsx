import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { products } from "../data/products";
import { Shield, Sparkles } from "lucide-react";

interface Props {
  onNavigate: (view: string, id?: number) => void;
}

export default function AllProducts({ onNavigate }: Props) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-amber-900 mb-2">Todos los Productos</h1>
        <p className="text-neutral-600">Descubre la colección completa de artesanía #HechoEnElValle</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card 
            key={product.id}
            className="hover:shadow-lg transition-shadow cursor-pointer group"
            onClick={() => onNavigate('product-detail', product.id)}
          >
            <CardHeader className="p-0">
              <div className="relative h-56 overflow-hidden rounded-t-lg">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  {product.verified && (
                    <Badge className="bg-green-600 hover:bg-green-700">
                      <Shield className="w-3 h-3 mr-1" />
                      Verificado
                    </Badge>
                  )}
                  {product.new && (
                    <Badge className="bg-amber-600 hover:bg-amber-700">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Nuevo
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-amber-700 mb-1">{product.category}</p>
              <CardTitle className="mb-2">{product.name}</CardTitle>
              <p className="text-neutral-600 mb-3">por {product.artisan}</p>
              <div className="flex items-center justify-between">
                <p className="text-amber-900">${product.price.toLocaleString('es-CL')}</p>
                {product.stock && product.stock < 5 && (
                  <p className="text-orange-600">Solo {product.stock} disponibles</p>
                )}
              </div>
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
    </div>
  );
}
