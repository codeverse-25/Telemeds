import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MissionSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getMissionText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: "हमारा मिशन",
          subtitle: "ग्रामीण समुदायों के लिए गुणवत्तापूर्ण स्वास्थ्य सेवा को सुलभ बनाना",
          description: `हमारा मिशन ग्रामीण पंजाब में स्वास्थ्य सेवा की पहुंच में सुधार करना है। हम पारंपरिक चिकित्सा ज्ञान का सम्मान करते हुए आधुनिक तकनीक का उपयोग करते हैं।\n\nहम मानते हैं कि हर व्यक्ति को गुणवत्तापूर्ण स्वास्थ्य सेवा का अधिकार है, चाहे वे कहीं भी रहते हों।`,
          values: [
            { title: "पहुंच", description: "हर गांव तक स्वास्थ्य सेवा पहुंचाना" },
            { title: "भरोसा", description: "पारदर्शी और विश्वसनीय सेवा" },
            { title: "सम्मान", description: "सांस्कृतिक मूल्यों का सम्मान" },
            { title: "गुणवत्ता", description: "उच्च गुणवत्ता की चिकित्सा सेवा" }
          ]
        };
      case 'pa':
        return {
          title: "ਸਾਡਾ ਮਿਸ਼ਨ",
          subtitle: "ਪਿੰਡੀ ਭਾਈਚਾਰਿਆਂ ਲਈ ਗੁਣਵੱਤਾ ਵਾਲੀ ਸਿਹਤ ਸੇਵਾ ਨੂੰ ਪਹੁੰਚਯੋਗ ਬਣਾਉਣਾ",
          description: `ਸਾਡਾ ਮਿਸ਼ਨ ਪਿੰਡੀ ਪੰਜਾਬ ਵਿੱਚ ਸਿਹਤ ਸੇਵਾ ਦੀ ਪਹੁੰਚ ਵਿੱਚ ਸੁਧਾਰ ਕਰਨਾ ਹੈ। ਅਸੀਂ ਪਰੰਪਰਾਗਤ ਮੈਡੀਕਲ ਗਿਆਨ ਦਾ ਸਤਿਕਾਰ ਕਰਦੇ ਹੋਏ ਆਧੁਨਿਕ ਤਕਨਾਲੋਜੀ ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹਾਂ।\n\nਅਸੀਂ ਮੰਨਦੇ ਹਾਂ ਕਿ ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਗੁਣਵੱਤਾ ਵਾਲੀ ਸਿਹਤ ਸੇਵਾ ਦਾ ਅਧਿਕਾਰ ਹੈ, ਚਾਹੇ ਉਹ ਕਿਤੇ ਵੀ ਰਹਿੰਦੇ ਹੋਣ।`,
          values: [
            { title: "ਪਹੁੰਚ", description: "ਹਰ ਪਿੰਡ ਤੱਕ ਸਿਹਤ ਸੇਵਾ ਪਹੁੰਚਾਉਣਾ" },
            { title: "ਭਰੋਸਾ", description: "ਪਾਰਦਰਸ਼ੀ ਅਤੇ ਭਰੋਸੇਮੰਦ ਸੇਵਾ" },
            { title: "ਸਤਿਕਾਰ", description: "ਸੱਭਿਆਚਾਰਕ ਮੁੱਲਾਂ ਦਾ ਸਤਿਕਾਰ" },
            { title: "ਗੁਣਵੱਤਾ", description: "ਉੱਚ ਗੁਣਵੱਤਾ ਦੀ ਮੈਡੀਕਲ ਸੇਵਾ" }
          ]
        };
      default:
        return {
          title: "Our Mission",
          subtitle: "Making quality healthcare accessible to rural communities",
          description: `Our mission is to improve healthcare access in rural Punjab by combining traditional medical wisdom with modern technology. We believe that every person deserves quality healthcare, regardless of where they live.\n\nWe are committed to breaking down barriers between patients and medical professionals through culturally-sensitive, technology-enabled solutions that respect local values and practices.`,
          values: [
            { title: "Access", description: "Bringing healthcare to every village" },
            { title: "Trust", description: "Transparent and reliable service" },
            { title: "Respect", description: "Honoring cultural values" },
            { title: "Quality", description: "High-standard medical care" }
          ]
        };
    }
  };

  const text = getMissionText();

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
              
              <div className={`text-lg text-text-secondary leading-relaxed whitespace-pre-line ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {text?.description}
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6">
              {text?.values?.map((value, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon 
                        name={index === 0 ? "MapPin" : index === 1 ? "Shield" : index === 2 ? "Heart" : "Award"} 
                        size={16} 
                        color="var(--color-primary)" 
                      />
                    </div>
                    <h3 className={`font-semibold text-text-primary ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {value?.title}
                    </h3>
                  </div>
                  <p className={`text-sm text-text-secondary ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {value?.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-xl shadow-cultural">
                  <Image
                    src="https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?w=300&h=200&fit=crop"
                    alt="Doctor consultation"
                    className="w-full h-48 object-cover hover-lift"
                  />
                </div>
                <div className="overflow-hidden rounded-xl shadow-cultural">
                  <Image
                    src="https://images.pixabay.com/photo/2021/10/11/17/54/technology-6701504_1280.jpg?w=300&h=160&fit=crop"
                    alt="Healthcare technology"
                    className="w-full h-32 object-cover hover-lift"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-xl shadow-cultural">
                  <Image
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=160&fit=crop"
                    alt="Rural healthcare"
                    className="w-full h-32 object-cover hover-lift"
                  />
                </div>
                <div className="overflow-hidden rounded-xl shadow-cultural">
                  <Image
                    src="https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?w=300&h=200&fit=crop"
                    alt="Family healthcare"
                    className="w-full h-48 object-cover hover-lift"
                  />
                </div>
              </div>
            </div>
            
            {/* Overlay card */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-cultural max-w-xs text-center">
                <div className="w-16 h-16 bg-cultural-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Users" size={32} color="white" strokeWidth={2} />
                </div>
                <div className="text-2xl font-bold text-primary mb-2">1M+</div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? 'जीवन बेहतर बनाए गए' : 
                   currentLanguage === 'pa' ? 'ਜ਼ਿੰਦਗੀਆਂ ਬਿਹਤਰ ਬਣਾਈਆਂ' : 'Lives Improved'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;