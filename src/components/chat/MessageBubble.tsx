import React from 'react';
import { Message } from '../../types';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  return (
    <div
      className={`max-w-[70%] rounded-2xl p-4 shadow-sm whitespace-pre-wrap`}
      style={
        message.sender === 'user'
          ? { backgroundColor: '#852E4E', color: '#FFFFFF' }
          : { backgroundColor: '#FFFFFF', color: '#4C1D3D' }
      }
    >
      {message.content}
    </div>
  );
};
