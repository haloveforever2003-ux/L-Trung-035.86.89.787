
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { startChat } from './services/geminiService';
import type { ChatMessage } from './types';
import { MessageRole } from './types';
import ChatHeader from './components/ChatHeader';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const chatSession = startChat();
      setChat(chatSession);
       setMessages([
        {
          role: MessageRole.MODEL,
          text: 'Chào bạn, mình là Lê Trung, trợ lý AI. Mình có thể giúp gì cho bạn hôm nay?',
        },
      ]);
    } catch (e) {
        if (e instanceof Error) {
            setError(e.message);
        } else {
            setError("An unknown error occurred during initialization.");
        }
        console.error("Initialization error:", e);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSendMessage = useCallback(async (newMessageText: string) => {
    if (!chat || isLoading || !newMessageText.trim()) {
      return;
    }

    setIsLoading(true);
    setError(null);

    const userMessage: ChatMessage = { role: MessageRole.USER, text: newMessageText };
    setMessages(prevMessages => [...prevMessages, userMessage]);

    try {
      const stream = await chat.sendMessageStream({ message: newMessageText });
      
      let modelResponse = '';
      setMessages(prev => [...prev, { role: MessageRole.MODEL, text: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: MessageRole.MODEL, text: modelResponse };
          return newMessages;
        });
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error('Error sending message:', e);
      setError(`Sorry, something went wrong. ${errorMessage}`);
      // Remove the empty model message placeholder on error
      setMessages(prev => prev.filter(m => m.text !== ''));
    } finally {
      setIsLoading(false);
    }
  }, [chat, isLoading]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="flex flex-col h-full md:h-[90vh] w-full md:max-w-md bg-white shadow-xl rounded-lg overflow-hidden">
        <ChatHeader />
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))}
          {isLoading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
        {error && (
            <div className="p-4 text-center text-red-500 bg-red-100">
                <p>{error}</p>
            </div>
        )}
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default App;
