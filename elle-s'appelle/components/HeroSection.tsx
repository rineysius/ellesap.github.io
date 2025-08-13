
import React, { useState, useRef, MouseEvent } from 'react';
import type { HeroSectionProps } from '../types';

const PauseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  href,
  backgroundImageUrl,
  videoSrc,
  overlayClassName,
  textAlignClassName,
  navigate,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleVideoControlClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Prevent link navigation when clicking the button
    e.stopPropagation(); // Stop the click from bubbling up to the <a> tag

    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play().catch(error => console.error("Video play failed:", error));
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (navigate) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="hero-section group relative flex flex-1 cursor-pointer items-end overflow-hidden p-10 text-white transition-all duration-500 ease-in-out md:p-16"
      style={{ backgroundImage: `url(${backgroundImageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto w-auto min-w-full min-h-full max-w-none object-cover z-0"
        ></video>
      )}
      <div
        className={`absolute inset-0 z-10 transition-all duration-500 ease-in-out group-hover:backdrop-brightness-110 ${overlayClassName}`}
      ></div>
      <div className={`relative z-20 flex w-full flex-col ${textAlignClassName}`}>
        <div className="transform transition-transform duration-500 group-hover:scale-105">
            <h2 className="font-sans text-4xl font-light md:text-5xl">{title}</h2>
            <span className="mt-4 inline-block text-base font-normal uppercase tracking-wider underline underline-offset-8">
              Shop Now
            </span>
        </div>
      </div>
      {videoSrc && (
        <button
          onClick={handleVideoControlClick}
          className="absolute bottom-10 z-20 h-10 w-10 rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/40 md:bottom-16"
          style={textAlignClassName.includes('start') ? { left: '4rem' } : { right: '4rem' }}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? (
            <PauseIcon className="w-6 h-6 mx-auto" />
          ) : (
            <PlayIcon className="w-6 h-6 mx-auto" />
          )}
        </button>
      )}
    </a>
  );
};

export default HeroSection;
