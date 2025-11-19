import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { 
  Save, 
  X, 
  Upload, 
  User, 
  Tag, 
  DollarSign, 
  Package,
  Shield,
  Brain,
  Heart,
  Sparkles,
  Users,
  Target
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProductEditor() {
  const [selectedArtisan, setSelectedArtisan] = useState("");
  const [selectedBigFive, setSelectedBigFive] = useState({
    apertura: false,
    responsabilidad: false,
    extroversion: false,
    amabilidad: false,
    neuroticismo: false
  });

  // Pool de Artesanos disponibles
  const artisansPool = [
    {
      id: "1",
      name: "María González",
      specialty: "Cerámica Tradicional",
      location: "Pomaire",
      experience: "25 años",
      bio: "Artesana de cuarta generación especializada en cerámica tradicional chilena con técnicas ancestrales transmitidas de generación en generación.",
      videoUrl: "https://example.com/maria-proceso.mp4",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
    },
    {
      id: "2",
      name: "Pedro Levican",
      specialty: "Textiles Mapuche",
      location: "Temuco",
      experience: "18 años",
      bio: "Maestro textilero mapuche que preserva las técnicas ancestrales de tejido en telar tradicional.",
      videoUrl: "https://example.com/pedro-proceso.mp4",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
    },
    {
      id: "3",
      name: "Carolina Rojas",
      specialty: "Alfarería Natural",
      location: "Quinchamalí",
      experience: "15 años",
      bio: "Especialista en técnicas de alfarería con greda natural y acabados tradicionales.",
      videoUrl: "https://example.com/carolina-proceso.mp4",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"
    }
  ];

  const bigFiveTraits = [
    {
      id: "apertura",
      name: "Apertura a la Experiencia",
      description: "Para clientes creativos, curiosos y amantes de lo único",
      icon: Sparkles,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      id: "responsabilidad",
      name: "Responsabilidad",
      description: "Para clientes que valoran calidad, garantía y confiabilidad",
      icon: Shield,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      id: "extroversion",
      name: "Extroversión",
      description: "Para productos sociales, llamativos y compartibles",
      icon: Users,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      id: "amabilidad",
      name: "Amabilidad",
      description: "Para productos con historia humana, artesanos y comunidad",
      icon: Heart,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200"
    },
    {
      id: "neuroticismo",
      name: "Estabilidad Emocional (inv.)",
      description: "Para productos que transmiten calma, paz y armonía",
      icon: Brain,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    }
  ];

  const selectedArtisanData = artisansPool.find(a => a.id === selectedArtisan);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-neutral-900 mb-2">Crear / Editar Producto</h1>
            <p className="text-neutral-600">Gestión completa con asignación de artesano y segmentación ML</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <Save className="w-4 h-4 mr-2" />
              Guardar Producto
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Información Básica
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="productName">Nombre del Producto *</Label>
                  <Input 
                    id="productName" 
                    placeholder="Ej: Jarrón Artesanal Terracota Premium"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Descripción *</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe el producto, materiales, técnicas utilizadas..."
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Categoría *</Label>
                    <select 
                      id="category"
                      className="w-full h-10 px-3 rounded-md border border-neutral-200 bg-white"
                    >
                      <option value="">Seleccionar...</option>
                      <option value="ceramica">Cerámica</option>
                      <option value="textiles">Textiles</option>
                      <option value="cesteria">Cestería</option>
                      <option value="madera">Madera</option>
                      <option value="otros">Otros</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="sku">SKU</Label>
                    <Input 
                      id="sku" 
                      placeholder="VLA-2025-001"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="price">Precio (CLP) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-500" />
                      <Input 
                        id="price" 
                        type="number"
                        placeholder="45000"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="stockFisico">Stock Físico *</Label>
                    <Input 
                      id="stockFisico" 
                      type="number"
                      placeholder="5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="stockDigital">Stock Digital</Label>
                    <Input 
                      id="stockDigital" 
                      type="number"
                      placeholder="999"
                      defaultValue="999"
                    />
                  </div>
                </div>

                <div>
                  <Label>Imágenes del Producto</Label>
                  <div className="mt-2 border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center hover:border-amber-400 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                    <p className="text-neutral-600 mb-2">Arrastra imágenes aquí o haz clic para seleccionar</p>
                    <p className="text-neutral-500">PNG, JPG hasta 10MB</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Artisan Assignment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Asignación de Artesano (Pool)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Seleccionar Artesano *</Label>
                    <select 
                      value={selectedArtisan}
                      onChange={(e) => setSelectedArtisan(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-neutral-200 bg-white mt-2"
                    >
                      <option value="">Seleccionar artesano del pool...</option>
                      {artisansPool.map((artisan) => (
                        <option key={artisan.id} value={artisan.id}>
                          {artisan.name} - {artisan.specialty} ({artisan.location})
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedArtisanData && (
                    <Card className="bg-amber-50 border-amber-200">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-16 h-16 rounded-full overflow-hidden bg-neutral-200 flex-shrink-0">
                            <img 
                              src={selectedArtisanData.avatar} 
                              alt={selectedArtisanData.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-amber-900 mb-1">{selectedArtisanData.name}</h4>
                            <p className="text-amber-700 mb-2">{selectedArtisanData.specialty}</p>
                            <div className="flex gap-2 mb-3">
                              <Badge variant="secondary">{selectedArtisanData.location}</Badge>
                              <Badge variant="secondary">{selectedArtisanData.experience}</Badge>
                            </div>
                            <p className="text-amber-800 mb-3">{selectedArtisanData.bio}</p>
                            <div className="flex gap-2">
                              <Link to={`/profile`}>
                                <Button size="sm" variant="outline" className="border-amber-600 text-amber-700">
                                  Ver Perfil Completo
                                </Button>
                              </Link>
                              <Button size="sm" variant="outline" className="border-amber-600 text-amber-700">
                                Ver Video del Proceso
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <p className="text-neutral-600">
                    El perfil del artesano aparecerá en la página del producto, incluyendo su biografía y video del proceso creativo.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Big Five ML Segmentation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Segmentación ML - Big Five Personality
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 mb-6">
                  Selecciona los rasgos de personalidad que mejor representan a los clientes objetivo de este producto. 
                  Esto alimenta el motor de recomendaciones basado en ML.
                </p>

                <div className="space-y-4">
                  {bigFiveTraits.map((trait) => {
                    const Icon = trait.icon;
                    return (
                      <Card 
                        key={trait.id}
                        className={`cursor-pointer transition-all ${
                          selectedBigFive[trait.id as keyof typeof selectedBigFive]
                            ? `${trait.bgColor} ${trait.borderColor} border-2`
                            : "border hover:border-neutral-300"
                        }`}
                        onClick={() => setSelectedBigFive({
                          ...selectedBigFive,
                          [trait.id]: !selectedBigFive[trait.id as keyof typeof selectedBigFive]
                        })}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                              <Checkbox 
                                checked={selectedBigFive[trait.id as keyof typeof selectedBigFive]}
                                onCheckedChange={() => setSelectedBigFive({
                                  ...selectedBigFive,
                                  [trait.id]: !selectedBigFive[trait.id as keyof typeof selectedBigFive]
                                })}
                              />
                            </div>
                            <Icon className={`w-8 h-8 ${trait.color} flex-shrink-0`} />
                            <div className="flex-1">
                              <h4 className="text-neutral-900 mb-1">{trait.name}</h4>
                              <p className="text-neutral-600">{trait.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Target className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <h4 className="text-blue-900 mb-1">¿Cómo funciona?</h4>
                      <p className="text-blue-700">
                        Los productos con tags similares se recomendarán a usuarios que han mostrado interés en esos rasgos. 
                        Por ejemplo, productos marcados como "Apertura" aparecerán en el carrusel "Para Exploradores Creativos".
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Blockchain Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  Certificación Blockchain
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 mb-3">
                    Al guardar, se generará automáticamente:
                  </p>
                  <ul className="space-y-2 text-green-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Hash único de producto</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Certificado blockchain</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span>QR code para pieza física</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Registro en ledger seguro</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <Label>ID Blockchain (auto-generado)</Label>
                  <code className="block mt-2 p-3 bg-neutral-100 rounded text-xs break-all text-neutral-600">
                    Se generará al guardar...
                  </code>
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card>
              <CardHeader>
                <CardTitle>Estado del Producto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="status">Estado</Label>
                  <select 
                    id="status"
                    className="w-full h-10 px-3 rounded-md border border-neutral-200 bg-white mt-2"
                  >
                    <option value="draft">Borrador</option>
                    <option value="active">Activo</option>
                    <option value="archived">Archivado</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox id="featured" />
                  <Label htmlFor="featured" className="cursor-pointer">
                    Producto Destacado
                  </Label>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox id="newProduct" />
                  <Label htmlFor="newProduct" className="cursor-pointer">
                    Marcar como Nuevo
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Estadísticas Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Vistas</span>
                  <span className="text-neutral-900">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">En carritos</span>
                  <span className="text-neutral-900">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Ventas</span>
                  <span className="text-neutral-900">0</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
