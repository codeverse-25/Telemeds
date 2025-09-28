import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBanner = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getSecurityText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'आपके स्वास्थ्य रिकॉर्ड सुरक्षित हैं',
          description: 'HIPAA अनुपालन के साथ एंड-टू-एंड एन्क्रिप्शन। आपका डेटा केवल आपके और अधिकृत डॉक्टरों के साथ साझा किया जाता है।',
          features: ['256-बिट एन्क्रिप्शन', 'सुरक्षित बैकअप', 'नियंत्रित पहुंच']
        };
      case 'pa':
        return {
          title: 'ਤੁਹਾਡੇ ਸਿਹਤ ਰਿਕਾਰਡ ਸੁਰੱਖਿਅਤ ਹਨ',
          description: 'HIPAA ਪਾਲਣਾ ਦੇ ਨਾਲ ਐਂਡ-ਟੂ-ਐਂਡ ਐਨਕ੍ਰਿਪਸ਼ਨ। ਤੁਹਾਡਾ ਡੇਟਾ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਅਤੇ ਅਧਿਕਾਰਤ ਡਾਕਟਰਾਂ ਨਾਲ ਸਾਂਝਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
          features: ['256-ਬਿੱਟ ਐਨਕ੍ਰਿਪਸ਼ਨ', 'ਸੁਰੱਖਿਅਤ ਬੈਕਅੱਪ', 'ਨਿਯੰਤਰਿਤ ਪਹੁੰਚ']
        };
      default:
        return {
          title: 'Your Health Records Are Secure',
          description: 'End-to-end encryption with HIPAA compliance. Your data is only shared with you and authorized doctors.',
          features: ['256-bit Encryption', 'Secure Backup', 'Controlled Access']
        };
    }
  };

  const text = getSecurityText();

  return (
    <div className="bg-trust-gradient rounded-xl p-6 mb-8 text-white">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={24} color="white" strokeWidth={2} />
          </div>
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2">{text?.title}</h2>
          <p className="text-white/90 mb-4 text-sm leading-relaxed">
            {text?.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {text?.features?.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 bg-white/10 rounded-full px-3 py-1">
                <Icon name="Check" size={16} color="white" strokeWidth={2} />
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityBanner;