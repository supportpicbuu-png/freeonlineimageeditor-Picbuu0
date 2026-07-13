import React from 'react';
import Button from './Button';

export interface CardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  badge?: string;
  ctaText?: string;
  ctaLink?: string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ title, description, icon, badge, ctaText, ctaLink, disabled, className = '', style }) => {
  return (
    <div className={`tool-card ${disabled ? 'disabled-card' : ''} ${className}`} style={style}>
      {badge && <div className="card-badge">{badge}</div>}
      {icon && <div className="card-icon">{icon}</div>}
      <h3 className="card-title" style={{ textAlign: 'center' }}>{title}</h3>
      <p className="card-desc" style={{ textAlign: 'center' }}>{description}</p>
      {ctaText && (
        <div style={{ marginTop: 'auto', paddingTop: '20px', textAlign: 'center' }}>
          {disabled ? (
            <span className="btn-ghost disabled-btn full-width" style={{ borderRadius: '100px', display: 'block' }}>{ctaText}</span>
          ) : (
            <Button to={ctaLink} variant="primary" className="full-width" style={{ borderRadius: '100px', padding: '16px 32px', display: 'block', fontSize: '18px' }}>{ctaText}</Button>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;
