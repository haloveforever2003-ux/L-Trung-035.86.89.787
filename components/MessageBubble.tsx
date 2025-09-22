
import React from 'react';
import type { ChatMessage } from '../types';
import { MessageRole } from '../types';

interface MessageBubbleProps {
  message: ChatMessage;
}

const ModelAvatar: React.FC = () => (
     <img
        className="w-8 h-8 rounded-full"
        src="https://picsum.photos/seed/letrung/200"
        alt="Lê Trung's avatar"
    />
);

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white self-end'
    : 'bg-gray-200 text-gray-800 self-start';
  
  const containerClasses = isUser
    ? 'flex justify-end'
    : 'flex justify-start items-end space-x-2';

  return (
    <div className={containerClasses}>
      {!isUser && <ModelAvatar />}
      <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${bubbleClasses}`} style={{ overflowWrap: 'break-word' }}>
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default MessageBubble;
