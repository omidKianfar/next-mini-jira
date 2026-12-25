import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/src/providers/auth-provider';
import { deleteFile } from '@/src/hooks/file-uploader/delete-file';

interface DeleteTaskProps {
  taskId: string;
  attachmentPath?: string | null;
}

export const deleteTask = async ({
  taskId,
  attachmentPath,
}: DeleteTaskProps) => {
  const ref = doc(db, 'tasks', taskId);

  await deleteDoc(ref);

  if (attachmentPath) {
    try {
      await deleteFile({ path: attachmentPath });
    } catch (error) {
      console.error('Failed to clean up task attachment:', error);
    }
  }
};
