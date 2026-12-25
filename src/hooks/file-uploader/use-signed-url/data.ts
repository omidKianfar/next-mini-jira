import { CacheEntry } from '../type';

const DEFAULT_TTL_SECONDS = 60 * 60;
const EXPIRY_BUFFER_MS = 60 * 1000;

const signedUrlCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<string | null>>();

export {
  DEFAULT_TTL_SECONDS,
  EXPIRY_BUFFER_MS,
  signedUrlCache,
  inFlightRequests,
};
