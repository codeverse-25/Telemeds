import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const HowItWorksSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getWorksText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'TeleMeds कैसे काम करता है',
          subtitle: 'सिर्फ 4 आसान चरणों में अपनी स्वास्थ्य सेवा प्राप्त करें',
          step1Title: 'लक्षण बताएं',
          step1Desc: 'AI असिस्टेंट को अपने लक्षण बताएं या सीधे डॉक्टर से बात करें',
          step2Title: 'डॉक्टर से मिलें',
          step2Desc: 'योग्य डॉक्टर से वीडियो कॉल पर परामर्श लें',
          step3Title: 'प्रिस्क्रिप्शन पाएं',
          step3Desc: 'डिजिटल प्रिस्क्रिप्शन तुरंत प्राप्त करें',
          step4Title: 'दवा मंगवाएं',
          step4Desc: 'घर बैठे दवा डिलीवरी का आर्डर दें'
        };
      case 'pa':
        return {
          title: 'TeleMeds ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
          subtitle: 'ਸਿਰਫ਼ 4 ਆਸਾਨ ਕਦਮਾਂ ਵਿੱਚ ਆਪਣੀ ਸਿਹਤ ਸੇਵਾ ਪ੍ਰਾਪਤ ਕਰੋ',
          step1Title: 'ਲੱਛਣ ਦੱਸੋ',
          step1Desc: 'AI ਸਹਾਇਕ ਨੂੰ ਆਪਣੇ ਲੱਛਣ ਦੱਸੋ ਜਾਂ ਸਿੱਧੇ ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰੋ',
          step2Title: 'ਡਾਕਟਰ ਨਾਲ ਮਿਲੋ',
          step2Desc: 'ਯੋਗ ਡਾਕਟਰ ਨਾਲ ਵੀਡੀਓ ਕਾਲ ਤੇ ਸਲਾਹ ਲਓ',
          step3Title: 'ਨੁਸਖਾ ਪਾਓ',
          step3Desc: 'ਡਿਜੀਟਲ ਨੁਸਖਾ ਤੁਰੰਤ ਪ੍ਰਾਪਤ ਕਰੋ',
          step4Title: 'ਦਵਾਈ ਮੰਗਵਾਓ',
          step4Desc: 'ਘਰ ਬੈਠੇ ਦਵਾਈ ਡਿਲੀਵਰੀ ਦਾ ਆਰਡਰ ਦਿਓ'
        };
      default:
        return {
          title: 'How TeleMeds Works',
          subtitle: 'Get your healthcare in just 4 simple steps',
          step1Title: 'Describe Symptoms',
          step1Desc: 'Tell our AI assistant about your symptoms or talk directly to a doctor',
          step2Title: 'Meet Doctor',
          step2Desc: 'Consult with qualified doctors via video call',
          step3Title: 'Get Prescription',
          step3Desc: 'Receive digital prescription instantly',
          step4Title: 'Order Medicine',
          step4Desc: 'Order medicine delivery from home'
        };
    }
  };

  const text = getWorksText();

  const steps = [
    {
      number: '01',
      icon: 'MessageSquare',
      title: text?.step1Title,
      description: text?.step1Desc,
      color: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      number: '02',
      icon: 'Video',
      title: text?.step2Title,
      description: text?.step2Desc,
      color: 'from-green-500 to-green-600',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      number: '03',
      icon: 'FileText',
      title: text?.step3Title,
      description: text?.step3Desc,
      color: 'from-purple-500 to-purple-600',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      number: '04',
      icon: 'Package',
      title: text?.step4Title,
      description: text?.step4Desc,
      color: 'from-orange-500 to-orange-600',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className={`text-3xl lg:text-4xl font-bold text-gray-900 mb-4 ${
            currentLanguage === 'hi' ? 'font-noto-devanagari' : 
            currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
          }`}>
            {text?.title}
          </h2>
          <p className={`text-lg text-text-secondary max-w-2xl mx-auto ${
            currentLanguage === 'hi' ? 'font-noto-devanagari' : 
            currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
          }`}>
            {text?.subtitle}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps?.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connection Line */}
              {index < steps?.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent transform translate-x-4 z-0"></div>
              )}
              
              {/* Step Card */}
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 z-10">
                {/* Step Number */}
                <div className={`absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r ${step?.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                  {step?.number}
                </div>

                {/* Icon */}
                <div className={`inline-flex p-4 ${step?.iconBg} rounded-full mb-6`}>
                  <Icon name={step?.icon} size={32} className={step?.iconColor} />
                </div>

                {/* Content */}
                <h3 className={`font-bold text-xl text-gray-900 mb-3 ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {step?.title}
                </h3>
                <p className={`text-text-secondary leading-relaxed ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {step?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md">
            <Icon name="Clock" size={20} className="text-primary" />
            <span className={`text-sm font-medium text-gray-700 ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'औसत समय: 15 मिनट' : 
               currentLanguage === 'pa'? 'ਔਸਤ ਸਮਾਂ: 15 ਮਿੰਟ' : 'Average time: 15 minutes'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;