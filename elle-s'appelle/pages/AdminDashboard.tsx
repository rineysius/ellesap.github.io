import React, { useEffect } from 'react';
import {
  ShirtIcon,
  GlassesIcon,
  PerfumeIcon,
  LipstickIcon,
  SearchIcon,
  BellIcon,
} from '../components/icons';
import FashionPage from './admin/FashionPage';
import AccessoriesPage from './admin/AccessoriesPage';
import FragrancesPage from './admin/FragrancesPage';
import BeautyPage from './admin/BeautyPage';

interface AdminDashboardProps {
  navigate: (path: string) => void;
  path: string;
}

const navItems = [
  { icon: ShirtIcon, label: 'Fashion', href: '/admin/fashion' },
  { icon: GlassesIcon, label: 'Accessories', href: '/admin/accessories' },
  { icon: PerfumeIcon, label: 'Fragrances', href: '/admin/fragrances' },
  { icon: LipstickIcon, label: 'Beauty', href: '/admin/beauty' },
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ navigate, path }) => {
  useEffect(() => {
    if (path === '/admin') {
      navigate('/admin/fashion');
    }
  }, [path, navigate]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };
  
  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate('/');
  };

  const renderContent = () => {
    if (path.startsWith('/admin/accessories')) return <AccessoriesPage />;
    if (path.startsWith('/admin/fragrances')) return <FragrancesPage />;
    if (path.startsWith('/admin/beauty')) return <BeautyPage />;
    if (path.startsWith('/admin/fashion')) return <FashionPage />;
    // Fallback or a 404 component can be returned here
    return <FashionPage />;
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-gray-900 text-gray-200 flex flex-col">
        <div className="h-16 flex items-center justify-center border-b border-gray-800">
            <a href="/" onClick={handleHomeClick} className="flex items-center space-x-2">
                <span className="font-script text-2xl text-white">elle s'appelle</span>
            </a>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = path.startsWith(item.href);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.label}
              </a>
            )
          })}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
            <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
                <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 w-72 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"/>
            </div>
            <div className="flex items-center space-x-6">
                <BellIcon className="h-6 w-6 text-gray-500"/>
                <div className="h-9 w-9 bg-gray-300 rounded-full"></div>
            </div>
        </header>

        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;