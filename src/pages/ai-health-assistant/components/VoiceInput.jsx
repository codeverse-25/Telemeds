import React, { useState, useEffect } from 'react';

import Button from '../../../components/ui/Button';

const VoiceInput = ({ onVoiceInput, currentLanguage = 'en', isListening = false, onToggleListening }) => {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          speak: 'बोलें',
          listening: 'सुन रहे हैं...',
          notSupported: 'आवाज़ इनपुट समर्थित नहीं है'
        };
      case 'pa':
        return {
          speak: 'ਬੋਲੋ',
          listening: 'ਸੁਣ ਰਹੇ ਹਾਂ...',
          notSupported: 'ਆਵਾਜ਼ ਇਨਪੁਟ ਸਮਰਥਿਤ ਨਹੀਂ ਹੈ'
        };
      default:
        return {
          speak: 'Speak',
          listening: 'Listening...',
          notSupported: 'Voice input not supported'
        };
    }
  };

  const text = getLanguageText();

  if (!isSupported) {
    return (
      <div className="text-center py-4">
        <p className="text-sm text-text-secondary">{text?.notSupported}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-3">
      <Button
        variant={isListening ? "destructive" : "default"}
        size="lg"
        onClick={onToggleListening}
        className={`w-16 h-16 rounded-full ${
          isListening ? 'animate-pulse bg-emergency-red hover:bg-emergency-red/90' : ''
        }`}
        iconName={isListening ? "MicOff" : "Mic"}
        iconSize={24}
      />
      <p className={`text-sm font-medium ${
        isListening ? 'text-primary animate-pulse' : 'text-text-secondary'
      }`}>
        {isListening ? text?.listening : text?.speak}
      </p>
      {isListening && (
        <div className="flex space-x-1">
          <div className="w-2 h-8 bg-primary rounded-full animate-pulse"></div>
          <div className="w-2 h-6 bg-primary/70 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-10 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-4 bg-primary/70 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
          <div className="w-2 h-7 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      )}
    </div>
  );
};

export default VoiceInput;