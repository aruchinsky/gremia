import { ImgHTMLAttributes } from 'react'

interface AppLogoIconProps extends ImgHTMLAttributes<HTMLImageElement> {
  variant?: 'light' | 'dark'
}

export default function AppLogoIcon({
  variant = 'light',
  className = '',
  ...props
}: AppLogoIconProps) {
  const src =
    variant === 'dark'
      ? '/images/logo-adf-dark.png'
      : '/images/logo-adf-light.png'

  return (
    <img
      src={src}
      alt="Agremiación del Docente Formosa"
      className={`object-contain ${className}`}
      {...props}
    />
  )
}
