import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const TrustSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getTrustText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'भरोसेमंद स्वास्थ्य सेवा',
          subtitle: 'हमारे प्रमाणित डॉक्टर और सुरक्षित प्लेटफॉर्म पर भरोसा करें',
          verifiedDoctors: 'प्रमाणित डॉक्टर',
          verifiedDoctorsDesc: 'सभी डॉक्टर मेडिकल बोर्ड द्वारा सत्यापित',
          prescriptionAuth: 'प्रिस्क्रिप्शन प्रमाणीकरण',
          prescriptionAuthDesc: 'डिजिटल प्रिस्क्रिप्शन सत्यापन प्रणाली',
          dataSecure: 'डेटा सुरक्षा',
          dataSecureDesc: 'आपकी व्यक्तिगत जानकारी पूर्णतः सुरक्षित',
          multilingual: 'बहुभाषी सहायता',
          multilingualDesc: 'पंजाबी, हिंदी और अंग्रेजी में सेवा'
        };
      case 'pa':
        return {
          title: 'ਭਰੋਸੇਮੰਦ ਸਿਹਤ ਸੇਵਾ',
          subtitle: 'ਸਾਡੇ ਪ੍ਰਮਾਣਿਤ ਡਾਕਟਰਾਂ ਅਤੇ ਸੁਰੱਖਿਤ ਪਲੇਟਫਾਰਮ ਤੇ ਭਰੋਸਾ ਕਰੋ',
          verifiedDoctors: 'ਪ੍ਰਮਾਣਿਤ ਡਾਕਟਰ',
          verifiedDoctorsDesc: 'ਸਾਰੇ ਡਾਕਟਰ ਮੈਡੀਕਲ ਬੋਰਡ ਦੁਆਰਾ ਤਸਦੀਕ ਸ਼ੁਦਾ',
          prescriptionAuth: 'ਨੁਸਖਾ ਪ੍ਰਮਾਣੀਕਰਨ',
          prescriptionAuthDesc: 'ਡਿਜੀਟਲ ਨੁਸਖਾ ਤਸਦੀਕ ਪ੍ਰਣਾਲੀ',
          dataSecure: 'ਡੇਟਾ ਸੁਰੱਖਿਆ',
          dataSecureDesc: 'ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਤ',
          multilingual: 'ਬਹੁ-ਭਾਸ਼ਾਈ ਸਹਾਇਤਾ',
          multilingualDesc: 'ਪੰਜਾਬੀ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸੇਵਾ'
        };
      default:
        return {
          title: 'Trusted Healthcare',
          subtitle: 'Trust our verified doctors and secure platform for your health needs',
          verifiedDoctors: 'Verified Doctors',
          verifiedDoctorsDesc: 'All doctors verified by medical board',
          prescriptionAuth: 'Prescription Authentication',
          prescriptionAuthDesc: 'Digital prescription verification system',
          dataSecure: 'Data Security',
          dataSecureDesc: 'Your personal information is completely secure',
          multilingual: 'Multilingual Support',
          multilingualDesc: 'Service in Punjabi, Hindi, and English'
        };
    }
  };

  const text = getTrustText();

  const trustFeatures = [
    {
      icon: 'ShieldCheck',
      title: text?.verifiedDoctors,
      description: text?.verifiedDoctorsDesc,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: 'FileCheck',
      title: text?.prescriptionAuth,
      description: text?.prescriptionAuthDesc,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: 'Lock',
      title: text?.dataSecure,
      description: text?.dataSecureDesc,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: 'Globe',
      title: text?.multilingual,
      description: text?.multilingualDesc,
      color: 'text-saffron',
      bgColor: 'bg-orange-100'
    }
  ];

  const successMetrics = [
    { number: '50,000+', label: currentLanguage === 'hi' ? 'खुश मरीज़' : currentLanguage === 'pa' ? 'ਖੁਸ਼ ਮਰੀਜ਼' : 'Happy Patients' },
    { number: '500+', label: currentLanguage === 'hi' ? 'प्रमाणित डॉक्टर' : currentLanguage === 'pa' ? 'ਪ੍ਰਮਾਣਿਤ ਡਾਕਟਰ' : 'Verified Doctors' },
    { number: '98%', label: currentLanguage === 'hi' ? 'संतुष्टि दर' : currentLanguage === 'pa' ? 'ਸੰਤੁਸ਼ਟੀ ਦਰ' : 'Satisfaction Rate' },
    { number: '24/7', label: currentLanguage === 'hi' ? 'उपलब्धता' : currentLanguage === 'pa' ? 'ਉਪਲਬਧਤਾ' : 'Availability' }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-12">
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

        {/* Trust Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {trustFeatures?.map((feature, index) => (
            <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
              <div className={`inline-flex p-4 ${feature?.bgColor} rounded-full mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                <Icon name={feature?.icon} size={32} className={feature?.color} />
              </div>
              <h3 className={`font-semibold text-lg text-gray-900 mb-2 ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {feature?.title}
              </h3>
              <p className={`text-text-secondary text-sm ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {feature?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Success Metrics */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {successMetrics?.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {metric?.number}
                </div>
                <div className={`text-text-secondary font-medium ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {metric?.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certification Badges */}
        <div className="flex flex-wrap justify-center items-center gap-8 mt-12 opacity-60">
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={24} className="text-primary" />
            <span className="text-sm font-medium">Medical Board Certified</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={24} className="text-green-600" />
            <span className="text-sm font-medium">HIPAA Compliant</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={24} className="text-purple-600" />
            <span className="text-sm font-medium">SSL Encrypted</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={24} className="text-blue-600" />
            <span className="text-sm font-medium">ISO 27001</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;