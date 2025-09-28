import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import ChatMessage from './components/ChatMessage';
import SymptomCard from './components/SymptomCard';
import VoiceInput from './components/VoiceInput';
import EmergencyAlert from './components/EmergencyAlert';
import HealthEducationCard from './components/HealthEducationCard';
import TrustIndicator from './components/TrustIndicator';

const AIHealthAssistant = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [currentStep, setCurrentStep] = useState('greeting'); // greeting, symptoms, chat, education
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
    
    // Initialize with greeting message
    const greetingMessage = getGreetingMessage(savedLanguage);
    setMessages([{
      id: 1,
      message: greetingMessage,
      isUser: false,
      timestamp: new Date()
    }]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getGreetingMessage = (language) => {
    switch (language) {
      case 'hi':
        return `नमस्ते! मैं आपका AI स्वास्थ्य सहायक हूँ। मैं आपके लक्षणों को समझने और प्रारंभिक सलाह देने में मदद कर सकता हूँ। कृपया याद रखें कि मैं डॉक्टर की सलाह का विकल्प नहीं हूँ।\n\nआप कैसा महसूस कर रहे हैं?`;
      case 'pa':
        return `ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ AI ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਮੈਂ ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਨੂੰ ਸਮਝਣ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਸਲਾਹ ਦੇਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਯਾਦ ਰੱਖੋ ਕਿ ਮੈਂ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਦਾ ਵਿਕਲਪ ਨਹੀਂ ਹਾਂ।\n\nਤੁਸੀਂ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ?`;
      default:
        return `Hello! I'm your AI health companion. I can help you understand your symptoms and provide preliminary guidance. Please remember that I'm not a replacement for professional medical consultation.\n\nHow are you feeling today?`;
    }
  };

  const commonSymptoms = [
    {
      id: 1,
      label: 'Fever',
      labelHi: 'बुखार',
      labelPa: 'ਬੁਖਾਰ',
      description: 'High body temperature, chills',
      descriptionHi: 'तेज बुखार, कंपकंपी',
      descriptionPa: 'ਤੇਜ਼ ਬੁਖਾਰ, ਕੰਬਣੀ',
      icon: 'Thermometer'
    },
    {
      id: 2,
      label: 'Headache',
      labelHi: 'सिरदर्द',
      labelPa: 'ਸਿਰ ਦਰਦ',
      description: 'Pain in head or neck area',
      descriptionHi: 'सिर या गर्दन में दर्द',
      descriptionPa: 'ਸਿਰ ਜਾਂ ਗਰਦਨ ਵਿੱਚ ਦਰਦ',
      icon: 'Brain'
    },
    {
      id: 3,
      label: 'Cough',
      labelHi: 'खांसी',
      labelPa: 'ਖੰਘ',
      description: 'Dry or wet cough',
      descriptionHi: 'सूखी या कफ वाली खांसी',
      descriptionPa: 'ਸੁੱਕੀ ਜਾਂ ਕਫ਼ ਵਾਲੀ ਖੰਘ',
      icon: 'Wind'
    },
    {
      id: 4,
      label: 'Stomach Pain',
      labelHi: 'पेट दर्द',
      labelPa: 'ਪੇਟ ਦਰਦ',
      description: 'Abdominal discomfort',
      descriptionHi: 'पेट में दर्द या बेचैनी',
      descriptionPa: 'ਪੇਟ ਵਿੱਚ ਦਰਦ ਜਾਂ ਬੇਚੈਨੀ',
      icon: 'Activity'
    },
    {
      id: 5,
      label: 'Fatigue',
      labelHi: 'थकान',
      labelPa: 'ਥਕਾਵਟ',
      description: 'Feeling tired or weak',
      descriptionHi: 'थकान या कमजोरी महसूस करना',
      descriptionPa: 'ਥਕਾਵਟ ਜਾਂ ਕਮਜ਼ੋਰੀ ਮਹਿਸੂਸ ਕਰਨਾ',
      icon: 'Battery'
    },
    {
      id: 6,
      label: 'Chest Pain',
      labelHi: 'छाती में दर्द',
      labelPa: 'ਛਾਤੀ ਵਿੱਚ ਦਰਦ',
      description: 'Pain or discomfort in chest',
      descriptionHi: 'छाती में दर्द या बेचैनी',
      descriptionPa: 'ਛਾਤੀ ਵਿੱਚ ਦਰਦ ਜਾਂ ਬੇਚੈਨੀ',
      icon: 'Heart'
    }
  ];

  const healthEducationTopics = [
    {
      id: 1,
      title: 'Seasonal Health Tips',
      titleHi: 'मौसमी स्वास्थ्य सुझाव',
      titlePa: 'ਮੌਸਮੀ ਸਿਹਤ ਸੁਝਾਅ',
      description: 'Stay healthy during different seasons',
      descriptionHi: 'विभिन्न मौसमों में स्वस्थ रहें',
      descriptionPa: 'ਵੱਖ-ਵੱਖ ਮੌਸਮਾਂ ਵਿੱਚ ਸਿਹਤਮੰਦ ਰਹੋ',
      icon: 'Sun'
    },
    {
      id: 2,
      title: 'Diabetes Management',
      titleHi: 'मधुमेह प्रबंधन',
      titlePa: 'ਸ਼ੂਗਰ ਦਾ ਪ੍ਰਬੰਧਨ',
      description: 'Managing blood sugar levels',
      descriptionHi: 'रक्त शर्करा के स्तर को नियंत्रित करना',
      descriptionPa: 'ਖੂਨ ਵਿੱਚ ਸ਼ੂਗਰ ਦੇ ਪੱਧਰ ਨੂੰ ਕੰਟਰੋਲ ਕਰਨਾ',
      icon: 'Activity'
    },
    {
      id: 3,
      title: 'Heart Health',
      titleHi: 'हृदय स्वास्थ्य',
      titlePa: 'ਦਿਲ ਦੀ ਸਿਹਤ',
      description: 'Keeping your heart healthy',
      descriptionHi: 'अपने दिल को स्वस्थ रखना',
      descriptionPa: 'ਆਪਣੇ ਦਿਲ ਨੂੰ ਸਿਹਤਮੰਦ ਰੱਖਣਾ',
      icon: 'Heart'
    },
    {
      id: 4,
      title: 'Mental Wellness',
      titleHi: 'मानसिक स्वास्थ्य',
      titlePa: 'ਮਾਨਸਿਕ ਸਿਹਤ',
      description: 'Taking care of mental health',
      descriptionHi: 'मानसिक स्वास्थ्य की देखभाल',
      descriptionPa: 'ਮਾਨਸਿਕ ਸਿਹਤ ਦੀ ਦੇਖਭਾਲ',
      icon: 'Brain'
    }
  ];

  const getPageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'AI स्वास्थ्य सहायक',
          subtitle: 'आपका व्यक्तिगत स्वास्थ्य साथी',
          selectSymptoms: 'अपने लक्षण चुनें',
          typeMessage: 'अपना संदेश टाइप करें...',
          send: 'भेजें',
          healthEducation: 'स्वास्थ्य शिक्षा',
          consultDoctor: 'डॉक्टर से सलाह लें',
          emergency: 'आपातकाल',
          voiceInput: 'आवाज़ से बात करें'
        };
      case 'pa':
        return {
          title: 'AI ਸਿਹਤ ਸਹਾਇਕ',
          subtitle: 'ਤੁਹਾਡਾ ਨਿੱਜੀ ਸਿਹਤ ਸਾਥੀ',
          selectSymptoms: 'ਆਪਣੇ ਲੱਛਣ ਚੁਣੋ',
          typeMessage: 'ਆਪਣਾ ਸੰਦੇਸ਼ ਟਾਈਪ ਕਰੋ...',
          send: 'ਭੇਜੋ',
          healthEducation: 'ਸਿਹਤ ਸਿੱਖਿਆ',
          consultDoctor: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ',
          emergency: 'ਐਮਰਜੈਂਸੀ',
          voiceInput: 'ਆਵਾਜ਼ ਨਾਲ ਗੱਲ ਕਰੋ'
        };
      default:
        return {
          title: 'AI Health Assistant',
          subtitle: 'Your Personal Health Companion',
          selectSymptoms: 'Select Your Symptoms',
          typeMessage: 'Type your message...',
          send: 'Send',
          healthEducation: 'Health Education',
          consultDoctor: 'Consult Doctor',
          emergency: 'Emergency',
          voiceInput: 'Speak with Voice'
        };
    }
  };

  const text = getPageText();

  const handleSendMessage = async () => {
    if (!inputMessage?.trim()) return;

    const userMessage = {
      id: Date.now(),
      message: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage, currentLanguage);
      const aiMessage = {
        id: Date.now() + 1,
        message: aiResponse?.message,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);

      // Check for emergency keywords
      if (aiResponse?.isEmergency) {
        setShowEmergencyAlert(true);
      }
    }, 1500);
  };

  const generateAIResponse = (message, language) => {
    const emergencyKeywords = ['chest pain', 'heart attack', 'breathing', 'unconscious', 'छाती में दर्द', 'सांस', 'बेहोश', 'ਛਾਤੀ ਦਰਦ', 'ਸਾਹ', 'ਬੇਹੋਸ਼'];
    const isEmergency = emergencyKeywords?.some(keyword => message?.toLowerCase()?.includes(keyword?.toLowerCase()));

    if (isEmergency) {
      const emergencyResponses = {
        hi: "यह एक गंभीर स्थिति हो सकती है। कृपया तुरंत डॉक्टर से संपर्क करें या आपातकालीन सेवाओं को कॉल करें। मैं आपको तुरंत एक डॉक्टर से जोड़ने की व्यवस्था कर रहा हूं।",
        pa: "ਇਹ ਇੱਕ ਗੰਭੀਰ ਸਥਿਤੀ ਹੋ ਸਕਦੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ ਜਾਂ ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ ਨੂੰ ਕਾਲ ਕਰੋ। ਮੈਂ ਤੁਹਾਨੂੰ ਤੁਰੰਤ ਇੱਕ ਡਾਕਟਰ ਨਾਲ ਜੋੜਨ ਦਾ ਪ੍ਰਬੰਧ ਕਰ ਰਿਹਾ ਹਾਂ।",
        en: "This could be a serious condition. Please contact a doctor immediately or call emergency services. I'm arranging to connect you with a doctor right away."
      };
      return { message: emergencyResponses?.[language] || emergencyResponses?.en, isEmergency: true };
    }

    const generalResponses = {
      hi: `मैं आपके लक्षणों को समझ रहा हूं। यह कुछ सामान्य कारणों से हो सकता है। हालांकि, सटीक निदान के लिए डॉक्टर से सलाह लेना बेहतर होगा।\n\nक्या आप चाहते हैं कि मैं आपको किसी डॉक्टर से जोड़ूं?`,
      pa: `ਮੈਂ ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਨੂੰ ਸਮਝ ਰਿਹਾ ਹਾਂ। ਇਹ ਕੁਝ ਆਮ ਕਾਰਨਾਂ ਨਾਲ ਹੋ ਸਕਦਾ ਹੈ। ਹਾਲਾਂਕਿ, ਸਹੀ ਨਿਦਾਨ ਲਈ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰਨਾ ਬਿਹਤਰ ਹੋਵੇਗਾ।\n\nਕੀ ਤੁਸੀਂ ਚਾਹੁੰਦੇ ਹੋ ਕਿ ਮੈਂ ਤੁਹਾਨੂੰ ਕਿਸੇ ਡਾਕਟਰ ਨਾਲ ਜੋੜਾਂ?`,
      en: `I understand your symptoms. This could be due to several common causes. However, for an accurate diagnosis, it would be best to consult with a doctor.\n\nWould you like me to connect you with a doctor?`
    };

    return { message: generalResponses?.[language] || generalResponses?.en, isEmergency: false };
  };

  const handleSymptomSelect = (symptom) => {
    const isSelected = selectedSymptoms?.find(s => s?.id === symptom?.id);
    if (isSelected) {
      setSelectedSymptoms(prev => prev?.filter(s => s?.id !== symptom?.id));
    } else {
      setSelectedSymptoms(prev => [...prev, symptom]);
    }
  };

  const handleVoiceInput = (transcript) => {
    setInputMessage(transcript);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // In a real implementation, this would start/stop speech recognition
  };

  const handleEducationTopicClick = (topic) => {
    const educationMessage = {
      id: Date.now(),
      message: `Tell me more about ${topic?.title}`,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, educationMessage]);
    setCurrentStep('chat');

    // Simulate AI educational response
    setTimeout(() => {
      const educationResponses = {
        1: {
          hi: `मौसमी स्वास्थ्य के लिए महत्वपूर्ण सुझाव:\n\n• सर्दी में गर्म कपड़े पहनें और गर्म पानी पिएं\n• गर्मी में हाइड्रेटेड रहें और छाया में रहें\n• बारिश में मच्छरों से बचाव करें\n• नियमित व्यायाम करें`,
          pa: `ਮੌਸਮੀ ਸਿਹਤ ਲਈ ਮਹੱਤਵਪੂਰਨ ਸੁਝਾਅ:\n\n• ਸਰਦੀ ਵਿੱਚ ਗਰਮ ਕੱਪੜੇ ਪਹਿਨੋ ਅਤੇ ਗਰਮ ਪਾਣੀ ਪੀਓ\n• ਗਰਮੀ ਵਿੱਚ ਹਾਈਡ੍ਰੇਟਿਡ ਰਹੋ ਅਤੇ ਛਾਂ ਵਿੱਚ ਰਹੋ\n• ਬਰਸਾਤ ਵਿੱਚ ਮੱਛਰਾਂ ਤੋਂ ਬਚਾਅ ਕਰੋ\n• ਨਿਯਮਿਤ ਕਸਰਤ ਕਰੋ`,
          en: `Important seasonal health tips:\n\n• Wear warm clothes and drink warm water in winter\n• Stay hydrated and seek shade in summer\n• Protect against mosquitoes during monsoon\n• Exercise regularly throughout the year`
        }
      };

      const response = educationResponses?.[topic?.id] || educationResponses?.[1];
      const aiMessage = {
        id: Date.now() + 1,
        message: response?.[currentLanguage] || response?.en,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <div className="bg-cultural-gradient text-white py-8">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Bot" size={32} color="white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">{text?.title}</h1>
              <p className="text-white/90 text-sm lg:text-base">{text?.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Chat Area */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-xl shadow-sm">
                {/* Chat Messages */}
                <div className="h-96 lg:h-[500px] overflow-y-auto p-4 space-y-4">
                  {messages?.map((message) => (
                    <ChatMessage
                      key={message?.id}
                      message={message?.message}
                      isUser={message?.isUser}
                      timestamp={message?.timestamp}
                    />
                  ))}
                  
                  {isTyping && (
                    <ChatMessage 
                      message=""
                      isUser={false}
                      timestamp={new Date()}
                      isTyping={true} 
                    />
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="border-t border-border p-4">
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <Input
                        type="text"
                        placeholder={text?.typeMessage}
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e?.target?.value)}
                        onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                        className="w-full"
                      />
                    </div>
                    <Button
                      variant="default"
                      onClick={handleSendMessage}
                      disabled={!inputMessage?.trim()}
                      iconName="Send"
                      className="px-4"
                    />
                  </div>
                </div>
              </div>

              {/* Voice Input Section */}
              <div className="mt-6 bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4 text-center">
                  {text?.voiceInput}
                </h3>
                <VoiceInput
                  onVoiceInput={handleVoiceInput}
                  currentLanguage={currentLanguage}
                  isListening={isListening}
                  onToggleListening={toggleListening}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold text-text-primary mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link to="/consultation-room" className="w-full">
                    <Button
                      variant="default"
                      fullWidth
                      iconName="Video"
                      iconPosition="left"
                    >
                      {text?.consultDoctor}
                    </Button>
                  </Link>
                  
                  <Button
                    variant="destructive"
                    fullWidth
                    iconName="Phone"
                    iconPosition="left"
                    className="animate-pulse-emergency bg-emergency-red hover:bg-emergency-red/90"
                  >
                    {text?.emergency}
                  </Button>
                </div>
              </div>

              {/* Symptom Selection */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold text-text-primary mb-4">{text?.selectSymptoms}</h3>
                <div className="grid grid-cols-1 gap-3">
                  {commonSymptoms?.slice(0, 4)?.map((symptom) => (
                    <SymptomCard
                      key={symptom?.id}
                      symptom={symptom}
                      onClick={handleSymptomSelect}
                      isSelected={selectedSymptoms?.some(s => s?.id === symptom?.id)}
                      currentLanguage={currentLanguage}
                    />
                  ))}
                </div>
              </div>

              {/* Trust Indicator */}
              <TrustIndicator currentLanguage={currentLanguage} />
            </div>
          </div>

          {/* Health Education Section */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-text-primary mb-6">{text?.healthEducation}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {healthEducationTopics?.map((topic) => (
                <HealthEducationCard
                  key={topic?.id}
                  topic={topic}
                  onClick={handleEducationTopicClick}
                  currentLanguage={currentLanguage}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Emergency Alert Modal */}
      <EmergencyAlert
        isVisible={showEmergencyAlert}
        onClose={() => setShowEmergencyAlert(false)}
        currentLanguage={currentLanguage}
      />
    </div>
  );
};

export default AIHealthAssistant;