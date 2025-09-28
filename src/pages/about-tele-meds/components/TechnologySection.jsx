import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TechnologySection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getTechText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: "हमारी तकनीक",
          subtitle: "AI और मानवीय देखभाल का संयोजन",
          description: "हमारा AI सिस्टम आपकी मदद करता है, लेकिन अंतिम निर्णय हमेशा योग्य डॉक्टर लेते हैं।",
          features: [
            {
              title: "AI स्वास्थ्य सहायक",
              description: "24/7 उपलब्ध बुद्धिमान चैटबॉट जो आपके लक्षणों को समझता है",
              icon: "Bot"
            },
            {
              title: "डॉक्टर की निगरानी",
              description: "सभी AI सुझाव योग्य चिकित्सकों द्वारा सत्यापित किए जाते हैं",
              icon: "UserCheck"
            },
            {
              title: "प्रिस्क्रिप्शन सत्यापन",
              description: "सभी दवाएं केवल डॉक्टर की पुष्टि के बाद ही दी जाती हैं",
              icon: "FileCheck"
            },
            {
              title: "सुरक्षित डेटा",
              description: "आपकी स्वास्थ्य जानकारी पूर्ण सुरक्षा के साथ संग्रहीत",
              icon: "Shield"
            }
          ]
        };
      case 'pa':
        return {
          title: "ਸਾਡੀ ਤਕਨਾਲੋਜੀ",
          subtitle: "AI ਅਤੇ ਮਨੁੱਖੀ ਦੇਖਭਾਲ ਦਾ ਸੰਯੋਜਨ",
          description: "ਸਾਡਾ AI ਸਿਸਟਮ ਤੁਹਾਡੀ ਮਦਦ ਕਰਦਾ ਹੈ, ਪਰ ਅੰਤਿਮ ਫੈਸਲਾ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਲੈਂਦੇ ਹਨ।",
          features: [
            {
              title: "AI ਸਿਹਤ ਸਹਾਇਕ",
              description: "24/7 ਉਪਲਬਧ ਬੁੱਧੀਮਾਨ ਚੈਟਬੋਟ ਜੋ ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਨੂੰ ਸਮਝਦਾ ਹੈ",
              icon: "Bot"
            },
            {
              title: "ਡਾਕਟਰ ਦੀ ਨਿਗਰਾਨੀ",
              description: "ਸਾਰੇ AI ਸੁਝਾਅ ਯੋਗ ਚਿਕਿਤਸਕਾਂ ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ ਕੀਤੇ ਜਾਂਦੇ ਹਨ",
              icon: "UserCheck"
            },
            {
              title: "ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ ਪ੍ਰਮਾਣੀਕਰਣ",
              description: "ਸਾਰੀਆਂ ਦਵਾਈਆਂ ਕੇਵਲ ਡਾਕਟਰ ਦੀ ਪੁਸ਼ਟੀ ਤੋਂ ਬਾਅਦ ਹੀ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ",
              icon: "FileCheck"
            },
            {
              title: "ਸੁਰੱਖਿਤ ਡੇਟਾ",
              description: "ਤੁਹਾਡੀ ਸਿਹਤ ਜਾਣਕਾਰੀ ਪੂਰੀ ਸੁਰੱਖਿਆ ਨਾਲ ਸਟੋਰ ਕੀਤੀ ਗਈ",
              icon: "Shield"
            }
          ]
        };
      default:
        return {
          title: "Our Technology",
          subtitle: "AI-powered assistance with human oversight",
          description: "Our AI system helps you understand your health, but qualified doctors always make the final medical decisions.",
          features: [
            {
              title: "AI Health Assistant",
              description: "24/7 available intelligent chatbot that understands your symptoms and provides initial guidance",
              icon: "Bot"
            },
            {
              title: "Doctor Oversight",
              description: "All AI recommendations are verified and approved by qualified medical professionals",
              icon: "UserCheck"
            },
            {
              title: "Prescription Verification",
              description: "All medications are dispensed only after doctor confirmation and prescription validation",
              icon: "FileCheck"
            },
            {
              title: "Secure Data",
              description: "Your health information is stored with enterprise-grade security and HIPAA compliance",
              icon: "Shield"
            }
          ]
        };
    }
  };

  const text = getTechText();

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className={`text-3xl lg:text-4xl font-bold text-text-primary ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {text?.title}
              </h2>
              
              <p className={`text-xl text-primary font-semibold ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {text?.subtitle}
              </p>
              
              <p className={`text-lg text-text-secondary leading-relaxed ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {text?.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {text?.features?.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-xl">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={feature?.icon} size={24} color="var(--color-primary)" />
                  </div>
                  <div className="space-y-2">
                    <h3 className={`text-lg font-semibold text-text-primary ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {feature?.title}
                    </h3>
                    <p className={`text-text-secondary ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {feature?.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Visualization */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-cultural">
              <Image
                src="https://images.pixabay.com/photo/2020/04/08/08/08/artificial-intelligence-5016009_1280.jpg?w=600&h=400&fit=crop"
                alt="AI Technology in Healthcare"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            {/* Floating Tech Cards */}
            <div className="absolute -top-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-cultural">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={20} color="var(--color-success)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    {currentLanguage === 'hi' ? 'तत्काल' : 
                     currentLanguage === 'pa' ? 'ਤੁਰੰਤ' : 'Instant'}
                  </div>
                  <div className="text-xs text-text-secondary">AI Response</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-cultural">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-medical-blue/10 rounded-lg flex items-center justify-center">
                  <Icon name="UserCheck" size={20} color="var(--color-medical-blue)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    {currentLanguage === 'hi' ? 'सत्यापित' : 
                     currentLanguage === 'pa' ? 'ਪ੍ਰਮਾਣਿਤ' : 'Verified'}
                  </div>
                  <div className="text-xs text-text-secondary">By Doctors</div>
                </div>
              </div>
            </div>

            {/* Process Flow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-cultural">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="MessageSquare" size={16} color="var(--color-primary)" />
                    </div>
                    <span className="text-xs text-text-secondary">AI</span>
                  </div>
                  <Icon name="ArrowRight" size={16} color="var(--color-text-secondary)" />
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-medical-blue/10 rounded-full flex items-center justify-center">
                      <Icon name="Stethoscope" size={16} color="var(--color-medical-blue)" />
                    </div>
                    <span className="text-xs text-text-secondary">Doctor</span>
                  </div>
                  <Icon name="ArrowRight" size={16} color="var(--color-text-secondary)" />
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                      <Icon name="Check" size={16} color="var(--color-success)" />
                    </div>
                    <span className="text-xs text-text-secondary">Care</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-8">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Clock" size={32} color="var(--color-primary)" />
            </div>
            <div className="text-2xl font-bold text-primary">&lt;30s</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'AI प्रतिक्रिया समय' : 
               currentLanguage === 'pa' ? 'AI ਜਵਾਬ ਸਮਾਂ' : 'AI Response Time'}
            </div>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Target" size={32} color="var(--color-success)" />
            </div>
            <div className="text-2xl font-bold text-success">98%</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'सटीकता दर' : 
               currentLanguage === 'pa' ? 'ਸਟੀਕਤਾ ਦਰ' : 'Accuracy Rate'}
            </div>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-medical-blue/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Shield" size={32} color="var(--color-medical-blue)" />
            </div>
            <div className="text-2xl font-bold text-medical-blue">100%</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'डेटा सुरक्षा' : 
               currentLanguage === 'pa' ? 'ਡੇਟਾ ਸੁਰੱਖਿਆ' : 'Data Security'}
            </div>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-saffron/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Languages" size={32} color="var(--color-saffron)" />
            </div>
            <div className="text-2xl font-bold text-saffron">3</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'भाषाएं समर्थित' : 
               currentLanguage === 'pa' ? 'ਭਾਸ਼ਾਵਾਂ ਸਮਰਥਿਤ' : 'Languages Supported'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;