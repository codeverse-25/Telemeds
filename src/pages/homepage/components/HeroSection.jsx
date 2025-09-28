import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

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
          headline: 'आपका स्वास्थ्य, आपकी भाषा में',
          subheadline: 'विश्वसनीय डॉक्टरों से जुड़ें, AI सहायता प्राप्त करें, और अपने घर से ही गुणवत्तापूर्ण स्वास्थ्य सेवा का लाभ उठाएं।',
          emergency: 'आपातकालीन परामर्श',
          aiAssistant: 'AI सहायक से बात करें',
          bookDoctor: 'डॉक्टर की अपॉइंटमेंट बुक करें'
        };
      case 'pa':
        return {
          headline: 'ਤੁਹਾਡੀ ਸਿਹਤ, ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ',
          subheadline: 'ਭਰੋਸੇਮੰਦ ਡਾਕਟਰਾਂ ਨਾਲ ਜੁੜੋ, AI ਸਹਾਇਤਾ ਲਓ, ਅਤੇ ਘਰ ਬੈਠੇ ਗੁਣਵੱਤਾ ਭਰਪੂਰ ਸਿਹਤ ਸੇਵਾ ਦਾ ਲਾਭ ਉਠਾਓ।',
          emergency: 'ਐਮਰਜੈਂਸੀ ਸਲਾਹ',
          aiAssistant: 'AI ਸਹਾਇਕ ਨਾਲ ਗੱਲ ਕਰੋ',
          bookDoctor: 'ਡਾਕਟਰ ਦੀ ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ'
        };
      default:
        return {
          headline: 'Your Health, In Your Language',
          subheadline: 'Connect with trusted doctors, get AI assistance, and access quality healthcare from the comfort of your home.',
          emergency: 'Emergency Consultation',
          aiAssistant: 'Talk to AI Assistant',
          bookDoctor: 'Book Doctor Appointment'
        };
    }
  };

  const text = getHeroText();

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 pt-20 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-saffron rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 lg:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className={`text-4xl lg:text-6xl font-bold leading-tight ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {text?.headline}
                </span>
              </h1>
              <p className={`text-lg lg:text-xl text-text-secondary leading-relaxed ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {text?.subheadline}
              </p>
            </div>

            {/* Action Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {/* Emergency Consultation */}
              <Link to="/consultation-room" className="group">
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-xl text-white hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-3 bg-white/20 rounded-full">
                      <Icon name="Phone" size={24} color="white" />
                    </div>
                    <h3 className={`font-semibold text-sm ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {text?.emergency}
                    </h3>
                  </div>
                </div>
              </Link>

              {/* AI Assistant */}
              <Link to="/ai-health-assistant" className="group">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-3 bg-white/20 rounded-full">
                      <Icon name="Bot" size={24} color="white" />
                    </div>
                    <h3 className={`font-semibold text-sm ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {text?.aiAssistant}
                    </h3>
                  </div>
                </div>
              </Link>

              {/* Book Doctor */}
              <Link to="/consultation-room" className="group">
                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-3 bg-white/20 rounded-full">
                      <Icon name="Calendar" size={24} color="white" />
                    </div>
                    <h3 className={`font-semibold text-sm ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {text?.bookDoctor}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} className="text-primary" />
                <span className="text-sm font-medium text-text-secondary">50,000+ Patients</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} className="text-green-600" />
                <span className="text-sm font-medium text-text-secondary">100% Verified Doctors</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={20} className="text-amber-600" />
                <span className="text-sm font-medium text-text-secondary">24/7 Available</span>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Doctor consultation with rural family"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <Icon name="Shield" size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">Verified Platform</p>
                  <p className="text-xs text-gray-500">Medical Board Approved</p>
                </div>
              </div>
            </div>

            {/* Floating Success Badge */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Icon name="Heart" size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">98% Success Rate</p>
                  <p className="text-xs text-gray-500">Patient Satisfaction</p>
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