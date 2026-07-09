import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: Size;
  cta?: boolean;
}

type Size = ButtonSize;

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    as?: 'button';
    href?: never;
    to?: never;
  };

type ButtonAsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    as: 'a';
    href: string;
    to?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<LinkProps, keyof BaseProps> & {
    as: 'link';
    to: string;
    href?: never;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
  success: 'btn-success',
  warning: 'btn-warning',
  danger: 'btn-danger',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-2 text-xs',
  md: 'px-7 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>((props, ref) => {
  const {
    variant = 'primary',
    size = 'md',
    cta,
    className = '',
    children,
    ...rest
  } = props;

  const isPrimary = variant === 'primary';
  const shouldMarkCta = cta !== false && isPrimary;

  const baseClasses = `${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();

  const ctaProps = shouldMarkCta ? { 'data-cta': 'primary' } : {};

  if ('as' in rest && rest.as === 'a') {
    const { as: _, href, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={baseClasses}
        {...ctaProps}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  if ('as' in rest && rest.as === 'link') {
    const { as: _, to, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        to={to}
        className={baseClasses}
        {...ctaProps}
        {...linkRest}
      >
        {children}
      </Link>
    );
  }

  const { as: _, ...buttonRest } = rest as ButtonAsButton;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={baseClasses}
      {...ctaProps}
      {...buttonRest}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
export type { ButtonProps, ButtonVariant, ButtonSize };
