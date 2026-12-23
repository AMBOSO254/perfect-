import React from 'react';
import { Leaf } from 'lucide-react';
import { SupplementProduct } from '../types/wellness';

interface ProductPhotoProps {
  product: SupplementProduct;
  className?: string;
  imgClassName?: string;
  compact?: boolean;
}

export const ProductPhoto: React.FC<ProductPhotoProps> = ({
  product,
  className = '',
  imgClassName = '',
  compact = false,
}) => {
  if (!product.image) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#F4F1E8] text-[#0D4F2C] text-center ${
          compact ? 'p-1.5' : 'p-6 gap-2.5'
        } ${className}`}
        role="img"
        aria-label={`${product.name} product photo coming soon`}
      >
        <div
          className={`rounded-full bg-[#0D4F2C]/10 flex items-center justify-center ${
            compact ? 'w-7 h-7' : 'w-12 h-12'
          }`}
        >
          <Leaf className={compact ? 'w-3.5 h-3.5 text-[#0D4F2C]' : 'w-6 h-6 text-[#0D4F2C]'} />
        </div>
        {!compact && (
          <div className="space-y-0.5 max-w-[190px]">
            <p className="text-sm font-extrabold leading-tight">{product.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#0D4F2C]/60">
              Official photo coming soon
            </p>
          </div>
        )}
      </div>
    );
  }

  const fitClass =
    product.imageFit === 'cover-bottom'
      ? 'object-cover object-bottom'
      : 'object-contain';

  return (
    <div
      className={`w-full h-full bg-[#F5F4F2] flex items-center justify-center overflow-hidden ${
        product.imageFit === 'cover-bottom' ? '' : compact ? 'p-0.5' : 'p-2'
      } ${className}`}
    >
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        className={`w-full h-full ${fitClass} ${imgClassName}`}
      />
    </div>
  );
};
