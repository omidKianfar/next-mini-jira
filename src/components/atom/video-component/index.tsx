'use client';

import { useSignedUrl } from '@/src/hooks/file-uploader/use-signed-url';

interface MyVideoProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}

const MyVideo = ({
  src,
  alt,
  width = 500,
  height = 300,
  className = '',
}: MyVideoProps) => {
  const resolvedSrc = useSignedUrl(src);

  if (!resolvedSrc) {
    return null;
  }

  return (
    <video
      src={resolvedSrc}
      controls
      width={width}
      height={height}
      crossOrigin="anonymous"
      onError={() => console.error('Failed to load video:', resolvedSrc)}
      className={`border object-contain ${className}`}
    >
      {alt && <track kind="captions" label={alt} />}
    </video>
  );
};

export default MyVideo;
