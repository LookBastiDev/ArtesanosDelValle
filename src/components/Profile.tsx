import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { user } from "../data/user";
import { Mail, Phone, MapPin, Package, Shield, CheckCircle, Clock, Truck } from "lucide-react";

export default function Profile() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Entregado":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "En camino":
        return <Truck className="w-4 h-4 text-blue-600" />;
      case "Procesando":
        return <Clock className="w-4 h-4 text-amber-600" />;
      default:
        return <Package className="w-4 h-4 text-neutral-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Entregado":
        return "bg-green-100 text-green-800";
      case "En camino":
        return "bg-blue-100 text-blue-800";
      case "Procesando":
        return "bg-amber-100 text-amber-800";
      default:
        return "bg-neutral-100 text-neutral-800";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Avatar className="w-32 h-32 mx-auto mb-4">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h2 className="text-amber-900 mb-1">{user.name}</h2>
              <div className="space-y-2 text-neutral-600 mt-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{user.phone}</span>
                  </div>
                )}
                {user.address && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{user.address}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Big Five Profile */}
          {user.bigFiveProfile && (
            <Card>
              <CardHeader>
                <CardTitle>Perfil de Personalidad</CardTitle>
                <p className="text-neutral-600">Para recomendaciones personalizadas</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-neutral-700">Apertura</span>
                    <span className="text-amber-700">{user.bigFiveProfile.openness}%</span>
                  </div>
                  <Progress value={user.bigFiveProfile.openness} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-neutral-700">Responsabilidad</span>
                    <span className="text-amber-700">{user.bigFiveProfile.conscientiousness}%</span>
                  </div>
                  <Progress value={user.bigFiveProfile.conscientiousness} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-neutral-700">Extroversión</span>
                    <span className="text-amber-700">{user.bigFiveProfile.extraversion}%</span>
                  </div>
                  <Progress value={user.bigFiveProfile.extraversion} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-neutral-700">Amabilidad</span>
                    <span className="text-amber-700">{user.bigFiveProfile.agreeableness}%</span>
                  </div>
                  <Progress value={user.bigFiveProfile.agreeableness} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-neutral-700">Neuroticismo</span>
                    <span className="text-amber-700">{user.bigFiveProfile.neuroticism}%</span>
                  </div>
                  <Progress value={user.bigFiveProfile.neuroticism} className="h-2" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Preferences */}
          {user.preferences && (
            <Card>
              <CardHeader>
                <CardTitle>Preferencias</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-neutral-600 mb-2">Categorías favoritas</p>
                  <div className="flex flex-wrap gap-2">
                    {user.preferences.categories.map((cat) => (
                      <Badge key={cat} className="bg-amber-700">{cat}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-neutral-600 mb-2">Rango de precio</p>
                  <p className="text-amber-900">
                    ${user.preferences.priceRange.min.toLocaleString('es-CL')} - ${user.preferences.priceRange.max.toLocaleString('es-CL')}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="orders" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="orders">Mis Pedidos</TabsTrigger>
              <TabsTrigger value="activity">Actividad</TabsTrigger>
            </TabsList>
            
            <TabsContent value="orders" className="space-y-4">
              <h2 className="text-amber-900 mb-4">Historial de Pedidos</h2>
              
              {user.orders.map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>Pedido #{order.id}</CardTitle>
                        <p className="text-neutral-600">{order.date}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={getStatusColor(order.status)}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1">{order.status}</span>
                        </Badge>
                        {order.blockchainVerified && (
                          <Badge className="bg-green-600">
                            <Shield className="w-3 h-3 mr-1" />
                            Blockchain
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex gap-4">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <p>{item.product.name}</p>
                            <p className="text-neutral-600">Cantidad: {item.quantity}</p>
                          </div>
                          <p className="text-amber-900">
                            ${(item.product.price * item.quantity).toLocaleString('es-CL')}
                          </p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t pt-4 flex justify-between items-center">
                      <div>
                        {order.trackingNumber && (
                          <p className="text-neutral-600">
                            Seguimiento: <span className="text-neutral-900">{order.trackingNumber}</span>
                          </p>
                        )}
                      </div>
                      <p className="text-amber-900">
                        Total: ${order.total.toLocaleString('es-CL')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
            
            <TabsContent value="activity">
              <Card>
                <CardHeader>
                  <CardTitle>Actividad Reciente</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <div className="w-2 h-2 rounded-full bg-amber-700 mt-2" />
                      <div>
                        <p>Pedido entregado</p>
                        <p className="text-neutral-600">15 de Octubre, 2023</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-2 h-2 rounded-full bg-amber-700 mt-2" />
                      <div>
                        <p>Nuevo pedido realizado</p>
                        <p className="text-neutral-600">22 de Octubre, 2023</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-2 h-2 rounded-full bg-amber-700 mt-2" />
                      <div>
                        <p>Cuenta creada</p>
                        <p className="text-neutral-600">01 de Octubre, 2023</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
