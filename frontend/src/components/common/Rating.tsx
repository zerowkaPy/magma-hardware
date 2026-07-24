import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  max?: number;
  size?: number;
  showText?: boolean;
  count?: number;
}

export const Rating: React.FC<RatingProps> = ({
  value,
  max = 5,
  size = 14,
  showText = false,
  count,
}) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={
              i < Math.floor(value)
                ? 'text-magma-amber fill-magma-amber'
                : i < value
                ? 'text-magma-amber fill-magma-amber/50'
                : 'text-obsidian-600 fill-obsidian-800'
            }
          />
        ))}
      </div>
      {showText && (
        <span className="text-xs font-mono font-medium text-gray-300 ml-0.5">
          {value.toFixed(1)} {count !== undefined && <span className="text-gray-500">({count})</span>}
        </span>
      )}
    </div>
  );
};