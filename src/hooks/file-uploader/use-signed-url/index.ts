'use client';

import { useEffect, useState } from 'react';
import { EXPIRY_BUFFER_MS, signedUrlCache } from './data';
import { isDirectUrlOrLocalPath } from './is-direct-url-or-local-path';
import { resolveSignedUrl } from './resolve-signed-url';

export const useSignedUrl = (
  pathOrUrl: string | null | undefined
): string | null => {
  const isDirect = Boolean(pathOrUrl && isDirectUrlOrLocalPath(pathOrUrl));

  const [resolvedUrl, setResolvedUrl] = useState<string | null>(() => {
    if (!pathOrUrl) return null;
    if (isDirect) return pathOrUrl;

    const cached = signedUrlCache.get(pathOrUrl);

    if (cached && cached.expiresAt - EXPIRY_BUFFER_MS > Date.now()) {
      return cached.url;
    }

    return null;
  });

  useEffect(() => {
    if (!pathOrUrl) {
      setResolvedUrl(null);

      return;
    }

    if (isDirectUrlOrLocalPath(pathOrUrl)) {
      setResolvedUrl(pathOrUrl);

      return;
    }

    const cached = signedUrlCache.get(pathOrUrl);

    if (cached && cached.expiresAt - EXPIRY_BUFFER_MS > Date.now()) {
      setResolvedUrl(cached.url);

      return;
    }

    let cancelled = false;

    setResolvedUrl(null);

    resolveSignedUrl(pathOrUrl).then((signedUrl) => {
      if (!cancelled) {
        setResolvedUrl(signedUrl);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pathOrUrl]);

  return isDirect ? (pathOrUrl ?? null) : resolvedUrl;
};
