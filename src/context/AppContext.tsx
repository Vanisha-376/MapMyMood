import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, WhitelistItem, UserPost } from '@/types';
import { samplePosts } from '@/data/posts';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  whitelist: WhitelistItem[];
  addToWhitelist: (item: WhitelistItem) => void;
  removeFromWhitelist: (id: string) => void;
  isInWhitelist: (id: string) => boolean;
  posts: UserPost[];
  addPost: (post: UserPost) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [whitelist, setWhitelist] = useState<WhitelistItem[]>([]);
  const [posts, setPosts] = useState<UserPost[]>(samplePosts);

  const addToWhitelist = (item: WhitelistItem) => {
    if (!whitelist.find((w) => w.id === item.id)) {
      setWhitelist((prev) => [...prev, { ...item, addedAt: new Date().toISOString() }]);
    }
  };

  const removeFromWhitelist = (id: string) => {
    setWhitelist((prev) => prev.filter((item) => item.id !== id));
  };

  const isInWhitelist = (id: string) => {
    return whitelist.some((item) => item.id === id);
  };

  const addPost = (post: UserPost) => {
    setPosts((prev) => [post, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        whitelist,
        addToWhitelist,
        removeFromWhitelist,
        isInWhitelist,
        posts,
        addPost,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
