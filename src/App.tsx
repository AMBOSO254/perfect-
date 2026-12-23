import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import {
  CartItem,
  OpportunitySectionId,
  ProductCategory,
  SuccessStory,
  SupplementProduct,
  ViewType,
} from './types/wellness';
import { FloatingShapes } from './components/FloatingShapes';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { StoreView } from './components/StoreView';
import { ProgramView } from './components/ProgramView';
import { BusinessOpportunityView } from './components/BusinessOpportunityView';
import { StoryAdminDashboard } from './components/StoryAdminDashboard';
import { RecipesView } from './components/RecipesView';
import { AboutView } from './components/AboutView';
import { SitemapView } from './components/SitemapView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { Footer } from './components/Footer';
import { loadStories } from './utils/storyStorage';
import { SUPPLEMENT_PRODUCTS } from './data/products';
import {
  applyPageSeo,
  normalizePathname,
  resolveRouteFromLocation,
  VIEW_PATHS,
} from './utils/seo';

const CART_STORAGE_KEY = 'wellness_miss_g_cart_v1';

export default function App() {
  const [initialRoute] = useState(() => {
    if (typeof window === 'undefined') {
      return { view: 'home' as ViewType, opportunitySection: 'explore' as OpportunitySectionId };
    }
    return resolveRouteFromLocation(window.location.pathname, window.location.hash);
  });

  const [currentView, setCurrentView] = useState<ViewType>(initialRoute.view);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [activeProduct, setActiveProduct] = useState<SupplementProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastProduct, setToastProduct] = useState<string | null>(null);
  const [stories, setStories] = useState<SuccessStory[]>(() => loadStories());
  const [opportunitySection, setOpportunitySection] = useState<OpportunitySectionId>(
    initialRoute.opportunitySection ?? 'explore'
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as CartItem[];
      return parsed.map((item) => {
        const latest = SUPPLEMENT_PRODUCTS.find((p) => p.id === item.product.id);
        return latest ? { ...item, product: latest } : item;
      });
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastProduct) return;
    const timer = window.setTimeout(() => setToastProduct(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastProduct]);

  useEffect(() => {
    applyPageSeo(currentView);
  }, [currentView]);

  useEffect(() => {
    // Normalize legacy public hash links (e.g. /#products -> /products) while keeping private #/admin accessible
    const route = resolveRouteFromLocation(window.location.pathname, window.location.hash);
    if (route.view !== 'story-admin' && window.location.hash && !window.location.hash.startsWith('#opp-')) {
      const targetPath = VIEW_PATHS[route.view];
      if (normalizePathname(window.location.pathname) !== targetPath || window.location.hash !== '#') {
        const keepSectionHash =
          route.view === 'opportunity' &&
          route.opportunitySection &&
          route.opportunitySection !== 'explore'
            ? `#${route.opportunitySection}`
            : '';
        window.history.replaceState({ view: route.view }, '', `${targetPath}${keepSectionHash}`);
      }
    }

    const syncFromLocation = () => {
      const next = resolveRouteFromLocation(window.location.pathname, window.location.hash);
      setCurrentView(next.view);
      if (next.view === 'opportunity') {
        setOpportunitySection(next.opportunitySection ?? 'explore');
        if (!next.opportunitySection || next.opportunitySection === 'explore') {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const pushCleanPath = (view: ViewType) => {
    const targetPath = VIEW_PATHS[view];
    if (normalizePathname(window.location.pathname) !== targetPath || window.location.hash) {
      window.history.pushState({ view }, '', targetPath);
    }
  };

  const handleNavigate = (view: ViewType, category: ProductCategory = 'All') => {
    pushCleanPath(view);
    setCurrentView(view);
    if (view === 'products') {
      setSelectedCategory(category);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenOpportunity = (section: OpportunitySectionId = 'explore') => {
    pushCleanPath('opportunity');
    setOpportunitySection(section);
    setCurrentView('opportunity');
    if (section === 'explore') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else if (currentView === 'opportunity') {
      const el = document.getElementById(`opp-${section}`);
      if (el) {
        const yOffset = -112;
        const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  const handleAddToCart = (product: SupplementProduct, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    if (openDrawer) {
      setActiveProduct(null);
      setIsCartOpen(true);
    } else {
      setToastProduct(product.name);
    }
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8EE] text-[#0D4F2C] relative">
      <FloatingShapes />

      <Navbar
        currentView={currentView}
        selectedCategory={selectedCategory}
        cartCount={totalCartItems}
        onNavigate={handleNavigate}
        onOpenOpportunity={handleOpenOpportunity}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' && <HomeView onNavigate={handleNavigate} />}

        {currentView === 'products' && (
          <StoreView
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onViewProduct={setActiveProduct}
            onAddToCart={(product) => handleAddToCart(product, false)}
          />
        )}

        {(currentView === 'meditation' ||
          currentView === 'nutrition' ||
          currentView === 'business') && (
          <ProgramView programKey={currentView} onNavigate={handleNavigate} />
        )}

        {currentView === 'opportunity' && (
          <BusinessOpportunityView
            stories={stories}
            initialSection={opportunitySection}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'story-admin' && (
          <StoryAdminDashboard
            stories={stories}
            onStoriesChange={setStories}
            onBackToOpportunity={() => handleOpenOpportunity('stories')}
          />
        )}

        {currentView === 'recipes' && (
          <RecipesView
            onViewProduct={setActiveProduct}
            onAddToCart={(product) => handleAddToCart(product, false)}
          />
        )}

        {currentView === 'about' && <AboutView onNavigate={handleNavigate} />}

        {currentView === 'sitemap' && (
          <SitemapView
            onNavigate={handleNavigate}
            onOpenOpportunity={handleOpenOpportunity}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenOpportunity={handleOpenOpportunity}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCartAndOpenDrawer={(product) => handleAddToCart(product, true)}
      />

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onGoToStore={() => handleNavigate('products', 'All')}
      />

      {/* Toast Notification with Quick View Cart */}
      {toastProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-6 z-50 rounded-2xl bg-[#0D4F2C] text-white px-4 py-3 shadow-2xl border border-[#A2D824]/30 flex items-center gap-3 max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#A2D824] shrink-0" />
          <span className="text-xs font-medium">
            Added &ldquo;{toastProduct}&rdquo; to cart!
          </span>
          <button
            type="button"
            onClick={() => {
              setToastProduct(null);
              setIsCartOpen(true);
            }}
            className="rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-3 py-1 text-[11px] font-bold whitespace-nowrap cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Sticky Mobile Bottom-Left Cart Pill */}
      {totalCartItems > 0 && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="sm:hidden fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#E3007B] text-white px-4 py-3 text-xs font-bold shadow-xl cursor-pointer"
          aria-label="Open wellness cart"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Bag</span>
          <span className="rounded-full bg-white text-[#E3007B] font-mono text-[11px] font-extrabold px-2 py-0.5 tabular-nums">
            {totalCartItems}
          </span>
        </button>
      )}

      {/* Floating WhatsApp Support Widget */}
      <WhatsAppWidget />
    </div>
  );
}
