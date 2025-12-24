import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, useProducts } from '../context/AppContext';
import { mockOrders, spendingData, salesData, categoryData } from '../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Package, Heart, CreditCard, Settings, ChevronRight, TrendingUp, ShoppingBag, Clock, DollarSign, ShoppingCart, Plus, Eye, ArrowUpRight, ArrowDownRight, Store, User } from 'lucide-react';
import { cn } from '@/lib/utils';

// Distinguishable neutral colors for charts
const COLORS = [
  '#6366f1', // Indigo
  '#22c55e', // Green
  '#f59e0b', // Amber
  '#8b5cf6', // Violet
  '#64748b', // Slate
];

const BuyerDashboardScreen = () => {
  const { user, updateUser } = useAuth();
  const { products } = useProducts();
  const [viewMode, setViewMode] = useState<'buyer' | 'seller'>(user?.role === 'seller' ? 'seller' : 'buyer');

  const buyerStats = [
    { label: 'Total Orders', value: mockOrders.length, icon: Package, trend: '+12%' },
    { label: 'Wishlist Items', value: 8, icon: Heart, trend: '+3' },
    { label: 'Total Spent', value: '$668.94', icon: CreditCard, trend: '+$150' },
  ];
  const sellerProducts = products.filter(p => p.sellerId === 'seller1' || p.sellerId === user?.id);
  const sellerStats = [
    { label: 'Total Revenue', value: '$32,580', icon: DollarSign, trend: '+15%', trendUp: true },
    { label: 'Total Orders', value: '334', icon: ShoppingCart, trend: '+8%', trendUp: true },
    { label: 'Products Listed', value: sellerProducts.length.toString(), icon: Package, trend: '+2', trendUp: true },
    { label: 'Conversion Rate', value: '3.2%', icon: TrendingUp, trend: '-0.5%', trendUp: false },
  ];
  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', product: 'Wireless Headphones', amount: 199.99, status: 'completed' },
    { id: 'ORD-002', customer: 'Jane Smith', product: 'Smart Watch', amount: 89.99, status: 'processing' },
    { id: 'ORD-003', customer: 'Mike Johnson', product: 'Bluetooth Speaker', amount: 79.99, status: 'shipped' },
    { id: 'ORD-004', customer: 'Sarah Wilson', product: 'Wireless Charger', amount: 39.99, status: 'pending' },
  ];
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': case 'completed': return 'secondary';
      case 'shipped': return 'default';
      case 'processing': return 'outline';
      case 'cancelled': return 'destructive';
      default: return 'secondary';
    }
  };
  const handleModeSwitch = (mode: 'buyer' | 'seller') => {
    setViewMode(mode);
    if (mode === 'seller' && user?.role !== 'seller') {
      updateUser({ ...user, role: 'seller' });
    } else if (mode === 'buyer' && user?.role !== 'buyer') {
      updateUser({ ...user, role: 'buyer' });
    }
  };
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <div className="app-container py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="text-lg">{user?.name?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-semibold">{viewMode === 'seller' ? 'Seller Dashboard' : 'Welcome back, ' + user?.name?.split(' ')[0] + '!'}</h1>
              <p className="text-muted-foreground">{viewMode === 'seller' ? 'Manage your products and track sales' : "Here's what's happening with your orders"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-muted rounded-lg p-1">
              <button onClick={() => handleModeSwitch('buyer')} className={cn("flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all", viewMode === 'buyer' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                <User className="h-4 w-4" />Buyer
              </button>
              <button onClick={() => handleModeSwitch('seller')} className={cn("flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all", viewMode === 'seller' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                <Store className="h-4 w-4" />Seller
              </button>
            </div>
            {viewMode === 'seller' && <Link to="/seller/products/new"><Button><Plus className="h-4 w-4 mr-2" />Add Product</Button></Link>}
            <Link to="/profile" className="hidden md:block"><Button variant="outline" size="icon"><Settings className="h-4 w-4" /></Button></Link>
          </div>
        </div>
        {viewMode === 'buyer' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {buyerStats.map((stat) => (
                <Card key={stat.label}><CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                      <p className="text-xs text-green-500 flex items-center gap-1 mt-1"><TrendingUp className="h-3 w-3" />{stat.trend} this month</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center"><stat.icon className="h-6 w-6 text-primary" /></div>
                  </div>
                </CardContent></Card>
              ))}
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader><CardTitle>Spending Overview</CardTitle><CardDescription>Your spending over the last 6 months</CardDescription></CardHeader>
                <CardContent><div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={spendingData}>
                      <defs><linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" /><XAxis dataKey="month" className="text-xs" /><YAxis className="text-xs" />
                      <Area type="monotone" dataKey="amount" stroke="#22c55e" fillOpacity={1} fill="url(#colorAmount)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  <Link to="/products" className="block"><Button variant="outline" className="w-full justify-between h-12"><span className="flex items-center gap-2"><ShoppingBag className="h-4 w-4" />Continue Shopping</span><ChevronRight className="h-4 w-4" /></Button></Link>
                  <Link to="/cart" className="block"><Button variant="outline" className="w-full justify-between h-12"><span className="flex items-center gap-2"><Package className="h-4 w-4" />View Cart</span><ChevronRight className="h-4 w-4" /></Button></Link>
                  <Link to="/profile" className="block"><Button variant="outline" className="w-full justify-between h-12"><span className="flex items-center gap-2"><Settings className="h-4 w-4" />Account Settings</span><ChevronRight className="h-4 w-4" /></Button></Link>
                </CardContent>
              </Card>
            </div>
            <Card className="mt-6">
              <CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>Recent Orders</CardTitle><CardDescription>Your latest purchases</CardDescription></div><Button variant="ghost" size="sm">View All<ChevronRight className="h-4 w-4 ml-1" /></Button></CardHeader>
              <CardContent><div className="space-y-4">
                {mockOrders.map((order) => (<Link key={order.id} to={`/orders/${order.id}`} className="block hover:bg-muted/50 rounded-lg transition-colors -mx-2 px-2"><div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4"><div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center"><Package className="h-6 w-6 text-muted-foreground" /></div><div><p className="font-medium">Order #{order.id}</p><p className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{new Date(order.createdAt).toLocaleDateString()}</p></div></div>
                  <div className="text-right"><p className="font-medium">${order.total.toFixed(2)}</p><Badge variant={getStatusColor(order.status) as any} className="mt-1">{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</Badge></div>
                </div><Separator /></Link>))}
              </div></CardContent>
            </Card>
          </>
        )}
        {viewMode === 'seller' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {sellerStats.map((stat) => (
                <Card key={stat.label}><CardContent className="p-4 md:p-6">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center"><stat.icon className="h-5 w-5 text-primary" /></div>
                    <div className={'flex items-center gap-1 text-xs ' + (stat.trendUp ? 'text-green-500' : 'text-red-500')}>{stat.trendUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{stat.trend}</div>
                  </div>
                  <div className="mt-3"><p className="text-2xl font-bold">{stat.value}</p><p className="text-sm text-muted-foreground">{stat.label}</p></div>
                </CardContent></Card>
              ))}
            </div>
            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              <Card className="lg:col-span-2">
                <CardHeader><CardTitle>Sales Overview</CardTitle><CardDescription>Monthly sales for the last 6 months</CardDescription></CardHeader>
                <CardContent><div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesData} barCategoryGap="20%">
                      <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted/50" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} className="text-xs" />
                      <YAxis axisLine={false} tickLine={false} className="text-xs" />
                      <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Sales by Category</CardTitle><CardDescription>Distribution of your sales</CardDescription></CardHeader>
                <CardContent><div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {categoryData.map((_, index) => (<Cell key={'cell-' + index} fill={COLORS[index % COLORS.length]} stroke="none" />))}
                      </Pie>
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div></CardContent>
              </Card>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>Recent Orders</CardTitle><CardDescription>Latest customer orders</CardDescription></div><Button variant="ghost" size="sm">View All<ChevronRight className="h-4 w-4 ml-1" /></Button></CardHeader>
                <CardContent><div className="space-y-4">
                  {recentOrders.map((order) => (<div key={order.id} className="flex items-center justify-between py-2"><div><p className="font-medium text-sm">{order.product}</p><p className="text-xs text-muted-foreground">{order.customer}</p></div><div className="text-right"><p className="font-medium text-sm">${order.amount}</p><Badge variant={getStatusColor(order.status) as any} className="text-xs">{order.status}</Badge></div></div>))}
                </div></CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>Your Products</CardTitle><CardDescription>Manage your listings</CardDescription></div><Link to="/seller/products"><Button variant="ghost" size="sm">View All<ChevronRight className="h-4 w-4 ml-1" /></Button></Link></CardHeader>
                <CardContent><div className="space-y-4">
                  {sellerProducts.slice(0, 4).map((product) => (<div key={product.id} className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden bg-muted shrink-0"><img src={product.image} alt={product.name} className="object-cover w-full h-full" /></div>
                    <div className="flex-1 min-w-0"><p className="font-medium text-sm truncate">{product.name}</p><p className="text-xs text-muted-foreground">${product.price}</p></div>
                    <div className="flex items-center gap-2"><Badge variant={product.inStock ? 'secondary' : 'destructive'} className="text-xs">{product.inStock ? 'In Stock' : 'Out'}</Badge><Link to={'/seller/products/' + product.id + '/edit'}><Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button></Link></div>
                  </div>))}
                </div></CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
export default BuyerDashboardScreen;
