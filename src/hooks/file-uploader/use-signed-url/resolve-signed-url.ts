import { supabase } from '@/configs/supabase';
import {
  DEFAULT_TTL_SECONDS,
  EXPIRY_BUFFER_MS,
  inFlightRequests,
  signedUrlCache,
} from './data';
import { primeSignedUrlCache } from './prime-signed-url-cache';

export const resolveSignedUrl = async (
  path: string
): Promise<string | null> => {
  const cached = signedUrlCache.get(path);

  if (cached && cached.expiresAt - EXPIRY_BUFFER_MS > Date.now()) {
    return cached.url;
  }

  const existingRequest = inFlightRequests.get(path);

  if (existingRequest) {
    return existingRequest;
  }

  const request = (async () => {
    try {
      const { data, error } = await supabase.storage
        .from('uploads')
        .createSignedUrl(path, DEFAULT_TTL_SECONDS);

      if (error || !data?.signedUrl) {
        return null;
      }

      primeSignedUrlCache({ path, url: data.signedUrl });

      return data.signedUrl;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(path);
    }
  })();

  inFlightRequests.set(path, request);

  return request;
};
