import MotionReveal from '../components/brand/MotionReveal';
import ResponsiveImage from '../components/media/ResponsiveImage';

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-medium mb-6">Our Story</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          At Angan Craft Collections, we believe your bedroom is a sanctuary.
        </p>
      </section>

      {/* Our Vision */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <ResponsiveImage
                src="/assets/generated/shop-look-1.dim_2000x1400.png"
                alt="Our vision"
                aspectRatio="4/3"
                className="rounded-sm"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-medium">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                We envision a world where every bedroom tells a story of elegance and comfort. Our mission
                is to transform ordinary spaces into extraordinary sanctuaries through thoughtfully designed
                bedwear that combines artistry with functionality.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each piece in our collection is carefully curated to reflect timeless sophistication,
                ensuring that your personal space becomes a true reflection of refined living.
              </p>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Our Craftsmanship */}
      <MotionReveal>
        <section className="bg-muted/20 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 order-2 lg:order-1">
                <h2 className="text-3xl md:text-4xl font-serif font-medium">Our Craftsmanship</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Every design begins with a vision of perfection. Our artisans employ advanced 3D, 5D,
                  and 7D printing techniques to create depth, texture, and visual richness that elevates
                  traditional bedwear into works of art.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We source only premium fabrics that meet our exacting standards for softness, durability,
                  and fade resistance. The result is bedwear that not only looks beautiful but feels
                  luxurious night after night.
                </p>
              </div>
              <div className="order-1 lg:order-2">
                <ResponsiveImage
                  src="/assets/generated/fabric-texture.dim_2400x1600.png"
                  alt="Our craftsmanship"
                  aspectRatio="4/3"
                  className="rounded-sm"
                />
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Our Commitment */}
      <MotionReveal>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <ResponsiveImage
                src="/assets/generated/shop-look-2.dim_2000x1400.png"
                alt="Our commitment"
                aspectRatio="4/3"
                className="rounded-sm"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-medium">Our Commitment to Quality</h2>
              <p className="text-muted-foreground leading-relaxed">
                Quality is not just a promise—it's our foundation. We stand behind every product with
                rigorous quality control processes that ensure each piece meets our luxury standards
                before it reaches your home.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From the initial design concept to the final stitch, we maintain unwavering attention
                to detail. Our commitment extends beyond the product to include exceptional customer
                service and a seamless shopping experience.
              </p>
            </div>
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}
