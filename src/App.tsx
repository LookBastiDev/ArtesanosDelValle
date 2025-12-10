import { useState } from "react";
import Layout from "./components/Layout";
import Homepage from "./components/Homepage";
import AllProducts from "./components/AllProducts";
import ProductDetail from "./components/ProductDetail";
import Artesanos from "./components/Artesanos";
import ArtisanDetail from "./components/ArtisanDetail";
import Profile from "./components/Profile";
import Checkout from "./components/Checkout";
import Traceability from "./components/Traceability";
import AdminDashboard from "./components/admin/Dashboard";
import SocialManager from "./components/admin/SocialManager";
import ProductEditor from "./components/admin/ProductEditor";
import TraceabilityFlow from "./components/admin/TraceabilityFlow";
import { initialCart } from "./data/user";
import { Button } from "./components/ui/button";
import { Home, Package, Users, Shield, User, ShoppingCart, Menu, X } from "lucide-react";

type View = 
  | "home" 
  | "products"
  | "product-detail" 
  | "artesanos"
  | "artisan-detail"
  | "profile"
  | "checkout" 
  | "admin" 
  | "traceability" 
  | "social-manager"
  | "product-editor"
  | "traceability-flow";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("admin");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(initialCart.reduce((sum, item) => sum + item.quantity, 0));

  const navigateTo = (view: string, id?: number) => {
    window.scrollTo(0, 0);
    if (id !== undefined) {
      setSelectedId(id);
    }
    setCurrentView(view as View);
  };

  const isAdminView = currentView === "admin" || currentView === "social-manager" || currentView === "product-editor" || currentView === "traceability-flow";

  const renderView = () => {
    switch (currentView) {
      case "home":
        return <Homepage onViewProduct={(id) => navigateTo("product-detail", id)} />;
      case "products":
        return <AllProducts onNavigate={navigateTo} />;
      case "product-detail":
        return <ProductDetail id={selectedId} onViewTraceability={() => navigateTo("traceability")} />;
      case "artesanos":
        return <Artesanos onNavigate={navigateTo} />;
      case "artisan-detail":
        return <ArtisanDetail id={selectedId} onNavigate={navigateTo} />;
      case "profile":
        return <Profile />;
      case "checkout":
        return <Checkout />;
      case "admin":
        return <AdminDashboard />;
      case "traceability":
        return <Traceability onBack={() => navigateTo("product-detail")} />;
      case "social-manager":
        return <SocialManager />;
      case "product-editor":
        return <ProductEditor />;
      case "traceability-flow":
        return <TraceabilityFlow />;
      default:
        return <Homepage onViewProduct={(id) => navigateTo("product-detail", id)} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header - Cliente */}
      {!isAdminView && (
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <button onClick={() => setCurrentView("home")} className="flex items-center gap-2">
                  <Package className="w-6 h-6 text-amber-700" />
                  <span className="text-amber-900">Artesanías del Valle</span>
                </button>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-6">
                <button onClick={() => setCurrentView("home")} className="text-neutral-700 hover:text-amber-700 transition-colors">
                  Catálogo
                </button>
                <button onClick={() => setCurrentView("products")} className="text-neutral-700 hover:text-amber-700 transition-colors">
                  Productos
                </button>
                <button onClick={() => setCurrentView("artesanos")} className="text-neutral-700 hover:text-amber-700 transition-colors">
                  Artesanos
                </button>
                <button onClick={() => setCurrentView("traceability")} className="text-neutral-700 hover:text-amber-700 transition-colors flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Trazabilidad
                </button>
              </nav>

              <div className="hidden md:flex items-center gap-4">
                <button 
                  onClick={() => setCurrentView("profile")}
                  className="text-neutral-700 hover:text-amber-700"
                >
                  <User className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setCurrentView("checkout")}
                  className="relative text-neutral-700 hover:text-amber-700"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-600 text-white rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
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
                  <button onClick={() => { setCurrentView("home"); setMobileMenuOpen(false); }} className="text-left text-neutral-700">
                    Catálogo
                  </button>
                  <button onClick={() => { setCurrentView("products"); setMobileMenuOpen(false); }} className="text-left text-neutral-700">
                    Productos
                  </button>
                  <button onClick={() => { setCurrentView("artesanos"); setMobileMenuOpen(false); }} className="text-left text-neutral-700">
                    Artesanos
                  </button>
                  <button onClick={() => { setCurrentView("traceability"); setMobileMenuOpen(false); }} className="text-left text-neutral-700 flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    Trazabilidad
                  </button>
                  <button onClick={() => { setCurrentView("checkout"); setMobileMenuOpen(false); }} className="text-left text-neutral-700 flex items-center gap-1">
                    <ShoppingCart className="w-4 h-4" />
                    Carrito ({cartCount})
                  </button>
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
                <button 
                  onClick={() => setCurrentView("admin")}
                  className={`flex items-center gap-2 px-3 py-2 rounded ${currentView === "admin" ? "bg-neutral-800" : ""}`}
                >
                  <Home className="w-4 h-4" />
                  Dashboard
                </button>
                <button 
                  onClick={() => setCurrentView("social-manager")}
                  className={`flex items-center gap-2 px-3 py-2 rounded ${currentView === "social-manager" ? "bg-neutral-800" : ""}`}
                >
                  <Users className="w-4 h-4" />
                  Social Commerce
                </button>
                <button 
                  onClick={() => setCurrentView("home")}
                  className="ml-4 text-amber-500 hover:text-amber-400"
                >
                  Ver Tienda
                </button>
              </nav>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main>
        {renderView()}
      </main>

      {/* Footer - Cliente */}
      {!isAdminView && (
        <footer className="bg-neutral-900 text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-6 h-6 text-amber-500" />
                  <span>Artesanías del Valle</span>
                </div>
                <p className="text-neutral-400">
                  Historias hechas a mano en el Valle
                </p>
              </div>
              <div>
                <h3 className="mb-4">Comprar</h3>
                <ul className="space-y-2 text-neutral-400">
                  <li><button onClick={() => setCurrentView("home")}>Catálogo</button></li>
                  <li><button onClick={() => setCurrentView("artesanos")}>Artesanos</button></li>
                  <li><button onClick={() => setCurrentView("traceability")}>Trazabilidad</button></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4">Ayuda</h3>
                <ul className="space-y-2 text-neutral-400">
                  <li><button>Envíos</button></li>
                  <li><button>Devoluciones</button></li>
                  <li><button>FAQ</button></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4">Legal</h3>
                <ul className="space-y-2 text-neutral-400">
                  <li><button className="hover:text-amber-500 transition-colors">Derecho a Retracto (Ley N°19.496)</button></li>
                  <li><button className="hover:text-amber-500 transition-colors">Política de Privacidad (Ley N°19.628)</button></li>
                  <li><button className="hover:text-amber-500 transition-colors">Protección Datos Personales (Ley N°21.719)</button></li>
                  <li><button className="hover:text-amber-500 transition-colors">Términos y Condiciones</button></li>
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
                  <p>© 2025 Artesanías del Valle. Todos los derechos reservados.</p>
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