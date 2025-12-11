import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { ShoppingCart, Truck, Store, CreditCard, Shield, CheckCircle, ChevronRight, Lock } from "lucide-react";
import { useState } from "react";
import { supabase } from '../supabase';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<"webpay" | "mercadopago" | "transfer">("webpay");

  const cartItems = [
    {
      id: 1,
      name: "Jarrón Artesanal Terracota",
      artisan: "María González",
      price: 45000,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      name: "Textil Mapuche Tradicional",
      artisan: "Pedro Levican",
      price: 68000,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1760727467662-5f0943d196a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMHRleHRpbGVzJTIwYXJ0aXNhbnxlbnwxfHx8fDE3NjM0ODgzODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = deliveryMethod === "delivery" ? 5000 : 0;
  const iva = Math.round(subtotal * 0.19); // IVA 19%
  const total = subtotal + shipping;
  const handlePayment = async () => {
  try {
    // 1. Guardar la orden en Supabase
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          customer_email: "cliente@ejemplo.com", // Puedes sacarlo de un input state
          total_amount: 118000, // Tu variable 'total'
          items: cartItems, // Tu variable de items del carrito
          status: 'paid'
        }
      ]);

    if (error) throw error;

    // 2. Mostrar éxito
    alert("¡Pedido guardado en la base de datos exitosamente!");
    // Aquí podrías redirigir al Home o mostrar un mensaje bonito
    
  } catch (error) {
    alert("Error al procesar el pedido");
    console.error(error);
  }
};

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-4">Información de Contacto</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="tu@email.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" type="tel" placeholder="+56 9 1234 5678" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-neutral-900 mb-4">Método de Entrega</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    deliveryMethod === "delivery"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Truck className="w-6 h-6 text-amber-600 mt-1" />
                    <div>
                      <div className="text-neutral-900 mb-1">Envío a Domicilio</div>
                      <div className="text-neutral-600 mb-2">3-5 días hábiles</div>
                      <div className="text-amber-700">$5.000</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    deliveryMethod === "pickup"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Store className="w-6 h-6 text-amber-600 mt-1" />
                    <div>
                      <div className="text-neutral-900 mb-1">Retiro en Tienda</div>
                      <div className="text-neutral-600 mb-2">Click & Collect</div>
                      <div className="text-green-700">Gratis</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {deliveryMethod === "delivery" && (
              <div>
                <h2 className="text-neutral-900 mb-4">Dirección de Envío</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Dirección</Label>
                    <Input id="address" placeholder="Calle, Número" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">Ciudad</Label>
                      <Input id="city" placeholder="Santiago" />
                    </div>
                    <div>
                      <Label htmlFor="region">Región</Label>
                      <Input id="region" placeholder="Metropolitana" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="instructions">Instrucciones de entrega (opcional)</Label>
                    <Input id="instructions" placeholder="Ej: Dejar con portería" />
                  </div>
                </div>
              </div>
            )}

            {deliveryMethod === "pickup" && (
              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Store className="w-5 h-5 text-amber-700 mt-1" />
                    <div>
                      <h3 className="text-amber-900 mb-2">Punto de Retiro</h3>
                      <p className="text-amber-800 mb-1">Artesanías del Valle - Tienda Principal</p>
                      <p className="text-amber-700">Av. Providencia 1234, Santiago</p>
                      <p className="text-amber-700">Lunes a Viernes: 10:00 - 19:00</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Button 
              onClick={() => setStep(2)} 
              className="w-full bg-amber-600 hover:bg-amber-700"
              size="lg"
            >
              Continuar al Pago
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-4">Método de Pago</h2>
              <div className="space-y-3">
                <button
                  onClick={() => setPaymentMethod("webpay")}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    paymentMethod === "webpay"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-amber-600" />
                      <div>
                        <div className="text-neutral-900">Webpay Plus</div>
                        <div className="text-neutral-600">Tarjetas de crédito y débito</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary">Visa</Badge>
                      <Badge variant="secondary">MC</Badge>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod("mercadopago")}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    paymentMethod === "mercadopago"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-amber-600" />
                      <div>
                        <div className="text-neutral-900">Mercado Pago</div>
                        <div className="text-neutral-600">Paga con tu cuenta</div>
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod("transfer")}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    paymentMethod === "transfer"
                      ? "border-amber-600 bg-amber-50"
                      : "border-neutral-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-amber-600" />
                    <div>
                      <div className="text-neutral-900">Transferencia Bancaria</div>
                      <div className="text-neutral-600">Confirmación en 24-48 hrs</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Security Badges */}
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <h3 className="text-green-900 mb-2">Pago Seguro</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="secondary" className="bg-white">
                        <Lock className="w-3 h-3 mr-1" />
                        SSL 256-bit
                      </Badge>
                      <Badge variant="secondary" className="bg-white">PCI-DSS</Badge>
                      <Badge variant="secondary" className="bg-white">Verificado</Badge>
                    </div>
                    <p className="text-green-700">
                      Tus datos están protegidos con la más alta tecnología de encriptación
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button 
                onClick={() => setStep(1)} 
                variant="outline"
                className="flex-1"
                size="lg"
              >
                Volver
              </Button>
              <Button 
                onClick={() => setStep(3)} 
                className="flex-1 bg-amber-600 hover:bg-amber-700"
                size="lg"
              >
                Revisar Pedido
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-4">Resumen del Pedido</h2>
              
              {/* Order Items */}
              <Card className="mb-4">
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-neutral-900">{item.name}</h3>
                          <p className="text-neutral-600">por {item.artisan}</p>
                          <p className="text-neutral-700">Cantidad: {item.quantity}</p>
                        </div>
                        <div className="text-amber-700">
                          ${item.price.toLocaleString("es-CL")}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Info */}
              <Card className="mb-4">
                <CardContent className="p-4">
                  <h3 className="text-neutral-900 mb-3">Información de Entrega</h3>
                  <div className="space-y-2 text-neutral-600">
                    <div className="flex items-center gap-2">
                      {deliveryMethod === "delivery" ? (
                        <>
                          <Truck className="w-4 h-4 text-amber-600" />
                          <span>Envío a Domicilio (3-5 días hábiles)</span>
                        </>
                      ) : (
                        <>
                          <Store className="w-4 h-4 text-amber-600" />
                          <span>Retiro en Tienda - Click & Collect</span>
                        </>
                      )}
                    </div>
                    {deliveryMethod === "delivery" && (
                      <p className="ml-6">Av. Providencia 1234, Santiago, Metropolitana</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Info */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="text-neutral-900 mb-3">Método de Pago</h3>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <CreditCard className="w-4 h-4 text-amber-600" />
                    <span>
                      {paymentMethod === "webpay" && "Webpay Plus"}
                      {paymentMethod === "mercadopago" && "Mercado Pago"}
                      {paymentMethod === "transfer" && "Transferencia Bancaria"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={() => setStep(2)} 
                variant="outline"
                className="flex-1"
                size="lg"
              >
                Volver
              </Button>
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                size="lg"
                onClick={handlePayment}
              >
                <Lock className="w-4 h-4 mr-2" />
                Confirmar y Pagar
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4 mb-8">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step >= stepNum
                      ? "bg-amber-600 text-white"
                      : "bg-neutral-200 text-neutral-500"
                  }`}
                >
                  {step > stepNum ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    stepNum
                  )}
                </div>
                {stepNum < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      step > stepNum ? "bg-amber-600" : "bg-neutral-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-16 text-center">
            <div>
              <div className={`${step >= 1 ? "text-amber-700" : "text-neutral-500"}`}>
                Entrega
              </div>
            </div>
            <div>
              <div className={`${step >= 2 ? "text-amber-700" : "text-neutral-500"}`}>
                Pago
              </div>
            </div>
            <div>
              <div className={`${step >= 3 ? "text-amber-700" : "text-neutral-500"}`}>
                Confirmación
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6 md:p-8">
                {renderStepContent()}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Resumen
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-neutral-900 truncate">{item.name}</h4>
                          <p className="text-neutral-600">Cant: {item.quantity}</p>
                        </div>
                        <div className="text-neutral-900">
                          ${item.price.toLocaleString("es-CL")}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-neutral-600">
                      <span>Subtotal</span>
                      <span>${subtotal.toLocaleString("es-CL")}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>Envío</span>
                      <span>
                        {shipping === 0 ? (
                          <span className="text-green-600">Gratis</span>
                        ) : (
                          `$${shipping.toLocaleString("es-CL")}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>IVA (19%)</span>
                      <span>${iva.toLocaleString("es-CL")}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between">
                      <span className="text-neutral-900">Total</span>
                      <span className="text-amber-700">${total.toLocaleString("es-CL")}</span>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-neutral-600">
                      <Shield className="w-4 h-4 text-green-600" />
                      <span>Compra 100% segura</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Productos verificados</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600">
                      <Truck className="w-4 h-4 text-amber-600" />
                      <span>Envío asegurado</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}