import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  ShoppingCart, 
  DollarSign, 
  Package,
  AlertCircle,
  CheckCircle,
  Clock,
  Shield,
  FileText,
  Wifi,
  WifiOff,
  RefreshCw
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";

export default function AdminDashboard() {
  // Mock data for KPIs
  const kpis = [
    {
      name: "Ventas Totales",
      value: "$4,850,000",
      change: "+12.5%",
      trend: "up",
      status: "success",
      icon: DollarSign
    },
    {
      name: "Conversión",
      value: "3.8%",
      change: "+0.5%",
      trend: "up",
      status: "success",
      icon: TrendingUp
    },
    {
      name: "Pedidos Activos",
      value: "127",
      change: "-5",
      trend: "down",
      status: "warning",
      icon: ShoppingCart
    },
    {
      name: "Artesanos Activos",
      value: "42",
      change: "+3",
      trend: "up",
      status: "success",
      icon: Users
    },
    {
      name: "Productos Certificados",
      value: "98.5%",
      change: "+1.2%",
      trend: "up",
      status: "success",
      icon: Shield
    }
  ];

  const salesData = [
    { month: "Ene", ventas: 320000, pedidos: 45 },
    { month: "Feb", ventas: 380000, pedidos: 52 },
    { month: "Mar", ventas: 420000, pedidos: 61 },
    { month: "Abr", ventas: 450000, pedidos: 58 },
    { month: "May", ventas: 510000, pedidos: 72 },
    { month: "Jun", ventas: 485000, pedidos: 68 }
  ];

  const categoryData = [
    { name: "Cerámica", value: 45, color: "#d97706" },
    { name: "Textiles", value: 30, color: "#059669" },
    { name: "Cestería", value: 15, color: "#dc2626" },
    { name: "Otros", value: 10, color: "#6366f1" }
  ];

  const inventory = [
    {
      id: 1,
      name: "Jarrón Artesanal Terracota",
      artisan: "María González",
      category: "Cerámica",
      stockFisico: 5,
      stockDigital: 999,
      blockchainId: "0x7f9fade...11a91385",
      status: "verified",
      price: 45000
    },
    {
      id: 2,
      name: "Textil Mapuche Tradicional",
      artisan: "Pedro Levican",
      category: "Textiles",
      stockFisico: 3,
      stockDigital: 999,
      blockchainId: "0x8a1bcef...22b92486",
      status: "verified",
      price: 68000
    },
    {
      id: 3,
      name: "Cuenco de Greda Natural",
      artisan: "Carolina Rojas",
      category: "Cerámica",
      stockFisico: 8,
      stockDigital: 999,
      blockchainId: "0x9b2cdfg...33c93587",
      status: "verified",
      price: 32000
    },
    {
      id: 4,
      name: "Canasta Tejida a Mano",
      artisan: "Rosa Navarro",
      category: "Cestería",
      stockFisico: 2,
      stockDigital: 999,
      blockchainId: "0xac3degh...44d94688",
      status: "pending",
      price: 28000
    },
    {
      id: 5,
      name: "Set de Platos Certificados",
      artisan: "Taller Valle Verde",
      category: "Cerámica",
      stockFisico: 4,
      stockDigital: 999,
      blockchainId: "0xbd4efhi...55e95789",
      status: "verified",
      price: 85000
    }
  ];

  const recentOrders = [
    {
      id: "#ORD-1234",
      customer: "Juan Pérez",
      product: "Jarrón Artesanal",
      amount: 45000,
      status: "completed",
      date: "2025-11-18"
    },
    {
      id: "#ORD-1235",
      customer: "María Silva",
      product: "Textil Mapuche",
      amount: 68000,
      status: "processing",
      date: "2025-11-18"
    },
    {
      id: "#ORD-1236",
      customer: "Carlos Muñoz",
      product: "Set de Platos",
      amount: 85000,
      status: "pending",
      date: "2025-11-17"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-500";
      case "warning":
        return "bg-yellow-500";
      case "danger":
        return "bg-red-500";
      default:
        return "bg-neutral-500";
    }
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-neutral-100 text-neutral-800";
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-neutral-900 mb-2">Dashboard de Gestión</h1>
          <p className="text-neutral-600">Panel de control e indicadores clave de rendimiento</p>
        </div>

        {/* KPI Cards - Velocímetro Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card key={index} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getStatusColor(kpi.status)} bg-opacity-10`}>
                      <Icon className={`w-6 h-6 ${getStatusColor(kpi.status).replace("bg-", "text-")}`} />
                    </div>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(kpi.status)}`}></div>
                  </div>
                  <div className="mb-2">
                    <div className="text-neutral-600 mb-1">{kpi.name}</div>
                    <div className="text-neutral-900">{kpi.value}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {kpi.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {kpi.change}
                    </span>
                    <span className="text-neutral-500">vs mes anterior</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Sales Trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Tendencia de Ventas</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="ventas" 
                    stroke="#d97706" 
                    strokeWidth={2}
                    name="Ventas (CLP)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Distribución por Categoría</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="inventory" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="inventory">Inventario</TabsTrigger>
            <TabsTrigger value="orders">Pedidos Recientes</TabsTrigger>
          </TabsList>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Gestión de Inventario</span>
                  <Button size="sm" className="bg-amber-600 hover:bg-amber-700" onClick={() => alert('Navegando a la página de agregar producto...')}>
                    <Package className="w-4 h-4 mr-2" />
                    Agregar Producto
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 text-neutral-700">Producto</th>
                        <th className="text-left p-3 text-neutral-700">Artesano</th>
                        <th className="text-left p-3 text-neutral-700">Categoría</th>
                        <th className="text-center p-3 text-neutral-700">Stock Físico</th>
                        <th className="text-center p-3 text-neutral-700">Stock Digital</th>
                        <th className="text-left p-3 text-neutral-700">Blockchain ID</th>
                        <th className="text-center p-3 text-neutral-700">Estado</th>
                        <th className="text-right p-3 text-neutral-700">Precio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventory.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-neutral-50">
                          <td className="p-3">
                            <div className="text-neutral-900">{item.name}</div>
                          </td>
                          <td className="p-3 text-neutral-600">{item.artisan}</td>
                          <td className="p-3">
                            <Badge variant="outline">{item.category}</Badge>
                          </td>
                          <td className="p-3 text-center">
                            <span className={`${item.stockFisico < 5 ? "text-red-600" : "text-neutral-900"}`}>
                              {item.stockFisico}
                            </span>
                          </td>
                          <td className="p-3 text-center text-neutral-600">{item.stockDigital}</td>
                          <td className="p-3">
                            <code className="text-xs bg-neutral-100 px-2 py-1 rounded text-neutral-700">
                              {item.blockchainId}
                            </code>
                          </td>
                          <td className="p-3 text-center">
                            {item.status === "verified" ? (
                              <Badge className="bg-green-600">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Verificado
                              </Badge>
                            ) : (
                              <Badge variant="secondary">
                                <Clock className="w-3 h-3 mr-1" />
                                Pendiente
                              </Badge>
                            )}
                          </td>
                          <td className="p-3 text-right text-amber-700">
                            ${item.price.toLocaleString("es-CL")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Inventory Alert */}
                <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="text-yellow-900 mb-1">Alerta de Stock Bajo</h4>
                      <p className="text-yellow-800">
                        2 productos con stock físico inferior a 5 unidades. Se recomienda contactar a los artesanos.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Pedidos Recientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-neutral-50">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-neutral-900">{order.id}</span>
                          <Badge className={getOrderStatusColor(order.status)}>
                            {order.status === "completed" && "Completado"}
                            {order.status === "processing" && "Procesando"}
                            {order.status === "pending" && "Pendiente"}
                          </Badge>
                        </div>
                        <div className="text-neutral-600">
                          {order.customer} • {order.product}
                        </div>
                        <div className="text-neutral-500">{order.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-amber-700 mb-2">
                          ${order.amount.toLocaleString("es-CL")}
                        </div>
                        <Button variant="outline" size="sm" onClick={() => alert(`Mostrando detalles para la orden ${order.id}...`)}>Ver Detalles</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Performance Alert System */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div>
                  <div className="text-green-900">Sistema Operativo</div>
                  <div className="text-green-700">Todos los sistemas funcionando correctamente</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <div>
                  <div className="text-yellow-900">Stock Bajo</div>
                  <div className="text-yellow-700">2 productos requieren atención</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div>
                  <div className="text-blue-900">Blockchain</div>
                  <div className="text-blue-700">98.5% productos certificados</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SII Integration Module */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Módulo de Integración Tributaria - SII
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Connection Status */}
                <div className="lg:col-span-1">
                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-green-900">Estado de Conexión</h3>
                        <Wifi className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                          <span className="text-green-800">Conectado al SII</span>
                        </div>
                        <div className="text-green-700">
                          <div className="mb-1">Última sincronización:</div>
                          <div>18 Nov 2025, 14:32</div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-600 hover:text-white" onClick={() => alert('Iniciando sincronización con el SII...')}>
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Sincronizar Ahora
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Document Stats */}
                <div className="lg:col-span-2">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <FileText className="w-5 h-5 text-blue-600" />
                          <Badge className="bg-blue-600">Mes Actual</Badge>
                        </div>
                        <div className="text-neutral-600 mb-1">Boletas Emitidas</div>
                        <div className="text-neutral-900">127</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <FileText className="w-5 h-5 text-green-600" />
                          <Badge className="bg-green-600">Mes Actual</Badge>
                        </div>
                        <div className="text-neutral-600 mb-1">Facturas Emitidas</div>
                        <div className="text-neutral-900">42</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <Badge variant="secondary">Estado</Badge>
                        </div>
                        <div className="text-neutral-600 mb-1">Documentos Aceptados</div>
                        <div className="text-green-600">165 / 169</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <AlertCircle className="w-5 h-5 text-yellow-600" />
                          <Badge variant="secondary">Pendientes</Badge>
                        </div>
                        <div className="text-neutral-600 mb-1">En Revisión</div>
                        <div className="text-yellow-600">4</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-blue-600 mt-1" />
                      <div className="flex-1">
                        <h4 className="text-blue-900 mb-2">Emisión Automática de Documentos Tributarios</h4>
                        <p className="text-blue-700 mb-3">
                          El sistema genera automáticamente boletas y facturas electrónicas al completarse cada venta, 
                          sincronizándose directamente con el SII según la normativa chilena vigente.
                        </p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white" onClick={() => alert('Abriendo el módulo de documentos tributarios...')}>
                            Ver Documentos
                          </Button>
                          <Button size="sm" variant="outline" className="border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white" onClick={() => alert('Abriendo la configuración de emisión de documentos...')}>
                            Configurar Emisión
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Documents */}
              <div className="mt-6">
                <h4 className="text-neutral-900 mb-4">Documentos Recientes</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-neutral-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-neutral-900">Boleta Electrónica #000127</div>
                        <div className="text-neutral-600">Pedido #ORD-1234 - Juan Pérez</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-green-600">Aceptada</Badge>
                      <span className="text-neutral-600">$45.000</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-neutral-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-neutral-900">Factura Electrónica #000042</div>
                        <div className="text-neutral-600">Pedido #ORD-1235 - María Silva</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">En Proceso</Badge>
                      <span className="text-neutral-600">$68.000</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-neutral-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-neutral-900">Boleta Electrónica #000126</div>
                        <div className="text-neutral-600">Pedido #ORD-1233 - Carlos Muñoz</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-green-600">Aceptada</Badge>
                      <span className="text-neutral-600">$85.000</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}