import { ReactNode, useState } from "react";
import { Package, Shield, User, ShoppingCart, Menu, X } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
  onNavigate: (view: string, id?: number) => void;
  cartCount?: number;
}

export default function Layout({ children, onNavigate, cartCount = 0 }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigation = (view: string) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <button 
                onClick={() => handleNavigation('home')} 
                className="flex items-center gap-2"
              >
                <Package className="w-6 h-6 text-amber-700" />
                <span className="text-amber-900">Artesanías del Valle</span>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => handleNavigation('home')} 
                className="text-neutral-700 hover:text-amber-700 transition-colors"
              >
                Catálogo
              </button>
              <button 
                onClick={() => handleNavigation('products')} 
                className="text-neutral-700 hover:text-amber-700 transition-colors"
              >
                Productos
              </button>
              <button 
                onClick={() => handleNavigation('artesanos')} 
                className="text-neutral-700 hover:text-amber-700 transition-colors"
              >
                Artesanos
              </button>
              <button 
                onClick={() => handleNavigation('traceability')} 
                className="text-neutral-700 hover:text-amber-700 transition-colors flex items-center gap-1"
              >
                <Shield className="w-4 h-4" />
                Trazabilidad
              </button>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={() => handleNavigation('profile')}
                className="text-neutral-700 hover:text-amber-700"
              >
                <User className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleNavigation('checkout')}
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
                <button 
                  onClick={() => handleNavigation('home')} 
                  className="text-left text-neutral-700"
                >
                  Catálogo
                </button>
                <button 
                  onClick={() => handleNavigation('products')} 
                  className="text-left text-neutral-700"
                >
                  Productos
                </button>
                <button 
                  onClick={() => handleNavigation('artesanos')} 
                  className="text-left text-neutral-700"
                >
                  Artesanos
                </button>
                <button 
                  onClick={() => handleNavigation('traceability')} 
                  className="text-left text-neutral-700 flex items-center gap-1"
                >
                  <Shield className="w-4 h-4" />
                  Trazabilidad
                </button>
                <button 
                  onClick={() => handleNavigation('profile')} 
                  className="text-left text-neutral-700 flex items-center gap-1"
                >
                  <User className="w-4 h-4" />
                  Mi Perfil
                </button>
                <button 
                  onClick={() => handleNavigation('checkout')} 
                  className="text-left text-neutral-700 flex items-center gap-1"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Carrito ({cartCount})
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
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
                <li>
                  <button 
                    onClick={() => onNavigate('home')}
                    className="hover:text-amber-500 transition-colors"
                  >
                    Catálogo
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('artesanos')}
                    className="hover:text-amber-500 transition-colors"
                  >
                    Artesanos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('traceability')}
                    className="hover:text-amber-500 transition-colors"
                  >
                    Trazabilidad
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Ayuda</h3>
              <ul className="space-y-2 text-neutral-400">
                <li><button className="hover:text-amber-500 transition-colors">Envíos</button></li>
                <li><button className="hover:text-amber-500 transition-colors">Devoluciones</button></li>
                <li><button className="hover:text-amber-500 transition-colors">FAQ</button></li>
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
    </div>
  );
}