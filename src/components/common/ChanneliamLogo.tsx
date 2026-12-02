interface ChanneliamLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function ChanneliamLogo({
  variant = 'dark',
  className = '',
}: ChanneliamLogoProps) {
  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/assets/official/channeliam-logo.webp"
        alt="Channeliam"
        className={`h-9 sm:h-11 w-auto object-contain select-none ${
          variant === 'light' ? 'brightness-105' : ''
        }`}
      />
    </span>
  );
}
