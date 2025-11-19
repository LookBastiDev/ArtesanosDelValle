
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { user } from "../data/user";
import { Edit, MapPin, Mail, Calendar, LogOut } from "lucide-react";

export default function Profile() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Info Card */}
        <div className="lg:col-span-1">
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-amber-100">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h1 className="text-2xl font-bold text-amber-900">{user.name}</h1>
              
              <div className="text-left mt-6 space-y-3 text-neutral-600">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-700" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-amber-700" />
                  <span>{user.shippingAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-amber-700" />
                  <span>Miembro desde {user.memberSince}</span>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <Button variant="outline" className="w-full">
                  <Edit className="w-4 h-4 mr-2" /> Editar Perfil
                </Button>
                <Button variant="ghost" className="w-full text-red-600 hover:text-red-700">
                  <LogOut className="w-4 h-4 mr-2" /> Salir
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Purchase History */}
        <div className="lg:col-span-2">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-amber-900">Historial de Compras</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {user.orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        <Badge 
                          className={
                            order.status === "Entregado" ? "bg-green-100 text-green-800" : 
                            order.status === "En camino" ? "bg-blue-100 text-blue-800" : 
                            "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">${order.total.toLocaleString('es-CL')}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
