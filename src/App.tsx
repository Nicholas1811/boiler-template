import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProviders, useAuth } from './context/AppContext';
import AppShell from './components/layout/AppShell';

// Screens
import LandingPage from './screens/LandingPage';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import ProductListingScreen from './screens/ProductListingScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import ProfileScreen from './screens/ProfileScreen';
import BuyerDashboardScreen from './screens/BuyerDashboardScreen';
import SellerDashboardScreen from './screens/SellerDashboardScreen';
import SellerProductsScreen from './screens/SellerProductsScreen';
import ProductFormScreen from './screens/ProductFormScreen';
import OrderDetailScreen from './screens/OrderDetailScreen';

import './index.css';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

// Seller Route Component
const SellerRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (user?.role !== 'seller') {
    return <Navigate to="/products" replace />;
  }
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes - No App Shell */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignUpScreen />} />

      {/* App Shell Routes */}
      <Route element={<AppShell />}>
        {/* Public product browsing */}
        <Route path="/products" element={<ProductListingScreen />} />
        <Route path="/products/:id" element={<ProductDetailScreen />} />
        <Route path="/search" element={<ProductListingScreen />} />

        {/* Protected Routes */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckoutScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileScreen />
            </ProtectedRoute>
          }
        />

        {/* Buyer Dashboard */}
        <Route
          path="/buyer/dashboard"
          element={
            <ProtectedRoute>
              <BuyerDashboardScreen />
            </ProtectedRoute>
          }
        />

        {/* Order Detail */}
        <Route
          path="/orders/:id"
          element={
            <ProtectedRoute>
              <OrderDetailScreen />
            </ProtectedRoute>
          }
        />

        {/* Seller Routes */}
        <Route
          path="/seller/dashboard"
          element={
            <SellerRoute>
              <SellerDashboardScreen />
            </SellerRoute>
          }
        />
        <Route
          path="/seller/products"
          element={
            <SellerRoute>
              <SellerProductsScreen />
            </SellerRoute>
          }
        />
        <Route
          path="/seller/products/new"
          element={
            <SellerRoute>
              <ProductFormScreen />
            </SellerRoute>
          }
        />
        <Route
          path="/seller/products/:id/edit"
          element={
            <SellerRoute>
              <ProductFormScreen />
            </SellerRoute>
          }
        />
      </Route>

      {/* Fallback - redirect to landing page */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  );
}

export default App;

