interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-12 w-auto md:h-16' }: LogoProps) {
  return <img src="/rozwinfirmelogo.webp" alt="Rozwiń Firmę" width={1000} height={333} className={className} />;
}
