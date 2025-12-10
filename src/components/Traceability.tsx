import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Shield, 
  CheckCircle, 
  ArrowLeft, 
  Calendar,
  MapPin,
  User,
  Package,
  Clock,
  Link as LinkIcon,
  Download,
  Share2
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TraceabilityProps {
  onBack: () => void;
}

export default function Traceability({ onBack }: TraceabilityProps) {
  const product = {
    name: "Jarrón Artesanal Terracota Premium",
    image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    blockchainId: "0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385",
    transactionHash: "0xb5c8bd9430b6cc87596a2c8c0dbb8a5d4c0e1c4f9d3f2e1a8b7c6d5e4f3g2h1i0",
    blockNumber: "15847392",
    timestamp: "2025-11-15 14:32:18",
    verified: true
  };

  const artisan = {
    name: "María González",
    location: "Pomaire, Valle Central",
    experience: "25 años",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4"
  };

  const timeline = [
    {
      id: 1,
      title: "Creación del Producto",
      description: "Pieza creada por María González en su taller de Pomaire",
      date: "2025-11-10 09:00:00",
      location: "Pomaire, Chile",
      blockHash: "0xa1b2c3d4e5f6...",
      status: "completed",
      icon: Package
    },
    {
      id: 2,
      title: "Certificación Inicial",
      description: "Producto registrado en blockchain con hash único",
      date: "2025-11-10 10:30:00",
      location: "Red Ethereum",
      blockHash: "0xb2c3d4e5f6g7...",
      status: "completed",
      icon: Shield
    },
    {
      id: 3,
      title: "Control de Calidad",
      description: "Inspección y validación de autenticidad completada",
      date: "2025-11-12 14:00:00",
      location: "Centro de Validación",
      blockHash: "0xc3d4e5f6g7h8...",
      status: "completed",
      icon: CheckCircle
    },
    {
      id: 4,
      title: "Ingreso a Inventario",
      description: "Producto disponible para venta en la plataforma",
      date: "2025-11-15 14:32:18",
      location: "Artesanías del Valle",
      blockHash: "0xd4e5f6g7h8i9...",
      status: "completed",
      icon: CheckCircle
    },
    {
      id: 5,
      title: "Primera Venta",
      description: "Transferencia de propiedad registrada",
      date: "Pendiente",
      location: "-",
      blockHash: "-",
      status: "pending",
      icon: Clock
    }
  ];

  const certificationDetails = {
    authenticityScore: 100,
    verificationMethod: "Blockchain Ethereum",
    certificateNumber: "VLA-2025-001385",
    issuedBy: "Artesanías del Valle",
    validUntil: "Permanente"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button onClick={onBack} variant="ghost" className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al Producto
        </Button>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-green-600" />
            <h1 className="text-neutral-900">Certificado de Autenticidad</h1>
          </div>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Esta pieza está certificada con tecnología blockchain. Verifica su autenticidad y trazabilidad completa.
          </p>
        </div>

        {/* Verification Banner */}
        <Card className="mb-8 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-green-900 mb-2">✓ Autenticidad Verificada</h2>
                <p className="text-green-800 mb-4">
                  Este producto ha sido certificado y registrado en blockchain. Toda la información de trazabilidad está verificada y es inmutable.
                </p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-600 hover:text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Descargar Certificado
                  </Button>
                  <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-600 hover:text-white">
                    <Share2 className="w-4 h-4 mr-2" />
                    Compartir
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Product Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Información del Producto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-square rounded-lg overflow-hidden bg-neutral-100">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-neutral-900 mb-2">{product.name}</h3>
                  <Badge className="bg-green-600 mb-4">Verificado</Badge>
                </div>
                
                <div className="space-y-3 pt-4 border-t">
                  <div>
                    <div className="text-neutral-600 mb-1">Certificado N°</div>
                    <div className="text-neutral-900">{certificationDetails.certificateNumber}</div>
                  </div>
                  <div>
                    <div className="text-neutral-600 mb-1">Autenticidad</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-neutral-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: `${certificationDetails.authenticityScore}%` }}></div>
                      </div>
                      <span className="text-green-700">{certificationDetails.authenticityScore}%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-neutral-600 mb-1">Método de Verificación</div>
                    <div className="text-neutral-900">{certificationDetails.verificationMethod}</div>
                  </div>
                  <div>
                    <div className="text-neutral-600 mb-1">Validez</div>
                    <div className="text-neutral-900">{certificationDetails.validUntil}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Blockchain Details */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LinkIcon className="w-5 h-5 text-green-600" />
                  Información Blockchain
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-neutral-600 mb-2">Hash Único del Producto</div>
                    <code className="block bg-neutral-100 p-3 rounded-lg text-xs break-all text-neutral-900">
                      {product.blockchainId}
                    </code>
                  </div>
                  <div>
                    <div className="text-neutral-600 mb-2">Hash de Transacción</div>
                    <code className="block bg-neutral-100 p-3 rounded-lg text-xs break-all text-neutral-900">
                      {product.transactionHash}
                    </code>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-neutral-600 mb-2">Número de Bloque</div>
                    <div className="text-neutral-900">{product.blockNumber}</div>
                  </div>
                  <div>
                    <div className="text-neutral-600 mb-2">Timestamp</div>
                    <div className="text-neutral-900">{product.timestamp}</div>
                  </div>
                  <div>
                    <div className="text-neutral-600 mb-2">Estado</div>
                    <Badge className="bg-green-600">Confirmado</Badge>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <div className="flex items-start gap-3">
                    <LinkIcon className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <h4 className="text-blue-900 mb-1">Ver en Explorador de Blockchain</h4>
                      <p className="text-blue-700 mb-3">
                        Puedes verificar esta transacción directamente en el explorador público de Ethereum
                      </p>
                      <Button variant="outline" size="sm" className="border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white">
                        Abrir en Etherscan
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Artisan Info */}
            <Card>
              <CardHeader>
                <CardTitle>Información del Artesano</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4 mb-6">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={artisan.avatar} alt={artisan.name} />
                    <AvatarFallback>MG</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-neutral-900 mb-1">{artisan.name}</h3>
                    <div className="flex items-center gap-2 text-neutral-600 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span>{artisan.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600">
                      <User className="w-4 h-4" />
                      <span>{artisan.experience} de experiencia</span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="text-neutral-600 mb-2">Wallet Address</div>
                  <code className="block bg-neutral-100 p-3 rounded-lg text-xs break-all text-neutral-900">
                    {artisan.walletAddress}
                  </code>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Cadena de Trazabilidad (Timeline Blockchain)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-neutral-200 md:left-1/2"></div>

              <div className="space-y-8">
                {timeline.map((event, index) => {
                  const Icon = event.icon;
                  const isLeft = index % 2 === 0;

                  return (
                    <div key={event.id} className={`relative flex items-center ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
                      {/* Timeline Dot */}
                      <div className="absolute left-6 md:left-1/2 w-12 h-12 -ml-6 flex items-center justify-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                          event.status === "completed" 
                            ? "bg-green-600" 
                            : "bg-neutral-300"
                        }`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className={`ml-20 md:ml-0 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"} md:w-1/2`}>
                        <Card className={event.status === "completed" ? "border-green-200 bg-green-50" : ""}>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                              {event.status === "completed" ? (
                                <Badge className="bg-green-600">Completado</Badge>
                              ) : (
                                <Badge variant="secondary">Pendiente</Badge>
                              )}
                            </div>
                            <h3 className="text-neutral-900 mb-2">{event.title}</h3>
                            <p className="text-neutral-600 mb-3">{event.description}</p>
                            <div className="space-y-1 text-neutral-600">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>{event.date}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{event.location}</span>
                              </div>
                              {event.blockHash !== "-" && (
                                <div className="flex items-center gap-2">
                                  <LinkIcon className="w-4 h-4" />
                                  <code className="text-xs">{event.blockHash}</code>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-neutral-600 mb-4">
            Este certificado es válido permanentemente y puede ser verificado en cualquier momento a través de la blockchain.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="outline">
              <Shield className="w-4 h-4 mr-2" />
              Más sobre Blockchain
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Descargar PDF
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}