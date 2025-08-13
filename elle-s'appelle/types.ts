
export interface HeroSectionProps {
  title: string;
  href: string;
  backgroundImageUrl: string;
  videoSrc?: string;
  overlayClassName: string;
  textAlignClassName: string;
  navigate?: (path: string) => void;
}
