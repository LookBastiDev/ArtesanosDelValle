
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { products } from "../data/products";
import { useNavigate } from "react-router-dom";

export default function AllProducts() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-amber-900">Todos los Productos</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Card key={product.id}>
            <CardHeader>
              <img src={product.image} alt={product.name} className="rounded-t-lg" />
            </CardHeader>
            <CardContent>
              <CardTitle>{product.name}</CardTitle>
              <p className="text-neutral-600">{product.artisan}</p>
              <p className="font-bold mt-2">${product.price.toLocaleString('es-CL')}</p>
              <Button className="w-full mt-4" onClick={() => navigate(`/products/${product.id}`)}>Ver producto</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
