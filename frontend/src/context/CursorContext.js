import React, { createContext, useContext, useState } from 'react';

const CursorContext = createContext();

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
};

export const CursorProvider = ({ children }) => {
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default');

  const mouseEnterHandler = (text, variant = 'default') => {
    setCursorText(text);
    setCursorVariant(variant);
  };

  const mouseLeaveHandler = () => {
    setCursorText('');
    setCursorVariant('default');
  };

  const value = {
    cursorText,
    cursorVariant,
    mouseEnterHandler,
    mouseLeaveHandler,
  };

  return (
    <CursorContext.Provider value={value}>
      {children}
    </CursorContext.Provider>
  );
}; 