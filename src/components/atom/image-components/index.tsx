'use client';

import Image from 'next/image';
import { useSignedUrl } from '@/src/hooks/file-uploader/use-signed-url';

interface MyImageProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  wrapperClass?: string;
  sizes?: string;
  priority?: boolean;
  onClick?: () => void;
}

const MyImage = ({
  src,
  alt,
  width,
  height,
  fill,
  className,
  wrapperClass,
  sizes,
  priority,
  onClick,
}: MyImageProps) => {
  const resolvedSrc = useSignedUrl(src);

  return (
    <div className={wrapperClass}>
      {resolvedSrc ? (
        <Image
          src={resolvedSrc}
          alt={alt || ''}
          width={width}
          height={height}
          fill={fill}
          className={className}
          onClick={onClick}
          sizes={sizes}
          priority={priority}
        />
      ) : null}
    </div>
  );
};

export default MyImage;
