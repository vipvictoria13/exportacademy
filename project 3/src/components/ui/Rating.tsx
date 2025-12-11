import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

const Rating: React.FC<RatingProps> = ({
  value,
  max = 5,
  size = 'md',
  showValue = true,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-2.5 w-2.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const valueSizeClasses = {
    sm: 'text-[10px]',
    md: 'text-sm',
    lg: 'text-base',
  };

  const stars = Array.from({ length: max }, (_, i) => (
    <Star
      key={i}
      className={`${sizeClasses[size]} ${i < Math.floor(value) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
    />
  ));

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex">
        {stars}
      </div>
      {showValue && (
        <span className={`${valueSizeClasses[size]} font-medium text-gray-700 ml-0.5`}>
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default Rating;