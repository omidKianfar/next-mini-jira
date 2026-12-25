const SUPABASE_STORAGE_PATH_PATTERN =
  /\/storage\/v1\/object\/(?:sign|public)\/uploads\/([^?]+)/;

export const extractStoragePath = (value: string): string | null => {
  const trimmed = value.trim();

  if (!trimmed) return null;

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    const match = trimmed.match(SUPABASE_STORAGE_PATH_PATTERN);

    return match ? decodeURIComponent(match[1]) : null;
  }

  return trimmed.replace(/^\/+/, '');
};
