import type { ImgHTMLAttributes } from 'react';

export interface LogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /** 'full' = wordmark lengkap, 'icon' = gantungan + angka 21 untuk ukuran kecil */
  variant?: 'full' | 'icon';
}

export function Logo({ variant = 'full', className = 'h-6 w-auto', alt = 'Laundry 21', ...props }: LogoProps) {
  return (
    <img
      src={variant === 'icon' ? '/logo-icon.webp' : '/logo.webp'}
      alt={alt}
      className={className}
      draggable={false}
      {...props}
    />
  );
}
