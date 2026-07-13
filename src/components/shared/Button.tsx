import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  style?: React.CSSProperties;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ to, onClick, variant = 'primary', children, className = '', type = 'button', style, disabled }) => {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  const combinedClass = `${baseClass} ${className} ${disabled ? 'disabled-btn' : ''}`.trim();

  if (to) {
    if (to.startsWith('http') || to.startsWith('mailto')) {
      return (
        <a href={to} className={combinedClass} style={style}>
          {children}
        </a>
      );
    }
    return (
      <Link to={to} className={combinedClass} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClass} style={style} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
