import { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Homepage from "./components/Homepage";
import AdminDashboard from "./components/admin/Dashboard";
import Artesanos from "./components/Artesanos";
import AllProducts from "./components/AllProducts";
import Profile from "./components/Profile";
import ProductDetail from "./components/ProductDetail";
import Checkout from "./components/Checkout";
import Traceability from "./components/Traceability";
import SocialManager from "./components/admin/SocialManager";
import ProductEditor from "./components/admin/ProductEditor";
import TraceabilityFlow from "./components/admin/TraceabilityFlow";
import ArtisanDetail from "./components/ArtisanDetail";
import { Menu, X, ShoppingCart, User, Home, Package, Shield, Users } from "lucide-react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(2);
  const location = useLocation();

  const isAdminView = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header - Cliente */}
      {!isAdminView && (
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link to="/" className="flex items-center gap-2">
                  <Package className="w-6 h-6 text-amber-700" />
                  <span className="text-amber-900">Valle Artesanal</span>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-6">
                <Link to="/" className="text-neutral-700 hover:text-amber-700 transition-colors">
                  Catálogo
                </Link>
                <Link to="/products" className="text-neutral-700 hover:text-amber-700 transition-colors">
                  Productos
                </Link>
                <Link to="/artesanos" className="text-neutral-700 hover:text-amber-700 transition-colors">
                  Artesanos
                </Link>
                <Link to="/traceability" className="text-neutral-700 hover:text-amber-700 transition-colors flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Trazabilidad
                </Link>
              </nav>

              <div className="hidden md:flex items-center gap-4">
                <Link to="/profile" className="text-neutral-700 hover:text-amber-700">
                  <User className="w-5 h-5" />
                </Link>
                <Link 
                  to="/checkout"
                  className="relative text-neutral-700 hover:text-amber-700"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t">
                <nav className="flex flex-col gap-4">
                  <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-left text-neutral-700">
                    Catálogo
                  </Link>
                  <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="text-left text-neutral-700">
                    Productos
                  </Link>
                  <Link to="/artesanos" onClick={() => setMobileMenuOpen(false)} className="text-left text-neutral-700">
                    Artesanos
                  </Link>
                  <Link to="/traceability" onClick={() => setMobileMenuOpen(false)} className="text-left text-neutral-700 flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    Trazabilidad
                  </Link>
                  <Link to="/checkout" onClick={() => setMobileMenuOpen(false)} className="text-left text-neutral-700 flex items-center gap-1">
                    <ShoppingCart className="w-4 h-4" />
                    Carrito ({cartCount})
                  </Link>
                </nav>
              </div>
            )}
          </div>
        </header>
      )}

      {/* Header - Admin */}
      {isAdminView && (
        <header className="bg-neutral-900 text-white sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <Package className="w-6 h-6 text-amber-500" />
                <span>Panel de Administración</span>
              </div>
              <nav className="flex items-center gap-4">
                <Link
                  to="/admin"
                  className={`flex items-center gap-2 px-3 py-2 rounded ${location.pathname === "/admin" ? "bg-neutral-800" : ""}`}
                >
                  <Home className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link
                  to="/admin/social"
                  className={`flex items-center gap-2 px-3 py-2 rounded ${location.pathname === "/admin/social" ? "bg-neutral-800" : ""}`}
                >
                  <Users className="w-4 h-4" />
                  Social Commerce
                </Link>
                <Link
                  to="/"
                  className="ml-4 text-amber-500 hover:text-amber-400"
                >
                  Ver Tienda
                </Link>
              </nav>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/artesanos" element={<Artesanos />} />
          <Route path="/artesanos/:id" element={<ArtisanDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/traceability" element={<Traceability />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/social" element={<SocialManager />} />
          <Route path="/admin/product-editor" element={<ProductEditor />} />
          <Route path="/admin/traceability-flow" element={<TraceabilityFlow />} />
        </Routes>
      </main>

      {/* Footer - Cliente */}
      {!isAdminView && (
        <footer className="bg-neutral-900 text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-6 h-6 text-amber-500" />
                  <span>Valle Artesanal</span>
                </div>
                <p className="text-neutral-400">
                  Historias hechas a mano en el Valle
                </p>
              </div>
              <div>
                <h3 className="mb-4">Comprar</h3>
                <ul className="space-y-2 text-neutral-400">
                  <li><Link to="/">Catálogo</Link></li>
                  <li><Link to="/artesanos">Artesanos</Link></li>
                  <li><Link to="/traceability">Trazabilidad</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4">Ayuda</h3>
                <ul className="space-y-2 text-neutral-400">
                  <li><a href="#">Envíos</a></li>
                  <li><a href="#">Devoluciones</a></li>
                  <li><a href="#">FAQ</a></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4">Legal</h3>
                <ul className="space-y-2 text-neutral-400">
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Derecho a Retracto (Ley N°19.496)</a></li>
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Política de Privacidad (Ley N°19.628)</a></li>
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Protección Datos Personales (Ley N°21.719)</a></li>
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Términos y Condiciones</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-neutral-800 mt-8 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="text-neutral-400">
                  <p className="mb-2">Transparencia de Costos - Ley N°19.496</p>
                  <p>Todos los precios incluyen IVA (19%). Los costos de envío se calculan según la región y se muestran antes del pago.</p>
                </div>
                <div className="text-right text-neutral-400">
                  <p>© {new Date().getFullYear()} Valle Artesanal. Todos los derechos reservados.</p>
                  <p className="mt-2">Comprometidos con la transparencia y protección del consumidor</p>
                </div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
