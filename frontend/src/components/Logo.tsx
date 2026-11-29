import React from 'react';

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showText?: boolean;
  variant?: 'default' | 'mono';
}

export function LogoMark({
  className = 'w-9 h-9',
  variant = 'default',
}: {
  className?: string;
  variant?: 'default' | 'mono';
}) {
  if (variant === 'mono') {
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M27 26C27 17.5 32.8 12 40 12C47.2 12 53 17.5 53 26"
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17 25C17 23.3431 18.3431 22 20 22H60C61.6569 22 63 23.3431 63 25L66.5 64C66.8954 68.4042 63.4243 72 59 72H21C16.5757 72 13.1046 68.4042 13.5 64L17 25ZM24.5 38.5H30.5L34.7 54.5L38.6 41.5H41.4L45.3 54.5L49.5 38.5H55.5L48.5 61.5H43.1L40 50.8L36.9 61.5H31.5L24.5 38.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Anse du sac */}
      <path
        d="M27 25C27 17 32.8 11.5 40 11.5C47.2 11.5 53 17 53 25"
        stroke="#E67E22"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Corps du sac trapézoïdal */}
      <path
        d="M17 25C17 23.3431 18.3431 22 20 22H60C61.6569 22 63 23.3431 63 25L66.5 64C66.8954 68.4042 63.4243 72 59 72H21C16.5757 72 13.1046 68.4042 13.5 64L17 25Z"
        fill="#E67E22"
      />
      {/* Œillets vert foncé WapiBei */}
      <circle cx="27" cy="28.5" r="2.7" fill="#2D5A27" />
      <circle cx="53" cy="28.5" r="2.7" fill="#2D5A27" />
      {/* W blanc centré */}
      <path
        d="M24.5 38.5H30.5L34.7 54.5L38.6 41.5H41.4L45.3 54.5L49.5 38.5H55.5L48.5 61.5H43.1L40 50.8L36.9 61.5H31.5L24.5 38.5Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({
  className = '',
  iconClassName = 'w-9 h-9',
  textClassName = 'text-[26px]',
  showText = true,
  variant = 'default',
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LogoMark className={iconClassName} variant={variant} />
      {showText && (
        <span className={`font-bold tracking-tight leading-none ${textClassName}`}>
          <span className={variant === 'mono' ? 'text-white' : 'text-[#E67E22]'}>Wapi</span>
          <span className={variant === 'mono' ? 'text-white' : 'text-[#2D5A27]'}>Bei</span>
        </span>
      )}
    </div>
  );
}
