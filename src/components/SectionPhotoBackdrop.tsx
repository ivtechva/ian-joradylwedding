interface SectionPhotoBackdropProps {
  src: string;
  variant?: 'cream' | 'sage' | 'radial-cream' | 'forest-dark';
  objectPosition?: string;
  imageOpacityClass?: string;
}

export default function SectionPhotoBackdrop({
  src,
  variant = 'cream',
  objectPosition = 'object-center',
  imageOpacityClass = 'opacity-70'
}: SectionPhotoBackdropProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`w-full h-full object-cover ${objectPosition} ${imageOpacityClass}`}
      />
      {variant === 'radial-cream' ? (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_56%_52%_at_50%_40%,hsl(var(--cream))_42%,hsl(var(--cream)/0.42)_100%)]" />
      ) : variant === 'forest-dark' ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#132219]/70 via-[#132219]/45 to-[#132219]/75" />
      ) : variant === 'sage' ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#e4ede6]/62 via-[#e4ede6]/42 to-[#e4ede6]/65" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#eff4f0]/65 via-[#eff4f0]/44 to-[#eff4f0]/68" />
      )}
    </div>
  );
}
