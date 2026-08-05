import React, { createContext, useContext, useState, useMemo } from 'react';

const PostContext = createContext(null);

const initialState = {
  photos: [],
  category: null,
  title: '',
  description: '',
  price: '',
  negotiable: false,
  condition: 'New',
  location: 'Village Pipariya, Tehsil Itarsi',
  contact: '+91 98XXX X4321',
};

export const PostProvider = ({ children }) => {
  const [postData, setPostData] = useState(initialState);

  const updatePost = updates => {
    setPostData(prev => ({ ...prev, ...updates }));
  };

  const resetPost = () => setPostData(initialState);

  const value = useMemo(
    () => ({ postData, updatePost, resetPost }),
    [postData],
  );

  return (
    <PostContext.Provider value={value}>{children}</PostContext.Provider>
  );
};

export const usePost = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePost must be used within PostProvider');
  }
  return context;
};
