import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveMediaUrl } from '../utils/storyStorage';

export function useResolvedMediaUrl(url: string): string {
  const [resolved, setResolved] = useState<string>(
    url && !url.startsWith('idb://') ? url : ''
  );

  useEffect(() => {
    let active = true;
    let createdObjectUrl = '';

    if (!url) {
      setResolved('');
      return;
    }

    if (!url.startsWith('idb://')) {
      setResolved(url);
      return;
    }

    resolveMediaUrl(url).then((nextUrl) => {
      if (!active) {
        if (nextUrl.startsWith('blob:')) URL.revokeObjectURL(nextUrl);
        return;
      }
      if (nextUrl.startsWith('blob:')) {
        createdObjectUrl = nextUrl;
      }
      setResolved(nextUrl);
    });

    return () => {
      active = false;
      if (createdObjectUrl) URL.revokeObjectURL(createdObjectUrl);
    };
  }, [url]);

  return resolved;
}

interface ResolvedImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResolvedImage: React.FC<ResolvedImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Image unavailable',
}) => {
  const resolved = useResolvedMediaUrl(src);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src, resolved]);

  if (!src || (!resolved && !src.startsWith('idb://')) || errored) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0D4F2C]/8 text-[#0D4F2C]/45 p-4 text-center">
        <ImageOff className="w-6 h-6 mb-1.5" />
        <span className="font-mono text-[10px] uppercase tracking-wider">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  if (!resolved) {
    return <div className="w-full h-full bg-[#0D4F2C]/6 animate-pulse" />;
  }

  return (
    <img
      src={resolved}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};
