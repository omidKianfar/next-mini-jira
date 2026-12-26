'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/src/hooks/auth/use-auth';
import { useChat } from '@/src/hooks/chat/use-chat';
import { useEditor } from '@/src/hooks/editor/use-editor';
import { MessgesRead } from '@/src/libs/chat/read-message';
import ChatHeader from '../../molecule/headers/chat-header';
import ChatMessages from '../../organisms/chat/messages';
import ChatInput from '../../organisms/chat/input';
import { MenuType, UserType } from '@/src/types/global';

const SupportComponent = () => {
  const pathname = usePathname();
  const chat = useChat();
  const { user } = useAuth();
  const { setEditorOutput, resetEditor } = useEditor();

  const [showMenu, setShowMenu] = useState<boolean>(true);
  const [editorKey, setEditorKey] = useState<number>(0);
  const [editMessageId, setEditMessageId] = useState<string | null>(null);
  const [Menu, setMenu] = useState<MenuType>('text');

  const isAdmin = user?.userType === UserType.Admin;
  const activeChatId = !isAdmin ? user?.userId : chat.chatId;

  useEffect(() => {
    if (!activeChatId) return;

    MessgesRead({
      chatId: activeChatId,
      senderType: !isAdmin ? UserType.Admin : UserType.Client,
    });
  }, [activeChatId, isAdmin, chat.messages.length]);

  useEffect(() => {
    if (!activeChatId) return;

    resetEditor();
  }, [activeChatId]);

  const handleTemplateSelect = (content: string) => {
    setEditorOutput?.(content);
    setEditorKey((prev) => prev + 1);
    setShowMenu(true);
    setMenu('text');
  };

  if (!chat) {
    throw new Error('ChatContext is not available!');
  }

  return (
    <div
      className={`lg:pt[40px] relative w-full overflow-hidden rounded-md border border-gray-300 bg-white pt-[60px] shadow-md lg:h-[calc(100vh-110px)] ${pathname.includes('admin') ? 'h-[calc(100vh-150px)]' : 'h-[calc(100vh-90px)]'} `}
    >
      <ChatHeader userChat={chat.userChat} currentUser={user} />

      <ChatMessages
        messages={chat.messages}
        showMenu={showMenu}
        handleTemplateSelect={handleTemplateSelect}
        editMessageId={editMessageId}
        setEditMessageId={setEditMessageId}
        userChat={chat.userChat}
      />

      <ChatInput
        setShowMenu={setShowMenu}
        showMenu={showMenu}
        editorKey={editorKey}
        editMessageId={editMessageId}
        setEditMessageId={setEditMessageId}
        Menu={Menu}
        setMenu={setMenu}
      />
    </div>
  );
};

export default SupportComponent;
