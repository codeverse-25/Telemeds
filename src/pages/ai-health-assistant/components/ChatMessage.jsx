import React from 'react';
import Icon from '../../../components/AppIcon';

const ChatMessage = ({ message, isUser, timestamp, isTyping = false }) => {
  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (isTyping) {
    return (
      <div className="flex items-start space-x-3 mb-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-cultural-gradient rounded-full flex items-center justify-center">
            <Icon name="Bot" size={20} color="white" />
          </div>
        </div>
        <div className="flex-1 max-w-xs lg:max-w-md">
          <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start space-x-3 mb-4 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={20} color="white" />
          </div>
        ) : (
          <div className="w-10 h-10 bg-cultural-gradient rounded-full flex items-center justify-center">
            <Icon name="Bot" size={20} color="white" />
          </div>
        )}
      </div>
      
      <div className="flex-1 max-w-xs lg:max-w-md">
        <div className={`rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-primary text-white rounded-tr-sm' :'bg-card border border-border rounded-tl-sm'
        }`}>
          <p className={`text-sm leading-relaxed ${isUser ? 'text-white' : 'text-text-primary'}`}>
            {message}
          </p>
        </div>
        {timestamp && (
          <p className={`text-xs text-text-secondary mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {formatTime(timestamp)}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;