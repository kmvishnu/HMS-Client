import React from 'react';
import { cn } from './Button';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({ className, hover = true, children, ...props }) => {
  return (
    <div
      className={cn(
        'rounded-3xl border border-slate-100 bg-white overflow-hidden',
        hover && 'transition-all duration-300 hover:shadow-xl hover:border-slate-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
