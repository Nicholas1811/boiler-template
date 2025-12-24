import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

const CartScreen = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

  const handleQuantityChange = (productId: string, delta: number) => {
    const item = items.find(i => i.product.id === productId);
    if (item) {
      const newQuantity = item.quantity + delta;
      if (newQuantity <= 0) {
        removeFromCart(productId);
        toast.success('Item removed from cart');
      } else {
        updateQuantity(productId, newQuantity);
      }
    }
  };

  const handleRemove = (productId: string, productName: string) => {
    removeFromCart(productId);
    toast.success(`${productName} removed from cart`);
  };

  const shipping = totalPrice > 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="sticky top-0 md:top-16 z-40 bg-background">
          <div className="app-container">
            <div className="flex items-center h-14">
              <button onClick={() => navigate(-1)} className="p-2 -ml-2 md:hidden">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-semibold ml-2 md:ml-0">Shopping Cart</h1>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-6">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground text-center mb-6">
            Looks like you haven't added any products yet
          </p>
          <Button onClick={() => navigate('/products')}>
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      {/* Header */}
      <div className="sticky top-0 md:top-16 z-40 bg-background">
        <div className="app-container">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center">
              <button onClick={() => navigate(-1)} className="p-2 -ml-2 md:hidden">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-semibold ml-2 md:ml-0">Shopping Cart ({items.length})</h1>
            </div>
            <Button variant="ghost" size="sm" onClick={() => {
              clearCart();
              toast.success('Cart cleared');
            }}>
              Clear All
            </Button>
          </div>
        </div>
      </div>

      <div className="app-container py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <Card key={product.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3 className="font-medium line-clamp-2">{product.name}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{product.sellerName}</p>
                        </div>
                        <button
                          onClick={() => handleRemove(product.id, product.name)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border rounded-lg">
                          <button
                            onClick={() => handleQuantityChange(product.id, -1)}
                            className="h-9 w-9 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(product.id, 1)}
                            className="h-9 w-9 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${(product.price * quantity).toFixed(2)}</p>
                          {quantity > 1 && (
                            <p className="text-xs text-muted-foreground">
                              ${product.price.toFixed(2)} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {totalPrice < 50 && (
                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                    Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
                  </p>
                )}
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${orderTotal.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full min-h-[44px]" onClick={() => navigate('/checkout')}>
                  Proceed to Checkout
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom */}
      <div className="fixed bottom-16 md:hidden left-0 right-0 bg-background border-t border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-muted-foreground">Total</span>
          <span className="text-xl font-bold">${orderTotal.toFixed(2)}</span>
        </div>
        <Button className="w-full min-h-[44px]" onClick={() => navigate('/checkout')}>
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};

export default CartScreen;

