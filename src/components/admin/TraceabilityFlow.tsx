import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Database, 
  Package, 
  Shield, 
  QrCode, 
  Smartphone,
  Server,
  ArrowRight,
  ArrowDown,
  CheckCircle,
  Link as LinkIcon
} from "lucide-react";

export default function TraceabilityFlow() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-neutral-900">Flujo de Trazabilidad Blockchain</h1>
          </div>
          <p className="text-neutral-600 max-w-3xl mx-auto">
            Diagrama explicativo de la integración del backend con la certificación física
          </p>
        </div>

        {/* Flow Diagram */}
        <div className="space-y-8">
          {/* Step 1: Product Creation */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Card className="flex-1 border-2 border-amber-200 bg-amber-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-6 h-6 text-amber-700" />
                  <span>Paso 1: Creación del Producto</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-amber-900 mb-1">Panel Medusa.js Admin</div>
                      <p className="text-amber-800">
                        El administrador crea el producto completando: nombre, descripción, precio, 
                        stock físico/digital, imágenes, asignación de artesano y segmentación Big Five ML.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-amber-200">
                    <code className="text-xs text-amber-900">
                      Product ID: PRD-2025-001385<br/>
                      Artisan: María González<br/>
                      Stock Físico: 5 unidades
                    </code>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="hidden md:block">
              <ArrowRight className="w-8 h-8 text-neutral-400" />
            </div>
            <div className="md:hidden">
              <ArrowDown className="w-8 h-8 text-neutral-400" />
            </div>

            {/* Architecture Note */}
            <Card className="flex-1 border-2 border-neutral-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Server className="w-5 h-5 text-neutral-600" />
                  <span className="text-neutral-900">Backend Medusa.js</span>
                </div>
                <p className="text-neutral-600">
                  El backend recibe los datos del producto y prepara la generación del certificado blockchain.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Step 2: Hash Generation */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Card className="flex-1 border-2 border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-700" />
                  <span>Paso 2: Generación de Hash Único</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-green-900 mb-1">Algoritmo Criptográfico</div>
                      <p className="text-green-800">
                        El sistema genera un ID Hash único utilizando SHA-256 basado en: 
                        ID del producto + timestamp + datos del artesano + características únicas.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-green-200">
                    <code className="text-xs text-green-900 break-all">
                      Hash Blockchain:<br/>
                      0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385
                    </code>
                  </div>
                  <div className="flex items-start gap-2">
                    <Database className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-green-900 mb-1">Almacenamiento Seguro</div>
                      <p className="text-green-800">
                        El hash se almacena en el ledger seguro simulando blockchain (base de datos encriptada con registro inmutable).
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="hidden md:block">
              <ArrowRight className="w-8 h-8 text-neutral-400" />
            </div>
            <div className="md:hidden">
              <ArrowDown className="w-8 h-8 text-neutral-400" />
            </div>

            {/* Architecture Note */}
            <Card className="flex-1 border-2 border-neutral-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <LinkIcon className="w-5 h-5 text-neutral-600" />
                  <span className="text-neutral-900">Blockchain Network</span>
                </div>
                <p className="text-neutral-600 mb-2">
                  Registro en blockchain (Ethereum simulado) para inmutabilidad.
                </p>
                <Badge variant="secondary">Bloque #15847392</Badge>
              </CardContent>
            </Card>
          </div>

          {/* Step 3: QR Generation */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Card className="flex-1 border-2 border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-6 h-6 text-blue-700" />
                  <span>Paso 3: Generación de QR Físico</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-blue-900 mb-1">QR Code Backend</div>
                      <p className="text-blue-800">
                        El backend genera un código QR que contiene la URL de verificación + Hash del producto.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 bg-neutral-900 rounded flex items-center justify-center">
                        <QrCode className="w-16 h-16 text-white" />
                      </div>
                      <div className="flex-1">
                        <code className="text-xs text-blue-900 break-all">
                          URL: valleartesanal.cl/verify/0x7f9fade...
                        </code>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-blue-900 mb-1">Impresión Física</div>
                      <p className="text-blue-800">
                        El QR se imprime y se adhiere físicamente a la pieza artesanal antes del envío al cliente.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="hidden md:block">
              <ArrowRight className="w-8 h-8 text-neutral-400" />
            </div>
            <div className="md:hidden">
              <ArrowDown className="w-8 h-8 text-neutral-400" />
            </div>

            {/* Architecture Note */}
            <Card className="flex-1 border-2 border-neutral-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-neutral-600" />
                  <span className="text-neutral-900">Pieza Física</span>
                </div>
                <p className="text-neutral-600">
                  El producto físico incluye el QR adherido para verificación futura.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Step 4: Client Scan */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Card className="flex-1 border-2 border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-6 h-6 text-purple-700" />
                  <span>Paso 4: Cliente Escanea QR</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-purple-900 mb-1">Escaneo del QR</div>
                      <p className="text-purple-800">
                        El cliente recibe la pieza y escanea el código QR con su smartphone.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-purple-200">
                    <p className="text-purple-900">
                      📱 Escáner redirige a: valleartesanal.cl/verify/0x7f9fade...
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-purple-900 mb-1">Consulta al Sistema</div>
                      <p className="text-purple-800">
                        El navegador realiza una petición al backend con el Hash del QR.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="hidden md:block">
              <ArrowRight className="w-8 h-8 text-neutral-400" />
            </div>
            <div className="md:hidden">
              <ArrowDown className="w-8 h-8 text-neutral-400" />
            </div>

            {/* Architecture Note */}
            <Card className="flex-1 border-2 border-neutral-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Server className="w-5 h-5 text-neutral-600" />
                  <span className="text-neutral-900">API Backend</span>
                </div>
                <p className="text-neutral-600">
                  El backend busca el Hash en el ledger blockchain y recupera todos los datos de certificación.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Step 5: Display Certification */}
          <div className="flex flex-col items-center">
            <Card className="w-full max-w-4xl border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-700" />
                  <span>Paso 5: Mostrar Página de Certificación</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-green-900 mb-1">Frontend - Página de Trazabilidad</div>
                      <p className="text-green-800">
                        El sistema muestra la página completa de certificación con:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg border border-green-200">
                      <div className="text-green-900 mb-2">✓ Información del Producto</div>
                      <ul className="text-green-800 space-y-1">
                        <li>• Nombre y descripción</li>
                        <li>• Imágenes del producto</li>
                        <li>• Precio y categoría</li>
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-green-200">
                      <div className="text-green-900 mb-2">✓ Datos Blockchain</div>
                      <ul className="text-green-800 space-y-1">
                        <li>• Hash único del producto</li>
                        <li>• Número de bloque</li>
                        <li>• Timestamp de creación</li>
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-green-200">
                      <div className="text-green-900 mb-2">✓ Información del Artesano</div>
                      <ul className="text-green-800 space-y-1">
                        <li>• Nombre y ubicación</li>
                        <li>• Biografía completa</li>
                        <li>• Video del proceso creativo</li>
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-green-200">
                      <div className="text-green-900 mb-2">✓ Timeline de Trazabilidad</div>
                      <ul className="text-green-800 space-y-1">
                        <li>• Creación del producto</li>
                        <li>• Certificación inicial</li>
                        <li>• Control de calidad</li>
                        <li>• Transferencias de propiedad</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-green-100 border-2 border-green-300 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-6 h-6 text-green-700" />
                      <div className="text-green-900">✓ Autenticidad Verificada</div>
                    </div>
                    <p className="text-green-800">
                      El cliente puede confiar en que su pieza es auténtica, hecha por el artesano indicado, 
                      y tiene un registro permanente e inmutable en blockchain.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Technical Architecture Summary */}
        <div className="mt-12">
          <Card className="border-2 border-neutral-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-6 h-6 text-neutral-700" />
                Arquitectura Técnica - Resumen
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-neutral-900 mb-3">Backend (Medusa.js)</h3>
                  <ul className="space-y-2 text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>API RESTful para gestión de productos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Generación de hash SHA-256</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Conexión con blockchain (simulado)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Generación de QR codes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Integración con SII</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-neutral-900 mb-3">Frontend (React)</h3>
                  <ul className="space-y-2 text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Página de verificación pública</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Timeline de trazabilidad</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Visualización de certificados</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Panel de administración</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-neutral-900 mb-3">Blockchain (Simulado)</h3>
                  <ul className="space-y-2 text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>Ledger inmutable de productos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>Registro de transferencias</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>Timestamp de eventos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>Verificación criptográfica</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-neutral-100 rounded-lg">
                <h4 className="text-neutral-900 mb-2">Nota de Implementación</h4>
                <p className="text-neutral-600">
                  Este flujo simula un sistema blockchain real. En producción, se integraría con Ethereum, Polygon u otra red blockchain 
                  para garantizar la verdadera inmutabilidad y descentralización de los registros. El sistema actual utiliza una base de datos 
                  encriptada con registro de auditoría para simular las propiedades de blockchain.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
