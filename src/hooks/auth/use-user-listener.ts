'use client';

import { ActionDispatch, RefObject, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/src/providers/auth-provider';
import {
  AuthContextActionType,
  AuthContextStateType,
  MyUserType,
  UserType,
} from '@/src/types/global';

interface UseAuthListenerProps {
  state: Partial<AuthContextStateType>;
  dispatch: ActionDispatch<
    [
      action: {
        payload: Partial<AuthContextStateType>;
        type: AuthContextActionType;
      },
    ]
  >;
  unsubDocRef: RefObject<(() => void) | null>;
}

export const useUserListener = ({
  dispatch,
  unsubDocRef,
}: UseAuthListenerProps) => {
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (unsubDocRef.current) {
        unsubDocRef.current();
        unsubDocRef.current = null;
      }

      if (!currentUser) {
        dispatch({
          type: 'INITIALIZE',
          payload: {
            user: null,
            isAuthenticated: false,
            isLoading: null,
            isInitialized: true,
          },
        });
        return;
      }

      const ref = doc(db, 'users', currentUser.uid);

      unsubDocRef.current = onSnapshot(
        ref,
        (snap) => {
          const profile = snap.exists() ? snap.data() : {};

          const nextUser: MyUserType = {
            userId: currentUser.uid,
            email: currentUser.email ?? null,
            photo: profile.photo ?? null,
            userName: profile.userName ?? null,
            birthday: profile.birthday ?? null,
            userType: profile.userType ?? UserType.Client,
            isActive: profile.isActive ?? true,
            createdAt: profile.createdAt ?? null,
            isGuest: profile.isGuest ?? false,
            payment: {
              isPaid: profile?.payment?.isPaid ?? false,
              freeTrialEnabled: profile?.payment?.freeTrialEnabled ?? false,
              planType: profile?.payment?.planType ?? null,
              subscriptionId: profile?.payment?.subscriptionId ?? null,
              trialEnd: profile?.payment?.trialEnd ?? null,
              createdAt: profile?.payment?.createdAt ?? null,
              endAt: profile?.payment?.endAt ?? null,
            },
          };

          dispatch({
            type: 'INITIALIZE',
            payload: {
              user: nextUser,
              isAuthenticated: true,
              isLoading: null,
              isInitialized: true,
            },
          });
        },

        (error) => {
          console.error('User listener error:', error);
          dispatch({
            type: 'INITIALIZE',
            payload: {
              user: null,
              isAuthenticated: false,
              isLoading: null,
              isInitialized: true,
            },
          });
        }
      );
    });

    return () => {
      unsubscribeAuth();

      if (unsubDocRef.current) {
        unsubDocRef.current();
        unsubDocRef.current = null;
      }
    };
  }, [dispatch, unsubDocRef]);
};
