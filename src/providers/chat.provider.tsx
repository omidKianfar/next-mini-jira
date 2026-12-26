'use client';

import { createContext, ReactNode, useEffect, useMemo, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '../hooks/auth/use-auth';
import { useUserListenerById } from '../hooks/users/use-user-listener-by-id';
import { ChatMessagesListener } from '../libs/chat/messages-listener';
import {
  ChatContextType,
  ChatMessage,
  MyUserType,
  UserType,
} from '../types/global';

export const ChatContext = createContext<ChatContextType | undefined>(
  undefined
);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const chatId = searchParams.get('chatId');

  const { user: currentUser } = useAuth();

  const isAdminChatRoute =
    currentUser?.userType === UserType.Admin &&
    pathname.includes('/admin/support/chat');

  const { user: userChat } = useUserListenerById(
    isAdminChatRoute ? chatId : null
  );

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    if (!currentUser) {
      setMessages([]);
      return;
    }

    const finalUser = isAdminChatRoute
      ? (userChat as MyUserType | null)
      : (currentUser as MyUserType | null);

    if (!finalUser?.userId) {
      setMessages([]);
      return;
    }

    const unsubscribeFirestore = ChatMessagesListener({
      user: finalUser,
      onReceive: (nextMessages) => {
        setMessages(nextMessages);
      },
    });

    return () => unsubscribeFirestore();
  }, [currentUser, userChat, isAdminChatRoute]);

  const contextValue = useMemo(
    () => ({ messages, chatId, userChat }),
    [messages, chatId, userChat]
  );

  return (
    <ChatContext.Provider value={contextValue}>{children}</ChatContext.Provider>
  );
};
