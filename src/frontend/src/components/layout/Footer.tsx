import { Link } from '@tanstack/react-router';
import { Heart } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { BRAND_COPY } from '../../lib/copy';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'angan-craft');

  const footerLinks = {
    shop: [
      { label: 'All Products', path: '/products' },
      { label: '3D Bedsheets', path: '/collection/3d' },
      { label: '5D Bedsheets', path: '/collection/5d' },
      { label: '7D Bedsheets', path: '/collection/7d' },
      { label: 'Pillow Covers', path: '/collection/pillow-covers' },
      { label: 'New Arrivals', path: '/collection/new-arrivals' },
      { label: 'Best Sellers', path: '/collection/best-sellers' },
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
    support: [
      { label: 'FAQ', path: '/contact' },
      { label: 'Shipping & Returns', path: '/contact' },
      { label: 'Privacy Policy', path: '/contact' },
    ],
  };

  const socialLinks = [
    { icon: SiFacebook, label: 'Facebook', href: '#' },
    { icon: SiInstagram, label: 'Instagram', href: '#' },
    { icon: SiX, label: 'X', href: '#' },
  ];

  return (
    <footer className="bg-foreground text-background mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-medium mb-4">{BRAND_COPY.name}</h3>
            <p className="text-sm text-background/70 mb-4">{BRAND_COPY.supportingLine}</p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-background/70 hover:text-background transition-luxury-fast"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-background/70 hover:text-background transition-luxury-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-background/70 hover:text-background transition-luxury-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-background/70 hover:text-background transition-luxury-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-background/70">{BRAND_COPY.footer.copyright}</p>
          <p className="text-sm text-background/70 flex items-center gap-2">
            {BRAND_COPY.footer.attribution}{' '}
            <Heart className="w-4 h-4 text-accent fill-accent" />{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background transition-luxury-fast"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
