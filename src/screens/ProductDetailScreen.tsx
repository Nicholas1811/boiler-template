import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart, useProducts } from '../context/AppContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowLeft, Star, Minus, Plus, Heart, Share2, ShoppingCart,
  Truck, Shield, RotateCcw, ChevronLeft, ChevronRight,
  Check, Package, Clock, Award, MessageSquare, ThumbsUp
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const ProductDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useProducts();
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedTab, setSelectedTab] = useState('description');

  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Product not found</p>
          <Button onClick={() => navigate('/products')}>Back to Products</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity} × ${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const specifications = [
    { label: 'Brand', value: product.sellerName },
    { label: 'Category', value: product.category },
    { label: 'SKU', value: `SKU-${product.id.padStart(6, '0')}` },
    { label: 'Availability', value: product.inStock ? 'In Stock' : 'Out of Stock' },
    { label: 'Shipping', value: 'Free shipping on orders over $50' },
    { label: 'Warranty', value: '1 Year Manufacturer Warranty' },
  ];

  const reviews = [
    { id: 1, author: 'John D.', rating: 5, date: '2024-03-15', comment: 'Excellent product! Exactly as described.', helpful: 24 },
    { id: 2, author: 'Sarah M.', rating: 4, date: '2024-03-10', comment: 'Great quality for the price.', helpful: 18 },
    { id: 3, author: 'Mike R.', rating: 5, date: '2024-03-05', comment: 'Love it! Perfect for my needs.', helpful: 12 },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      {/* Mobile Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border md:hidden">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2"><ArrowLeft className="h-5 w-5" /></button>
          <div className="flex items-center gap-2">
            <button onClick={() => { setIsFavorite(!isFavorite); toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites'); }} className="p-2">
              <Heart className={cn("h-5 w-5", isFavorite && "fill-red-500 text-red-500")} />
            </button>
            <button onClick={() => toast.success('Link copied!')} className="p-2"><Share2 className="h-5 w-5" /></button>
          </div>
        </div>
      </div>

      <div className="app-container py-6">
        {/* Breadcrumb */}
        <nav className="hidden md:flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/products" className="hover:text-foreground">Products</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
              <img src={product.images[currentImageIndex]} alt={product.name} className="object-cover w-full h-full" />
              {product.images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background transition-colors shadow-lg">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background transition-colors shadow-lg">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              {discount > 0 && <Badge className="absolute top-4 left-4 text-sm" variant="default">-{discount}% OFF</Badge>}
              <div className="hidden md:flex absolute top-4 right-4 gap-2">
                <button onClick={() => { setIsFavorite(!isFavorite); toast.success(isFavorite ? 'Removed' : 'Added to favorites'); }} className="h-10 w-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background transition-colors shadow-lg">
                  <Heart className={cn("h-5 w-5", isFavorite && "fill-red-500 text-red-500")} />
                </button>
                <button onClick={() => toast.success('Link copied!')} className="h-10 w-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background transition-colors shadow-lg">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button key={idx} onClick={() => setCurrentImageIndex(idx)} className={cn("shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all", currentImageIndex === idx ? "border-primary ring-2 ring-primary/20" : "border-transparent opacity-70 hover:opacity-100")}>
                    <img src={img} alt="" className="object-cover w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary">{product.category}</Badge>
                {product.inStock ? <Badge variant="outline" className="text-green-600 border-green-600"><Check className="h-3 w-3 mr-1" />In Stock</Badge> : <Badge variant="destructive">Out of Stock</Badge>}
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={cn("h-4 w-4", i <= Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted")} />)}</div>
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviews} reviews)</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-muted-foreground">Sold by <span className="text-foreground font-medium">{product.sellerName}</span></span>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-4">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl md:text-4xl font-bold">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                    <Badge variant="default" className="text-sm">Save ${(product.originalPrice - product.price).toFixed(2)}</Badge>
                  </>
                )}
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-1"><Truck className="h-4 w-4" />Free shipping on orders over $50</p>
            </div>

            <Separator />

            <div>
              <label className="text-sm font-medium mb-3 block">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors" disabled={quantity <= 1}><Minus className="h-4 w-4" /></button>
                  <span className="w-16 text-center font-medium text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors"><Plus className="h-4 w-4" /></button>
                </div>
                <div className="text-sm text-muted-foreground">Total: <span className="font-semibold text-foreground text-lg">${(product.price * quantity).toFixed(2)}</span></div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" size="lg" className="flex-1 min-h-[52px]" onClick={handleAddToCart} disabled={!product.inStock}><ShoppingCart className="h-5 w-5 mr-2" />Add to Cart</Button>
              <Button size="lg" className="flex-1 min-h-[52px]" onClick={handleBuyNow} disabled={!product.inStock}>Buy Now</Button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50"><Truck className="h-5 w-5 mb-2 text-foreground" /><span className="text-xs font-medium">Free Delivery</span></div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50"><Shield className="h-5 w-5 mb-2 text-foreground" /><span className="text-xs font-medium">1 Year Warranty</span></div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50"><RotateCcw className="h-5 w-5 mb-2 text-foreground" /><span className="text-xs font-medium">30-Day Returns</span></div>
            </div>

            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-3"><Package className="h-5 w-5 text-muted-foreground" /><div><p className="font-medium">Standard Delivery</p><p className="text-sm text-muted-foreground">3-5 business days</p></div></div>
                <Separator />
                <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-muted-foreground" /><div><p className="font-medium">Express Delivery</p><p className="text-sm text-muted-foreground">1-2 business days (+$9.99)</p></div></div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3">Description</TabsTrigger>
              <TabsTrigger value="specifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3">Specifications</TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3">Reviews ({product.reviews})</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed">{product.description}</p>
                <h3 className="text-xl font-semibold mt-6 mb-4">Key Features</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2"><Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" /><span>Premium quality materials for long-lasting durability</span></li>
                  <li className="flex items-start gap-2"><Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" /><span>Ergonomic design for maximum comfort</span></li>
                  <li className="flex items-start gap-2"><Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" /><span>Advanced technology for enhanced performance</span></li>
                  <li className="flex items-start gap-2"><Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" /><span>Easy to use with intuitive controls</span></li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {specifications.map((spec, index) => (
                  <div key={spec.label} className={cn("flex justify-between p-4 rounded-lg", index % 2 === 0 ? "bg-muted/50" : "bg-background")}>
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="grid lg:grid-cols-3 gap-8">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-5xl font-bold mb-2">{product.rating}</div>
                    <div className="flex justify-center mb-2">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={cn("h-5 w-5", i <= Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted")} />)}</div>
                    <p className="text-sm text-muted-foreground">{product.reviews} reviews</p>
                    <Separator className="my-4" />
                    <div className="flex items-center gap-2 mb-2"><Award className="h-5 w-5 text-foreground" /><span className="text-sm font-medium">Top Rated Product</span></div>
                  </CardContent>
                </Card>
                <div className="lg:col-span-2 space-y-4">
                  {reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1"><span className="font-medium">{review.author}</span><Badge variant="secondary" className="text-xs">Verified</Badge></div>
                            <div className="flex items-center gap-2"><div className="flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={cn("h-3 w-3", i <= review.rating ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted")} />)}</div><span className="text-xs text-muted-foreground">{review.date}</span></div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{review.comment}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground"><ThumbsUp className="h-4 w-4" />Helpful ({review.helpful})</button>
                          <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground"><MessageSquare className="h-4 w-4" />Reply</button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <Link to={`/products/${relatedProduct.id}`} key={relatedProduct.id}>
                  <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="aspect-square overflow-hidden bg-muted"><img src={relatedProduct.image} alt={relatedProduct.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" /></div>
                    <CardContent className="p-3">
                      <h3 className="font-medium text-sm line-clamp-1 mb-1">{relatedProduct.name}</h3>
                      <div className="flex items-center gap-1 mb-1"><Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /><span className="text-xs text-muted-foreground">{relatedProduct.rating}</span></div>
                      <span className="font-semibold">${relatedProduct.price}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Bottom Actions */}
      <div className="fixed bottom-16 md:hidden left-0 right-0 bg-background border-t border-border p-4">
        <div className="flex gap-3">
          <Button variant="outline" size="lg" className="flex-1 min-h-[48px]" onClick={handleAddToCart} disabled={!product.inStock}><ShoppingCart className="h-4 w-4 mr-2" />Add to Cart</Button>
          <Button size="lg" className="flex-1 min-h-[48px]" onClick={handleBuyNow} disabled={!product.inStock}>Buy Now</Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailScreen;

