import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { db } from '@/src/providers/auth-provider';
import { deleteFile } from '@/src/hooks/file-uploader/delete-file';

interface DeleteChatMessageProps {
  userId: string;
  messageId: string;
  attachmentPath?: string | null;
}

export const deleteChatMessage = async ({
  userId,
  messageId,
  attachmentPath,
}: DeleteChatMessageProps) => {
  const chatRef = doc(db, 'chat', userId);
  const messageRef = doc(db, 'chat', userId, 'message', messageId);
  const messagesRef = collection(db, 'chat', userId, 'message');

  await deleteDoc(messageRef);

  const q = query(messagesRef, orderBy('createdAt', 'desc'), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    const lastMsg = querySnapshot.docs[0].data();

    await updateDoc(chatRef, {
      'message.lastMessageText': lastMsg.text || '',
      'message.lastMessageSenderId': lastMsg.senderId || '',
      'message.lastMessageSenderType': lastMsg.senderType || '',
      'message.updatedAt': lastMsg.createdAt,
      'message.lastMessageAttachment.fileUrl':
        lastMsg.attachment?.fileUrl || '',
      'message.lastMessageAttachment.fileType':
        lastMsg.attachment?.fileType || '',
    });
  } else {
    await updateDoc(chatRef, {
      'message.lastMessageText': '',
      'message.lastMessageAttachment.fileUrl': '',
      'message.lastMessageAttachment.fileType': '',
    });
  }

  if (attachmentPath) {
    try {
      await deleteFile({ path: attachmentPath });
    } catch (error) {
      console.error('Failed to clean up chat attachment:', error);
    }
  }
};
