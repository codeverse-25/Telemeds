import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getHeroText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: "स्वास्थ्य सेवा एक अधिकार है, विशेषाधिकार नहीं",
          subtitle: "पारंपरिक स्वास्थ्य ज्ञान और आधुनिक चिकित्सा तकनीक को जोड़ते हुए",
          description: "TeleMeds ग्रामीण पंजाब के लिए एक सांस्कृतिक रूप से जागरूक स्वास्थ्य सेवा पुल है जो भरोसे की बाधाओं, भाषा की चुनौतियों और कनेक्टिविटी के मुद्दों को संबोधित करता है।"
        };
      case 'pa':
        return {
          title: "ਸਿਹਤ ਸੇਵਾ ਇੱਕ ਅਧਿਕਾਰ ਹੈ, ਵਿਸ਼ੇਸ਼ਾਧਿਕਾਰ ਨਹੀਂ",
          subtitle: "ਪਰੰਪਰਾਗਤ ਸਿਹਤ ਗਿਆਨ ਅਤੇ ਆਧੁਨਿਕ ਮੈਡੀਕਲ ਤਕਨਾਲੋਜੀ ਨੂੰ ਜੋੜਦੇ ਹੋਏ",
          description: "TeleMeds ਪਿੰਡੀ ਪੰਜਾਬ ਲਈ ਇੱਕ ਸੱਭਿਆਚਾਰਕ ਤੌਰ 'ਤੇ ਜਾਗਰੂਕ ਸਿਹਤ ਸੇਵਾ ਪੁਲ ਹੈ ਜੋ ਭਰੋਸੇ ਦੀਆਂ ਰੁਕਾਵਟਾਂ, ਭਾਸ਼ਾ ਦੀਆਂ ਚੁਣੌਤੀਆਂ ਅਤੇ ਕਨੈਕਟੀਵਿਟੀ ਦੇ ਮੁੱਦਿਆਂ ਨੂੰ ਸੰਬੋਧਿਤ ਕਰਦਾ ਹੈ।"
        };
      default:
        return {
          title: "Healthcare as a Right, Not a Privilege",
          subtitle: "Bridging traditional health wisdom with modern medical technology",
          description: "TeleMeds is a culturally-aware healthcare bridge for rural Punjab that addresses trust barriers, language challenges, and connectivity issues while maintaining medical authenticity."
        };
    }
  };

  const text = getHeroText();

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 lg:py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-12 h-12 bg-cultural-gradient rounded-xl shadow-cultural">
                  <Icon name="Heart" size={28} color="white" strokeWidth={2.5} />
                </div>
                <div className="text-sm font-medium text-primary">
                  {currentLanguage === 'hi' ? 'TeleMeds के बारे में' : 
                   currentLanguage === 'pa' ? 'TeleMeds ਬਾਰੇ' : 'About TeleMeds'}
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-bold text-text-primary leading-tight ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {text?.title}
              </h1>
              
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

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-text-secondary">
                  {currentLanguage === 'hi' ? 'मरीज़' : 
                   currentLanguage === 'pa' ? 'ਮਰੀਜ਼' : 'Patients'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">200+</div>
                <div className="text-sm text-text-secondary">
                  {currentLanguage === 'hi' ? 'डॉक्टर' : 
                   currentLanguage === 'pa' ? 'ਡਾਕਟਰ' : 'Doctors'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">95%</div>
                <div className="text-sm text-text-secondary">
                  {currentLanguage === 'hi' ? 'संतुष्टि' : 
                   currentLanguage === 'pa' ? 'ਸੰਤੁਸ਼ਟੀ' : 'Satisfaction'}
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-cultural">
              <Image
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop"
                alt="Rural healthcare consultation"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-cultural">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={20} color="var(--color-success)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    {currentLanguage === 'hi' ? 'सुरक्षित' : 
                     currentLanguage === 'pa' ? 'ਸੁਰੱਖਿਤ' : 'Secure'}
                  </div>
                  <div className="text-xs text-text-secondary">HIPAA Compliant</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-cultural">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Languages" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    {currentLanguage === 'hi' ? 'बहुभाषी' : 
                     currentLanguage === 'pa' ? 'ਬਹੁ-ਭਾਸ਼ਾਈ' : 'Multilingual'}
                  </div>
                  <div className="text-xs text-text-secondary">3 Languages</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;