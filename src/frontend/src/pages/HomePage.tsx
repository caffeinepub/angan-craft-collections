import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { BRAND_COPY } from '../lib/copy';
import MotionReveal from '../components/brand/MotionReveal';
import ResponsiveImage from '../components/media/ResponsiveImage';
import { useShopifyProducts } from '../hooks/useShopifyProducts';
import ProductCard from '../components/products/ProductCard';
import { Input } from '../components/ui/input';
import { useState } from 'react';
import TrustValueBlocks from '../components/common/TrustValueBlocks';
import { Check } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { data: featuredProducts, isLoading: featuredLoading } = useShopifyProducts({ sortKey: 'CREATED_AT' });
  const { data: trendingProducts, isLoading: trendingLoading } = useShopifyProducts({ collection: 'trending' });
  const { data: bestSellers, isLoading: bestSellersLoading } = useShopifyProducts({ collection: 'best-sellers' });
  const { data: newArrivals, isLoading: newArrivalsLoading } = useShopifyProducts({ collection: 'new-arrivals' });
  const { data: royalCollection, isLoading: royalLoading } = useShopifyProducts({ collection: 'royal' });
  const { data: modernLuxury, isLoading: modernLoading } = useShopifyProducts({ collection: 'modern-luxury' });
  const { data: premium7d, isLoading: premium7dLoading } = useShopifyProducts({ collection: 'premium-7d' });
  
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const collections = [
    {
      id: '3d',
      title: BRAND_COPY.collections['3d'].title,
      subtitle: BRAND_COPY.collections['3d'].subtitle,
      image: '/assets/generated/collection-3d.dim_1200x1200.png',
    },
    {
      id: '5d',
      title: BRAND_COPY.collections['5d'].title,
      subtitle: BRAND_COPY.collections['5d'].subtitle,
      image: '/assets/generated/collection-5d.dim_1200x1200.png',
    },
    {
      id: '7d',
      title: BRAND_COPY.collections['7d'].title,
      subtitle: BRAND_COPY.collections['7d'].subtitle,
      image: '/assets/generated/collection-7d.dim_1200x1200.png',
    },
  ];

  const shopLooks = [
    { image: '/assets/generated/shop-look-1.dim_2000x1400.png', title: 'Modern Elegance' },
    { image: '/assets/generated/shop-look-2.dim_2000x1400.png', title: 'Timeless Comfort' },
  ];

  const testimonials = [
    {
      image: '/assets/generated/testimonial-2.dim_800x800.png',
      quote: 'The quality is exceptional. Every detail speaks of luxury and care.',
      name: 'Priya Sharma',
    },
    {
      image: '/assets/generated/testimonial-3.dim_800x800.png',
      quote: 'Transformed our bedroom into a sanctuary. Absolutely worth it.',
      name: 'Rahul Mehta',
    },
    {
      image: '/assets/generated/testimonial-2.dim_800x800.png',
      quote: 'Elegant designs that elevate the entire room. Highly recommend.',
      name: 'Ananya Desai',
    },
  ];

  const instagramImages = [
    '/assets/generated/instagram-1.dim_1200x1200.png',
    '/assets/generated/instagram-2.dim_1200x1200.png',
    '/assets/generated/instagram-3.dim_1200x1200.png',
    '/assets/generated/instagram-4.dim_1200x1200.png',
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setEmail('');
    setTimeout(() => setNewsletterStatus('idle'), 3000);
  };

  const renderProductSection = (
    title: string,
    products: any[] | undefined,
    isLoading: boolean,
    collectionHandle: string
  ) => (
    <MotionReveal>
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-medium">{title}</h2>
          <Button
            variant="outline"
            onClick={() => navigate({ to: '/collection/$handle', params: { handle: collectionHandle } })}
          >
            View All
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-64 bg-muted animate-pulse rounded-sm" />)
            : products?.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </section>
    </MotionReveal>
  );

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <ResponsiveImage
            src="/assets/generated/hero-bedroom.dim_2400x1400.png"
            alt="Luxury bedroom sanctuary"
            aspectRatio="16/9"
            priority
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />
        </div>
        <div className="relative z-10 text-center text-white px-4 animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium mb-4 tracking-tight">
            {BRAND_COPY.hero.headline}
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light">
            {BRAND_COPY.hero.subtext}
          </p>
          <Button
            size="lg"
            onClick={() => navigate({ to: '/products' })}
            className="bg-background text-foreground hover:bg-background/90 px-8 py-6 text-base"
          >
            {BRAND_COPY.hero.cta}
          </Button>
        </div>
      </section>

      {/* About Section */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">About Us</h2>
          <p className="text-lg md:text-xl leading-relaxed font-light text-muted-foreground">
            {BRAND_COPY.about.intro}
          </p>
        </section>
      </MotionReveal>

      {/* Collections Section */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <Link
                key={collection.id}
                to="/collection/$handle"
                params={{ handle: collection.id }}
                className="group hover-lift"
              >
                <div className="hover-zoom rounded-sm overflow-hidden mb-4">
                  <ResponsiveImage
                    src={collection.image}
                    alt={collection.title}
                    aspectRatio="1/1"
                  />
                </div>
                <h3 className="text-xl font-serif font-medium mb-1 group-hover:text-accent transition-luxury-fast">
                  {collection.title}
                </h3>
                <p className="text-sm text-muted-foreground">{collection.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* Trust Bar */}
      <MotionReveal>
        <section className="bg-muted/30 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <TrustValueBlocks />
          </div>
        </section>
      </MotionReveal>

      {/* Trending Now */}
      {renderProductSection(
        BRAND_COPY.collections.trending.title,
        trendingProducts,
        trendingLoading,
        'trending'
      )}

      {/* Best Sellers */}
      {renderProductSection(
        BRAND_COPY.collections['best-sellers'].title,
        bestSellers,
        bestSellersLoading,
        'best-sellers'
      )}

      {/* New Arrivals */}
      {renderProductSection(
        BRAND_COPY.collections['new-arrivals'].title,
        newArrivals,
        newArrivalsLoading,
        'new-arrivals'
      )}

      {/* Royal Collection */}
      {renderProductSection(
        BRAND_COPY.collections.royal.title,
        royalCollection,
        royalLoading,
        'royal'
      )}

      {/* Modern Luxury Collection */}
      {renderProductSection(
        BRAND_COPY.collections['modern-luxury'].title,
        modernLuxury,
        modernLoading,
        'modern-luxury'
      )}

      {/* Premium 7D Series */}
      {renderProductSection(
        BRAND_COPY.collections['premium-7d'].title,
        premium7d,
        premium7dLoading,
        'premium-7d'
      )}

      {/* Shop The Look */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-center mb-12">
            {BRAND_COPY.shopTheLook.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {shopLooks.map((look, index) => (
              <div key={index} className="group">
                <div className="hover-zoom rounded-sm overflow-hidden mb-4">
                  <ResponsiveImage
                    src={look.image}
                    alt={look.title}
                    aspectRatio="3/2"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/products' })}
                  className="w-full"
                >
                  {BRAND_COPY.shopTheLook.cta}
                </Button>
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* Why Choose Us */}
      <MotionReveal>
        <section className="bg-muted/20 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-12">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BRAND_COPY.whyChooseUs.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-left">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <p className="text-lg font-light">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Signature Collection Banner */}
      <MotionReveal>
        <section className="relative py-24 my-20">
          <div className="absolute inset-0 bg-accent/10" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-xs tracking-widest uppercase text-accent mb-4">
              {BRAND_COPY.signature.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">
              {BRAND_COPY.signature.headline}
            </h2>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: '/products' })}
            >
              Explore Collection
            </Button>
          </div>
        </section>
      </MotionReveal>

      {/* Testimonials */}
      <MotionReveal>
        <section className="bg-muted/20 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-center mb-12">
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-background p-8 rounded-sm">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div className="flex text-accent">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-4 italic">"{testimonial.quote}"</p>
                  <p className="text-sm font-medium">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Instagram Section */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-center mb-4">
            Follow Us on Instagram
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            See how our customers style their spaces
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramImages.map((image, index) => (
              <div key={index} className="hover-zoom rounded-sm overflow-hidden aspect-square">
                <ResponsiveImage
                  src={image}
                  alt={`Instagram post ${index + 1}`}
                  aspectRatio="1/1"
                />
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* Newsletter */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">
            {BRAND_COPY.newsletter.headline}
          </h2>
          <p className="text-muted-foreground mb-8">{BRAND_COPY.newsletter.offer}</p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder={BRAND_COPY.newsletter.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">{BRAND_COPY.newsletter.cta}</Button>
          </form>
          {newsletterStatus === 'success' && (
            <p className="text-sm text-accent mt-4">{BRAND_COPY.newsletter.success}</p>
          )}
          {newsletterStatus === 'error' && (
            <p className="text-sm text-destructive mt-4">{BRAND_COPY.newsletter.error}</p>
          )}
        </section>
      </MotionReveal>
    </div>
  );
}
