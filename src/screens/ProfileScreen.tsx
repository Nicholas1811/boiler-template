import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, useTheme } from '../context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  ArrowLeft, Camera, Moon, Sun, LogOut, Trash2,
  User, Mail, Phone, MapPin, Loader2, Edit2,
  ShoppingBag, Package, Heart, Settings, Bell, Shield
} from 'lucide-react';
import { toast } from 'sonner';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    updateUser(formData);
    setIsEditing(false);
    setIsLoading(false);
    toast.success('Profile updated successfully');
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    logout();
    toast.success('Account deleted');
    navigate('/login');
  };

  const menuItems = [
    { icon: Package, label: 'My Orders', description: 'View order history', action: () => navigate('/buyer/dashboard') },
    { icon: Heart, label: 'Wishlist', description: 'Saved items', action: () => toast.info('Coming soon!') },
    { icon: Bell, label: 'Notifications', description: 'Manage alerts', action: () => toast.info('Coming soon!') },
    { icon: Shield, label: 'Security', description: 'Password & 2FA', action: () => toast.info('Coming soon!') },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="sticky top-0 md:top-16 z-40 bg-background">
        <div className="app-container">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center">
              <button onClick={() => navigate(-1)} className="p-2 -ml-2 md:hidden">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-semibold ml-2 md:ml-0">Profile</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="app-container py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Side - Profile Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div className="relative mb-4">
                    <Avatar className="h-28 w-28 border-4 border-background shadow-lg">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback className="text-3xl bg-primary text-foreground-foreground">
                        {user?.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors">
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Name & Email */}
                  <h2 className="text-xl font-bold mb-1">{user?.name}</h2>
                  <p className="text-muted-foreground text-sm mb-3">{user?.email}</p>

                  {/* Role Badge */}
                  <Badge variant="secondary" className="capitalize mb-4">
                    {user?.role === 'seller' ? (
                      <><ShoppingBag className="h-3 w-3 mr-1" />Seller Account</>
                    ) : (
                      <><User className="h-3 w-3 mr-1" />Buyer Account</>
                    )}
                  </Badge>

                  <Separator className="my-4 w-full" />

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 w-full text-center">
                    <div><p className="text-2xl font-bold">12</p><p className="text-xs text-muted-foreground">Orders</p></div>
                    <div><p className="text-2xl font-bold">8</p><p className="text-xs text-muted-foreground">Wishlist</p></div>
                    <div><p className="text-2xl font-bold">3</p><p className="text-xs text-muted-foreground">Reviews</p></div>
                  </div>

                  <Separator className="my-4 w-full" />

                  {/* Theme Toggle */}
                  <div className="flex items-center justify-between w-full py-2">
                    <div className="flex items-center gap-2">
                      {theme === 'light' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      <span className="text-sm font-medium">Dark Mode</span>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${theme === 'dark' ? 'bg-primary' : 'bg-muted'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Manage your personal details</CardDescription>
                </div>
                {!isEditing && (
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit2 className="h-4 w-4 mr-2" />Edit
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2 text-muted-foreground"><User className="h-4 w-4" />Full Name</Label>
                    {isEditing ? (
                      <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    ) : (
                      <p className="font-medium py-2">{user?.name || 'Not provided'}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4" />Email Address</Label>
                    {isEditing ? (
                      <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    ) : (
                      <p className="font-medium py-2">{user?.email || 'Not provided'}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4" />Phone Number</Label>
                    {isEditing ? (
                      <Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="Add phone number" />
                    ) : (
                      <p className="font-medium py-2">{user?.phone || 'Not provided'}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4" />Address</Label>
                    {isEditing ? (
                      <Input id="address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Add address" />
                    ) : (
                      <p className="font-medium py-2">{user?.address || 'Not provided'}</p>
                    )}
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" onClick={() => { setIsEditing(false); setFormData({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: user?.address || '' }); }}>Cancel</Button>
                    <Button onClick={handleSave} disabled={isLoading}>{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save Changes</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your account settings</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-3">
                {menuItems.map((item) => (
                  <button key={item.label} onClick={item.action} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors text-left">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2"><Settings className="h-5 w-5" />Account Actions</CardTitle>
                <CardDescription>Manage your account status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />Log Out
                </Button>

                <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="destructive" className="w-full justify-start"><Trash2 className="h-4 w-4 mr-2" />Delete Account</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Delete Account</DialogTitle>
                      <DialogDescription>Are you sure you want to delete your account? This action cannot be undone.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                      <Button variant="destructive" onClick={handleDeleteAccount} disabled={isLoading}>{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Delete Account</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;

