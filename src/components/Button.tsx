import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANTS: Record<ButtonVariant, React.CSSProperties> = {
  primary: { background: '#6366f1', color: '#fff', border: '1px solid #6366f1' },
  secondary: { background: '#fff', color: '#374151', border: '1px solid #e5e7eb' },
  danger: { background: '#ef4444', color: '#fff', border: '1px solid #ef4444' },
  ghost: { background: 'transparent', color: '#6366f1', border: '1px solid transparent' },
};

const SIZES: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '6px 12px', fontSize: 13, borderRadius: 6 },
  md: { padding: '9px 18px', fontSize: 14, borderRadius: 8 },
  lg: { padding: '12px 24px', fontSize: 16, borderRadius: 10 },
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary', size = 'md', loading = false, fullWidth = false,
  leftIcon, rightIcon, children, disabled, style, ...rest
}) => {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, cursor: disabled || loading ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit', fontWeight: 500, transition: 'opacity 0.15s',
    opacity: disabled || loading ? 0.6 : 1,
    width: fullWidth ? '100%' : undefined,
    ...VARIANTS[variant], ...SIZES[size], ...style,
  };

  return (
    <button style={base} disabled={disabled || loading} {...rest}>
      {loading && <span>⏳</span>}
      {!loading && leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
};
