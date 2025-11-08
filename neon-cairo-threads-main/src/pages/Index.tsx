import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Cart } from '@/components/Cart';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Zap, Package, Sparkles, ChevronRight, Award } from 'lucide-react';
import heroFashion from '@/assets/hero-fashion.jpg';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const Index = () => {
  const navigate = useNavigate();
  const newArrivals = products.slice(0, 8);
  const limitedDrops = products.filter((p) => p.category === 'limited');
  const menProducts = products.filter((p) => p.category === 'men').slice(0, 8);
  const womenProducts = products.filter((p) => p.category === 'women').slice(0, 8);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Cart />

      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Fashion Hero Background */}
        <div className="absolute inset-0">
          <img 
            src={heroFashion} 
            alt="Cairo Street Fashion" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <div className="space-y-2">
              <p className="text-sm md:text-base font-medium text-primary uppercase tracking-wide">
                COMFY & SOFT COLLECTION
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Street Fashion.
                <br />
                <span className="text-gradient">
                  Cairo Style.
                </span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Designed for your style. Move and express yourself with bold fashion.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="neon"
                size="lg"
                onClick={() => navigate('/shop')}
                className="min-w-40"
              >
                SHOP NOW
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-8 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 mx-auto flex items-center justify-center mb-3">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-sm uppercase">EASY & FAST EXCHANGE</h3>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-accent/10 mx-auto flex items-center justify-center mb-3">
                <Package className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-bold text-sm uppercase">EXCLUSIVE DISCOUNT</h3>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-secondary/10 mx-auto flex items-center justify-center mb-3">
                <Sparkles className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-bold text-sm uppercase">100% SECURE PAYMENT</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Men Winter Collections */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            MEN WINTER <span className="text-gradient">COLLECTIONS</span>
          </h2>
          <p className="text-muted-foreground">Streetwear essentials for the modern Cairo man</p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Link to="/shop?category=men&type=hoodies" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
            <div className="aspect-square bg-muted flex items-center justify-center">
              <span className="text-lg font-bold group-hover:text-primary transition-colors">HOODIES</span>
            </div>
          </Link>
          <Link to="/shop?category=men&type=jeans" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
            <div className="aspect-square bg-muted flex items-center justify-center">
              <span className="text-lg font-bold group-hover:text-primary transition-colors">JEANS</span>
            </div>
          </Link>
          <Link to="/shop?category=men&type=tees" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
            <div className="aspect-square bg-muted flex items-center justify-center">
              <span className="text-lg font-bold group-hover:text-primary transition-colors">T-SHIRTS</span>
            </div>
          </Link>
          <Link to="/shop?category=men&type=jackets" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
            <div className="aspect-square bg-muted flex items-center justify-center">
              <span className="text-lg font-bold group-hover:text-primary transition-colors">JACKETS</span>
            </div>
          </Link>
        </div>

        {/* Products Carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3500,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {menProducts.map((product) => (
              <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4" />
          <CarouselNext className="hidden md:flex -right-4" />
        </Carousel>
      </section>

      {/* Women Winter Collections */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              WOMEN WINTER <span className="text-gradient">COLLECTIONS</span>
            </h2>
            <p className="text-muted-foreground">Bold, fearless fashion for Cairo's leading women</p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Link to="/shop?category=women&type=dresses" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
              <div className="aspect-square bg-muted flex items-center justify-center">
                <span className="text-lg font-bold group-hover:text-primary transition-colors">DRESSES</span>
              </div>
            </Link>
            <Link to="/shop?category=women&type=jeans" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
              <div className="aspect-square bg-muted flex items-center justify-center">
                <span className="text-lg font-bold group-hover:text-primary transition-colors">JEANS</span>
              </div>
            </Link>
            <Link to="/shop?category=women&type=tops" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
              <div className="aspect-square bg-muted flex items-center justify-center">
                <span className="text-lg font-bold group-hover:text-primary transition-colors">TOPS</span>
              </div>
            </Link>
            <Link to="/shop?category=women&type=jackets" className="group relative overflow-hidden rounded-lg border border-border hover-glow transition-all">
              <div className="aspect-square bg-muted flex items-center justify-center">
                <span className="text-lg font-bold group-hover:text-primary transition-colors">JACKETS</span>
              </div>
            </Link>
          </div>

          {/* Products Carousel */}
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {womenProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4" />
            <CarouselNext className="hidden md:flex -right-4" />
          </Carousel>
        </div>
      </section>

      {/* Featured Banner - Full Width Image */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroFashion} 
            alt="Winter Collection" 
            className="w-full h-full object-cover object-center brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center container mx-auto px-4">
          <div className="max-w-xl space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              WINTER <span className="text-gradient">COLLECTION</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay warm in style with our exclusive winter pieces
            </p>
            <Button variant="neon" size="lg" onClick={() => navigate('/shop')}>
              EXPLORE NOW
            </Button>
          </div>
        </div>
      </section>

      {/* Shop by Category - New Arrivals */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="h-6 w-6 text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold">
              NEW <span className="text-gradient">ARRIVALS</span>
            </h2>
          </div>
          <p className="text-muted-foreground">Fresh from the studio, straight to your wardrobe</p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4500,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {newArrivals.map((product) => (
              <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4" />
          <CarouselNext className="hidden md:flex -right-4" />
        </Carousel>
      </section>

      {/* Limited Drops */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-6 w-6 text-accent" />
                <h2 className="text-3xl md:text-4xl font-bold">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-sm rounded mr-2">SALE</span>
                  FINAL <span className="text-gradient">SALE</span>
                </h2>
              </div>
              <p className="text-muted-foreground">Exclusive pieces that won't restock — grab them now</p>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate('/shop?category=limited')}
              className="group hidden md:flex"
            >
              View All
              <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {limitedDrops.map((product) => (
                <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4" />
            <CarouselNext className="hidden md:flex -right-4" />
          </Carousel>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
