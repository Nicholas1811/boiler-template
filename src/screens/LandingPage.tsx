import { Link } from 'react-router-dom';
import { motion, useInView, type Variants } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import TopNavBar from '@/components/layout/TopNavBar';
import Footer from '@/components/layout/Footer';
import {
  ShoppingBag,
  Truck,
  Shield,
  CreditCard,
  Star,
  ArrowRight,
  Sparkles,
  Package,
  Users
} from 'lucide-react';
import { mockProducts } from '../data/mockData';
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};
const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeInUp} className={className}>
      {children}
    </motion.div>
  );
};
const LandingPage = () => {
  const featuredProducts = mockProducts.slice(0, 4);
  const features = [
    { icon: Truck, title: 'Free Shipping', description: 'Free delivery on orders over $50' },
    { icon: Shield, title: 'Secure Payment', description: '100% secure payment processing' },
    { icon: CreditCard, title: 'Easy Returns', description: '30-day hassle-free returns' },
    { icon: Users, title: '24/7 Support', description: 'Round-the-clock customer service' },
  ];
  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products' },
    { value: '99%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support' },
  ];
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });
  const featuresRef = useRef(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const productsRef = useRef(null);
  const productsInView = useInView(productsRef, { once: true, margin: "-100px" });
  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative">
      <TopNavBar />

      {/* Hero Section with Colorful Animated Background */}
      <section className="relative overflow-hidden pb-0">
        {/* Colorful Background Effects - Only for hero section */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-25 dark:opacity-15 animate-float-slow"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          />
          <div
            className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full blur-[120px] opacity-20 dark:opacity-10 animate-float-slower"
            style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}
          />
          <div
            className="absolute bottom-[-20%] left-[30%] w-[350px] h-[350px] rounded-full blur-[120px] opacity-15 dark:opacity-10 animate-float-slow"
            style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', animationDelay: '-5s' }}
          />
        </div>

        <div className="app-container py-20 md:py-28 lg:py-36 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div className="space-y-8" initial="hidden" animate="visible" variants={staggerContainer}>
              <motion.div variants={fadeInUp}>
                <Badge variant="secondary" className="px-4 py-2">
                  <Sparkles className="h-3 w-3 mr-2" />New Collection Available
                </Badge>
              </motion.div>
              <motion.h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" variants={fadeInUp}>
                Discover Your<span className="block mt-2">Perfect Style</span>
              </motion.h1>
              <motion.p className="text-lg md:text-xl text-muted-foreground max-w-lg" variants={fadeInUp}>
                Shop the latest trends with confidence. Premium quality products, unbeatable prices, and exceptional customer service.
              </motion.p>
              <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeInUp}>
                <Button size="lg" className="h-12 px-8 text-base rounded-lg" asChild>
                  <Link to="/products"><ShoppingBag className="mr-2 h-5 w-5" />Shop Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-lg" asChild>
                  <Link to="/signup">Create Account<ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </motion.div>
              <motion.div className="flex items-center gap-6 pt-4" variants={fadeInUp}>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-11 w-11 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-medium">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (<Star key={i} className="h-4 w-4 fill-foreground/80 text-foreground/80" />))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">Trusted by 50,000+ customers</p>
                </div>
              </motion.div>
            </motion.div>
            <motion.div className="relative hidden lg:block" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
              <div className="absolute -inset-4 rounded-3xl blur-3xl opacity-30" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }} />
              <div className="relative grid grid-cols-2 gap-4">
                {featuredProducts.map((product, i) => (
                  <motion.div key={product.id} className={`rounded-2xl overflow-hidden shadow-lg border border-border/50 ${i % 2 === 0 ? 'translate-y-8' : ''}`}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: i % 2 === 0 ? 32 : 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }} whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}>
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-muted/50 -mt-1">
        <motion.div ref={statsRef} className="app-container" initial="hidden" animate={statsInView ? "visible" : "hidden"} variants={staggerContainer}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <motion.div key={stat.label} className="text-center" variants={scaleIn}>
                <p className="text-3xl md:text-4xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      <section className="py-20 md:py-28">
        <div className="app-container">
          <AnimatedSection className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We are committed to providing the best shopping experience</p>
          </AnimatedSection>
          <motion.div ref={featuresRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" initial="hidden" animate={featuresInView ? "visible" : "hidden"} variants={staggerContainer}>
            {features.map((feature) => (
              <motion.div key={feature.title} className="p-6 rounded-xl bg-card border border-border/50 hover:shadow-md transition-all duration-300 group" variants={fadeInUp} whileHover={{ y: -5 }}>
                <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center mb-4"><feature.icon className="h-6 w-6" /></div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="app-container">
          <AnimatedSection className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground text-lg">Handpicked just for you</p>
            </div>
            <Button variant="outline" className="rounded-lg" asChild><Link to="/products">View All<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </AnimatedSection>
          <motion.div ref={productsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" initial="hidden" animate={productsInView ? "visible" : "hidden"} variants={staggerContainer}>
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeInUp}>
                <Link to={`/products/${product.id}`}>
                  <motion.div className="group rounded-xl bg-card border border-border overflow-hidden hover:shadow-lg transition-all duration-300" whileHover={{ y: -5 }}>
                    <div className="relative aspect-square overflow-hidden">
                      <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                      {product.originalPrice && (<Badge className="absolute top-3 left-3">Sale</Badge>)}
                    </div>
                    <div className="p-5">
                      <h3 className="font-medium line-clamp-1 mb-1.5">{product.name}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="h-3.5 w-3.5 fill-foreground/70 text-foreground/70" />
                        <span className="text-xs text-muted-foreground">{product.rating} ({product.reviews})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg">${product.price}</span>
                        {product.originalPrice && (<span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>)}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="app-container">
          <AnimatedSection>
            <div className="relative rounded-2xl bg-muted p-10 md:p-16 overflow-hidden border border-border/50">
              <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-5"><Package className="h-80 w-80" /></div>
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
                <p className="text-lg text-muted-foreground mb-8">Join thousands of happy customers and discover amazing products at unbeatable prices.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="h-12 rounded-lg" asChild><Link to="/signup">Get Started Free</Link></Button>
                  <Button size="lg" variant="outline" className="h-12 rounded-lg" asChild><Link to="/products">Browse Products</Link></Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
      <Footer />
    </div>
  );
};
export default LandingPage;
