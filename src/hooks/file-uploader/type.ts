type fileType = 'image' | 'video' | 'file' | 'voice';

interface uploadProps {
  file: File;
  avatar?: boolean;
  userId?: string;
}

interface DeleteUploadedFileProps {
  path: string | null | undefined;
}

interface uploadWithProgressProps {
  signedUrl: string;
  file: File;
  onProgress: (p: number) => void;
  xhrRef: React.MutableRefObject<XMLHttpRequest | null>;
}

type FileUploaderOptions = {
  accept?: string[];
  except?: string[];
  signedUrlExpiresIn?: number;
  maxSizeMB?: number;
};

interface CacheEntry {
  url: string;
  expiresAt: number;
}
interface primeSignedUrlCacheProps {
  path: string;
  url: string;
  ttlSeconds?: number;
}

export type {
  fileType,
  uploadProps,
  DeleteUploadedFileProps,
  uploadWithProgressProps,
  FileUploaderOptions,
  CacheEntry,
  primeSignedUrlCacheProps,
};
