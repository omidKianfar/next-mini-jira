import { DEFAULT_TTL_SECONDS, signedUrlCache } from './data';
import { primeSignedUrlCacheProps } from '../type';

export const primeSignedUrlCache = ({
  path,
  url,
  ttlSeconds = DEFAULT_TTL_SECONDS,
}: primeSignedUrlCacheProps) => {
  signedUrlCache.set(path, {
    url,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
};
