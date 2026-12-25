import { supabase } from '@/configs/supabase';
import { extractStoragePath } from './extract-storage-path';
import { DeleteUploadedFileProps } from '../type';

export const deleteFile = async ({ path }: DeleteUploadedFileProps) => {
  if (!path) return;

  const storagePath = extractStoragePath(path);

  if (!storagePath) return;

  const { data, error } = await supabase.storage
    .from('uploads')
    .remove([storagePath]);

  if (error) {
    console.error('Failed to delete file from Supabase:', storagePath, error);

    return;
  }

  if (!data || data.length === 0) {
    console.warn(
      'Supabase remove returned 0 deleted files (check path or DELETE/SELECT RLS policies):',
      storagePath
    );
  }
};
