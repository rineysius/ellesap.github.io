import React from 'react';
import HeroSection from '../components/HeroSection';
import { AdminIcon } from '../components/icons';

const LeafIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6 ml-1 -mt-1 drop-shadow-md md:w-10 md:h-10"
  >
    <path d="M17.61,4.27C15.53,3.3,13.8,2,12,2C10.2,2,8.47,3.3,6.39,4.27C4.69,5.1,3,6.5,3,8.5C3,10.6,4.5,12,4.5,12S3,13.4,3,15.5C3,17.5,4.69,18.9,6.39,19.73C8.47,20.7,10.2,22,12,22C13.8,22,15.53,20.7,17.61,19.73C19.31,18.9,21,17.5,21,15.5C21,13.4,19.5,12,19.5,12S21,10.6,21,8.5C21,6.5,19.31,5.1,17.61,4.27Z" />
  </svg>
);

interface HomePageProps {
  navigate: (path: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const handleAdminClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate('/admin');
  };

  return (
    <main className="relative h-screen w-full overflow-hidden bg-black font-sans">
      <a
        href="/admin"
        onClick={handleAdminClick}
        className="absolute top-6 right-6 z-30 text-white/70 transition hover:text-white"
        aria-label="Admin Dashboard"
      >
        <AdminIcon className="h-7 w-7" />
      </a>

      <div
        className="ellesappelle-logo absolute top-16 left-1/2 -translate-x-1/2 md:top-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center text-white"
        aria-label="elle s'appelle"
      >
        <span
          className="font-script text-4xl md:text-7xl"
          style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
        >
          elle s'appelle
        </span>
        <LeafIcon />
      </div>

      <div className="hero-split flex h-full flex-col md:flex-row">
        <HeroSection
          title="Fashion & Accessories"
          href="/fashion"
          backgroundImageUrl="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1887&auto=format&fit=crop"
          overlayClassName="bg-black/40"
          textAlignClassName="justify-start text-left"
          navigate={navigate}
        />
        <HeroSection
          title="Fragrance & Beauty"
          href="/beauty"
          backgroundImageUrl="https://images.unsplash.com/photo-1598422638138-1a486682743a?q=80&w=1887&auto=format&fit=crop"
          videoSrc="https://videos.pexels.com/video-files/4691225/4691225-hd_1920_1080_25fps.mp4"
          overlayClassName="bg-stone-300/20"
          textAlignClassName="justify-end text-right"
          navigate={navigate}
        />
      </div>
    </main>
  );
};

export default HomePage;
