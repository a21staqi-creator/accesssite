import React from 'react';
import { AccessBrandLogo } from './AccessBrandLogo';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'header' | 'full' | 'icon';
  animated?: boolean;
  priority?: boolean;
}

export function Logo({
  size = 'md',
  variant = 'header',
  animated = false,
  priority = false,
}: LogoProps) {
  if (variant === 'full') {
    const widthClass =
      size === 'sm' ? 'w-44' : size === 'lg' ? 'w-72 sm:w-80' : 'w-56';
    return (
      <AccessBrandLogo
        variant="full"
        animated={animated}
        priority={priority}
        className={widthClass}
      />
    );
  }

  if (variant === 'icon') {
    const iconSize = size === 'sm' ? 'w-10' : size === 'lg' ? 'w-20' : 'w-14';
    return (
      <AccessBrandLogo
        variant="icon"
        animated={animated}
        priority={priority}
        className={iconSize}
      />
    );
  }

  return (
    <AccessBrandLogo
      variant="header"
      animated={animated}
      priority={priority}
      className={size === 'sm' ? 'scale-90 origin-left' : ''}
    />
  );
}
