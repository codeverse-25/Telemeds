import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CTASection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getCTAText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'आज ही अपनी स्वास्थ्य यात्रा शुरू करें',
          subtitle: 'हज़ारों खुश मरीज़ों में शामिल हों और घर बैठे गुणवत्तापूर्ण स्वास्थ्य सेवा का लाभ उठाएं',
          primaryCTA: 'AI असिस्टेंट से बात करें',
          secondaryCTA: 'डॉक्टर बुक करें',
          emergencyCTA: 'आपातकालीन सहायता',
          features: [
            '24/7 उपलब्धता',
            'पंजाबी और हिंदी सहायता',
            'प्रमाणित डॉक्टर',
            'सुरक्षित और निजी'
          ]
        };
      case 'pa':
        return {
          title: 'ਅੱਜ ਹੀ ਆਪਣੀ ਸਿਹਤ ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰੋ',
          subtitle: 'ਹਜ਼ਾਰਾਂ ਖੁਸ਼ ਮਰੀਜ਼ਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ ਅਤੇ ਘਰ ਬੈਠੇ ਗੁਣਵੱਤਾ ਭਰਪੂਰ ਸਿਹਤ ਸੇਵਾ ਦਾ ਲਾਭ ਉਠਾਓ',
          primaryCTA: 'AI ਸਹਾਇਕ ਨਾਲ ਗੱਲ ਕਰੋ',
          secondaryCTA: 'ਡਾਕਟਰ ਬੁੱਕ ਕਰੋ',
          emergencyCTA: 'ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ',
          features: [
            '24/7 ਉਪਲਬਧਤਾ',
            'ਪੰਜਾਬੀ ਅਤੇ ਹਿੰਦੀ ਸਹਾਇਤਾ',
            'ਪ੍ਰਮਾਣਿਤ ਡਾਕਟਰ',
            'ਸੁਰੱਖਿਤ ਅਤੇ ਨਿੱਜੀ'
          ]
        };
      default:
        return {
          title: 'Start Your Health Journey Today',
          subtitle: 'Join thousands of happy patients and access quality healthcare from the comfort of your home',
          primaryCTA: 'Talk to AI Assistant',
          secondaryCTA: 'Book Doctor',
          emergencyCTA: 'Emergency Help',
          features: [
            '24/7 Availability',
            'Punjabi & Hindi Support',
            'Verified Doctors',
            'Safe & Private'
          ]
        };
    }
  };

  const text = getCTAText();

  return (
    <section className="py-16 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl transform -translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-48 translate-y-48"></div>
      </div>
      <div className="container mx-auto px-4 lg:px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <h2 className={`text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {text?.title}
            </h2>
            <p className={`text-lg lg:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {text?.subtitle}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/ai-health-assistant">
              <Button
                variant="secondary"
                size="lg"
                iconName="Bot"
                iconPosition="left"
                className="bg-white text-primary hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                {text?.primaryCTA}
              </Button>
            </Link>
            
            <Link to="/consultation-room">
              <Button
                variant="outline"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="border-white text-white hover:bg-white hover:text-primary shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                {text?.secondaryCTA}
              </Button>
            </Link>
          </div>

          {/* Emergency Button */}
          <div className="mb-12">
            <Link to="/consultation-room">
              <Button
                variant="destructive"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="bg-red-500 hover:bg-red-600 animate-pulse-emergency shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {text?.emergencyCTA}
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {text?.features?.map((feature, index) => (
              <div key={index} className="flex flex-col items-center space-y-3 group">
                <div className="p-3 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                  <Icon 
                    name={
                      index === 0 ? 'Clock' :
                      index === 1 ? 'Globe' :
                      index === 2 ? 'Shield' : 'Lock'
                    } 
                    size={24} 
                    color="white" 
                  />
                </div>
                <span className={`text-white/90 text-sm font-medium text-center ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} color="white" />
                <span className="text-white text-sm font-medium">50,000+ Patients</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={20} color="white" />
                <span className="text-white text-sm font-medium">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Award" size={20} color="white" />
                <span className="text-white text-sm font-medium">Medical Board Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} color="white" />
                <span className="text-white text-sm font-medium">100% Secure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;