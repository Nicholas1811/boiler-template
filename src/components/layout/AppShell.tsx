import { Outlet } from 'react-router-dom';
import TopNavBar from './TopNavBar';
import BottomNavigation from './BottomNavigation';
import Footer from './Footer';
import { Toaster } from '@/components/ui/sonner';

const AppShell = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNavBar />
      <main className="flex-1 pb-20 lg:pb-0">
        <Outlet />
      </main>
      <div className="hidden lg:block">
        <Footer />
      </div>
      <BottomNavigation />
      <Toaster position="top-center" />
    </div>
  );
};

export default AppShell;

