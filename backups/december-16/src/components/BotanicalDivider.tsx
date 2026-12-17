import sageFloralDivider from '../assets/images/sage_floral_divider_1797261803387.jpg';

interface BotanicalDividerProps {
  className?: string;
  invert?: boolean;
}

export default function BotanicalDivider({
  className = 'w-40 mx-auto mb-12 opacity-70',
  invert = false
}: BotanicalDividerProps) {
  if (invert) {
    return (
      <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 180 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto text-white/80"
        >
          {/* Left eucalyptus & botanical sprig */}
          <g transform="translate(90, 22) scale(-1, 1)">
            <path d="M4 0 C26 -2, 52 5, 80 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M16 -2 C20 -11, 31 -11, 33 -4 C30 0, 21 1, 16 -2 Z" fill="currentColor" opacity="0.8" />
            <path d="M28 2 C34 10, 45 9, 46 2 C43 -2, 34 -1, 28 2 Z" fill="currentColor" opacity="0.75" />
            <path d="M42 3 C47 -6, 58 -6, 60 0 C56 4, 48 5, 42 3 Z" fill="currentColor" opacity="0.85" />
            <path d="M55 7 C61 14, 71 13, 73 7 C69 3, 60 4, 55 7 Z" fill="currentColor" opacity="0.7" />
            <path d="M68 10 C73 4, 81 5, 83 10 C79 14, 72 14, 68 10 Z" fill="currentColor" opacity="0.8" />
            <circle cx="24" cy="-9" r="1.6" fill="currentColor" opacity="0.7" />
            <circle cx="51" cy="-6" r="1.4" fill="currentColor" opacity="0.65" />
          </g>

          {/* Center floral bud */}
          <circle cx="90" cy="22" r="4" fill="currentColor" opacity="0.9" />
          <circle cx="82" cy="20" r="2.2" fill="currentColor" opacity="0.75" />
          <circle cx="98" cy="20" r="2.2" fill="currentColor" opacity="0.75" />

          {/* Right eucalyptus & botanical sprig */}
          <g transform="translate(90, 22)">
            <path d="M4 0 C26 -2, 52 5, 80 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M16 -2 C20 -11, 31 -11, 33 -4 C30 0, 21 1, 16 -2 Z" fill="currentColor" opacity="0.8" />
            <path d="M28 2 C34 10, 45 9, 46 2 C43 -2, 34 -1, 28 2 Z" fill="currentColor" opacity="0.75" />
            <path d="M42 3 C47 -6, 58 -6, 60 0 C56 4, 48 5, 42 3 Z" fill="currentColor" opacity="0.85" />
            <path d="M55 7 C61 14, 71 13, 73 7 C69 3, 60 4, 55 7 Z" fill="currentColor" opacity="0.7" />
            <path d="M68 10 C73 4, 81 5, 83 10 C79 14, 72 14, 68 10 Z" fill="currentColor" opacity="0.8" />
            <circle cx="24" cy="-9" r="1.6" fill="currentColor" opacity="0.7" />
            <circle cx="51" cy="-6" r="1.4" fill="currentColor" opacity="0.65" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <img
      src={sageFloralDivider}
      alt="Decorative divider"
      className={`${className} mix-blend-multiply brightness-105 contrast-105`}
    />
  );
}
