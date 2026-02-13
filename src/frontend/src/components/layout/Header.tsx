import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { useCart } from '../../hooks/useCart';
import { BRAND_COPY } from '../../lib/copy';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

export default function Header() {
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const shopLinks = [
    { label: '3D Bedsheets', collection: '3d' },
    { label: '5D Bedsheets', collection: '5d' },
    { label: '7D Bedsheets', collection: '7d' },
    { label: 'Pillow Covers', collection: 'pillow-covers' },
    { label: 'New Arrivals', collection: 'new-arrivals' },
    { label: 'Best Sellers', collection: 'best-sellers' },
  ];

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="text-xl sm:text-2xl font-serif font-medium tracking-tight">
              {BRAND_COPY.name}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">
              {BRAND_COPY.tagline}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-light tracking-wide hover:text-accent transition-luxury-fast"
              >
                {link.label}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-sm font-light tracking-wide hover:text-accent transition-luxury-fast flex items-center gap-1">
                  Shop <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  onClick={() => navigate({ to: '/products' })}
                  className="cursor-pointer"
                >
                  All Products
                </DropdownMenuItem>
                {shopLinks.map((link) => (
                  <DropdownMenuItem
                    key={link.collection}
                    onClick={() => navigate({ to: '/collection/$handle', params: { handle: link.collection } })}
                    className="cursor-pointer"
                  >
                    {link.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate({ to: '/cart' })}
              className="relative"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-light tracking-wide hover:text-accent transition-luxury-fast"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Shop</p>
                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-light tracking-wide hover:text-accent transition-luxury-fast block mb-2"
                >
                  All Products
                </Link>
                {shopLinks.map((link) => (
                  <Link
                    key={link.collection}
                    to="/collection/$handle"
                    params={{ handle: link.collection }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-light tracking-wide hover:text-accent transition-luxury-fast block mb-2"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
