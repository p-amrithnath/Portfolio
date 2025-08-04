import React from 'react';
import { motion } from 'framer-motion';
import { useCustomCursor } from '../hooks/useCustomCursor';
import { useCursor } from '../context/CursorContext';

const CustomCursor = () => {
  const { position, isPointer } = useCustomCursor();
  const { cursorText, cursorVariant } = useCursor();

  const variants = {
    default: {
      scale: 1,
      opacity: 1,
    },
    hover: {
      scale: 1.5,
      opacity: 0.8,
    },
    click: {
      scale: 0.8,
      opacity: 1,
    },
  };

  return (
    <>
      {/* Cursor Dot */}
      <motion.div
        className="cursor-dot"
        style={{
          left: position.x - 4,
          top: position.y - 4,
        }}
        variants={variants}
        animate={isPointer ? 'hover' : 'default'}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      />

      {/* Cursor Outline */}
      <motion.div
        className="cursor-outline"
        style={{
          left: position.x - 16,
          top: position.y - 16,
        }}
        variants={variants}
        animate={isPointer ? 'hover' : 'default'}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
      />

      {/* Cursor Prompt */}
      {cursorText && (
        <motion.div
          className="cursor-prompt show"
          style={{
            left: position.x,
            top: position.y - 40,
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {cursorText}
        </motion.div>
      )}
    </>
  );
};

export default CustomCursor; 