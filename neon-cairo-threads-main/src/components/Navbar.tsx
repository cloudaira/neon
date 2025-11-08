import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/cart-store';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

export const Navbar = () => {
  const { getTotalItems, toggleCart } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalItems = getTotalItems();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-accent text-accent-foreground text-center py-2 text-sm font-medium">
        <span className="animate-glow-pulse">SALE</span> SAVE UP TO 30% OFF - On Summer Collection
      </div>

      {/* Main Navigation */}
      <nav className="sticky top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            {/* Logo - Centered on mobile */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0">
              <h1 className="text-2xl md:text-3xl font-bold text-gradient">CAIRO</h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 mx-auto">
              <Link
                to="/shop?category=men"
                className={`text-sm font-medium transition-colors relative ${
                  isActive('/shop') && new URLSearchParams(location.search).get('category') === 'men'
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                MEN COLLECTION
              </Link>
              <Link
                to="/shop?category=women"
                className={`text-sm font-medium transition-colors relative ${
                  isActive('/shop') && new URLSearchParams(location.search).get('category') === 'women'
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                WOMEN COLLECTION
              </Link>
              <Link
                to="/shop?category=limited"
                className={`text-sm font-medium transition-colors relative inline-flex items-center gap-1 ${
                  isActive('/shop') && new URLSearchParams(location.search).get('category') === 'limited'
                    ? 'text-accent'
                    : 'text-foreground hover:text-accent'
                }`}
              >
                <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs rounded-sm font-bold">SALE</span>
                FINAL SALE
              </Link>
              <Link
                to="/about"
                className={`text-sm font-medium transition-colors ${
                  isActive('/about') ? 'text-primary' : 'text-foreground hover:text-primary'
                }`}
              >
                ABOUT
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
              >
                <User className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={toggleCart}
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4 space-y-4 animate-fade-in">
              <div className="px-4">
                <Input 
                  type="search" 
                  placeholder="Search products..." 
                  className="w-full"
                />
              </div>
              <Link
                to="/shop?category=men"
                className="block px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                MEN COLLECTION
              </Link>
              <Link
                to="/shop?category=women"
                className="block px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                WOMEN COLLECTION
              </Link>
              <Link
                to="/shop?category=limited"
                className="block px-4 py-2 text-sm font-medium text-accent hover:text-accent/80 hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs rounded-sm font-bold">SALE</span>
                  FINAL SALE
                </span>
              </Link>
              <Link
                to="/about"
                className="block px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                ABOUT
              </Link>
              <Link
                to="/contact"
                className="block px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                CONTACT
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};
