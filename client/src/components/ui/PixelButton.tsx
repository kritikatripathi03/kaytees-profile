import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface PixelButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  ariaLabel?: string;
}

interface ActionButtonProps extends PixelButtonBaseProps {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  to?: never;
  href?: never;
}

interface RouterLinkProps extends PixelButtonBaseProps {
  to: string;
  href?: never;
  onClick?: never;
}

interface ExternalLinkProps extends PixelButtonBaseProps {
  href: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  to?: never;
  onClick?: never;
}

export type PixelButtonProps = ActionButtonProps | RouterLinkProps | ExternalLinkProps;

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'pixel-btn pixel-btn-primary',
  secondary: 'pixel-btn pixel-btn-secondary',
  ghost: 'pixel-btn pixel-btn-ghost',
};

export function PixelButton(props: PixelButtonProps) {
  const { children, variant = 'primary', className = '', ariaLabel } = props;
  const classes = `${VARIANT_CLASS[variant]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isExternal = props.target === '_blank';
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
        download={props.download}
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
