import { Outlet } from 'react-router-dom';
import TopNav from './TopNav';
import BottomNav from './BottomNav';

const AppLayout = () => (
  <div className="min-h-screen bg-background">
    <TopNav />
    <main className="pt-14 pb-20 max-w-lg mx-auto px-4">
      <Outlet />
    </main>
    <BottomNav />
  </div>
);

export default AppLayout;
