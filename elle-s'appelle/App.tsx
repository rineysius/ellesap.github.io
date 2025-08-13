import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import AdminDashboard from './pages/AdminDashboard';

// A simple routing utility
const navigate = (href: string) => {
  window.history.pushState({}, '', href);
  // Dispatch a custom event that the app can listen for to handle route changes
  window.dispatchEvent(new Event('locationchange'));
};

// Hook to subscribe to route changes
const usePath = () => {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onLocationChange = () => setPath(window.location.pathname);
    window.addEventListener('locationchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange); // For browser back/forward
    return () => {
      window.removeEventListener('locationchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);
  return path;
};

const App: React.FC = () => {
  const path = usePath();

  const renderPage = () => {
    if (path.startsWith('/admin')) {
      return <AdminDashboard navigate={navigate} path={path} />;
    }
    return <HomePage navigate={navigate} />;
  };

  return <>{renderPage()}</>;
};

export default App;