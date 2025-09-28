import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const VisionSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getVisionText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: "हमारा दृष्टिकोण",
          subtitle: "भारत भर में ग्रामीण स्वास्थ्य सेवा का भविष्य",
          description: `हमारा लक्ष्य भारत के हर गांव तक गुणवत्तापूर्ण स्वास्थ्य सेवा पहुंचाना है। हम तकनीक और मानवीय स्पर्श के संयोजन से स्वास्थ्य सेवा में क्रांति लाना चाहते हैं।\n\nहम एक ऐसे भविष्य की कल्पना करते हैं जहां हर व्यक्ति को, चाहे वह कहीं भी रहता हो, बेहतरीन चिकित्सा सेवा मिल सके।`,
          goals: [
            {
              title: "विस्तार",
              description: "2025 तक 10,000 गांवों तक पहुंच",
              icon: "Target"
            },
            {
              title: "नवाचार",
              description: "AI और टेलीमेडिसिन में निरंतर सुधार",
              icon: "Lightbulb"
            },
            {
              title: "साझेदारी",
              description: "स्थानीय अस्पतालों और फार्मेसियों के साथ सहयोग",
              icon: "Handshake"
            },
            {
              title: "शिक्षा",
              description: "स्वास्थ्य जागरूकता और रोकथाम पर फोकस",
              icon: "BookOpen"
            }
          ],
          cta: {
            primary: "हमारी यात्रा में शामिल हों",
            secondary: "AI सहायक आज़माएं"
          }
        };
      case 'pa':
        return {
          title: "ਸਾਡਾ ਦ੍ਰਿਸ਼ਟੀਕੋਣ",
          subtitle: "ਭਾਰਤ ਭਰ ਵਿੱਚ ਪਿੰਡੀ ਸਿਹਤ ਸੇਵਾ ਦਾ ਭਵਿੱਖ",
          description: `ਸਾਡਾ ਟੀਚਾ ਭਾਰਤ ਦੇ ਹਰ ਪਿੰਡ ਤੱਕ ਗੁਣਵੱਤਾ ਵਾਲੀ ਸਿਹਤ ਸੇਵਾ ਪਹੁੰਚਾਉਣਾ ਹੈ। ਅਸੀਂ ਤਕਨਾਲੋਜੀ ਅਤੇ ਮਨੁੱਖੀ ਸਪਰਸ਼ ਦੇ ਸੰਯੋਜਨ ਨਾਲ ਸਿਹਤ ਸੇਵਾ ਵਿੱਚ ਕ੍ਰਾਂਤੀ ਲਿਆਉਣਾ ਚਾਹੁੰਦੇ ਹਾਂ।\n\nਅਸੀਂ ਇੱਕ ਅਜਿਹੇ ਭਵਿੱਖ ਦੀ ਕਲਪਨਾ ਕਰਦੇ ਹਾਂ ਜਿੱਥੇ ਹਰ ਵਿਅਕਤੀ ਨੂੰ, ਚਾਹੇ ਉਹ ਕਿਤੇ ਵੀ ਰਹਿੰਦਾ ਹੋਵੇ, ਸਭ ਤੋਂ ਵਧੀਆ ਮੈਡੀਕਲ ਸੇਵਾ ਮਿਲ ਸਕੇ।`,
          goals: [
            {
              title: "ਵਿਸਤਾਰ",
              description: "2025 ਤੱਕ 10,000 ਪਿੰਡਾਂ ਤੱਕ ਪਹੁੰਚ",
              icon: "Target"
            },
            {
              title: "ਨਵਾਚਾਰ",
              description: "AI ਅਤੇ ਟੈਲੀਮੈਡੀਸਿਨ ਵਿੱਚ ਨਿਰੰਤਰ ਸੁਧਾਰ",
              icon: "Lightbulb"
            },
            {
              title: "ਸਾਂਝੇਦਾਰੀ",
              description: "ਸਥਾਨਕ ਹਸਪਤਾਲਾਂ ਅਤੇ ਫਾਰਮੇਸੀਆਂ ਨਾਲ ਸਹਿਯੋਗ",
              icon: "Handshake"
            },
            {
              title: "ਸਿੱਖਿਆ",
              description: "ਸਿਹਤ ਜਾਗਰੂਕਤਾ ਅਤੇ ਰੋਕਥਾਮ 'ਤੇ ਫੋਕਸ",
              icon: "BookOpen"
            }
          ],
          cta: {
            primary: "ਸਾਡੀ ਯਾਤਰਾ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
            secondary: "AI ਸਹਾਇਕ ਅਜ਼ਮਾਓ"
          }
        };
      default:
        return {
          title: "Our Vision",
          subtitle: "The future of rural healthcare across India",
          description: `Our goal is to bring quality healthcare to every village in India. We envision a future where technology and human compassion work together to revolutionize healthcare delivery.\n\nWe are committed to expanding our reach, improving our technology, and building partnerships that make healthcare accessible to all, regardless of location or economic status.`,
          goals: [
            {
              title: "Expansion",
              description: "Reach 10,000 villages by 2025",
              icon: "Target"
            },
            {
              title: "Innovation",
              description: "Continuous improvement in AI and telemedicine",
              icon: "Lightbulb"
            },
            {
              title: "Partnership",
              description: "Collaborate with local hospitals and pharmacies",
              icon: "Handshake"
            },
            {
              title: "Education",
              description: "Focus on health awareness and prevention",
              icon: "BookOpen"
            }
          ],
          cta: {
            primary: "Join Our Journey",
            secondary: "Try AI Assistant"
          }
        };
    }
  };

  const text = getVisionText();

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

            {/* Goals Grid */}
            <div className="grid grid-cols-2 gap-6">
              {text?.goals?.map((goal, index) => (
                <div key={index} className="space-y-3 p-4 bg-muted/30 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={goal?.icon} size={20} color="var(--color-primary)" />
                    </div>
                    <h3 className={`font-semibold text-text-primary ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {goal?.title}
                    </h3>
                  </div>
                  <p className={`text-sm text-text-secondary ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {goal?.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/consultation-room">
                <Button 
                  variant="default" 
                  size="lg" 
                  iconName="ArrowRight" 
                  iconPosition="right"
                  className="w-full sm:w-auto"
                >
                  {text?.cta?.primary}
                </Button>
              </Link>
              <Link to="/ai-health-assistant">
                <Button 
                  variant="outline" 
                  size="lg" 
                  iconName="MessageSquare" 
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  {text?.cta?.secondary}
                </Button>
              </Link>
            </div>
          </div>

          {/* Vision Visualization */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-cultural">
              <Image
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"
                alt="Future of rural healthcare"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-2xl font-bold mb-2">2030</div>
                <div className={`text-sm ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? 'हर गांव में स्वास्थ्य सेवा' : 
                   currentLanguage === 'pa' ? 'ਹਰ ਪਿੰਡ ਵਿੱਚ ਸਿਹਤ ਸੇਵਾ' : 'Healthcare in Every Village'}
                </div>
              </div>
            </div>

            {/* Floating Achievement Cards */}
            <div className="absolute -top-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-cultural">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    {currentLanguage === 'hi' ? 'वृद्धि' : 
                     currentLanguage === 'pa' ? 'ਵਾਧਾ' : 'Growth'}
                  </div>
                  <div className="text-xs text-text-secondary">300% YoY</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-cultural">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Globe" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    {currentLanguage === 'hi' ? 'पहुंच' : 
                     currentLanguage === 'pa' ? 'ਪਹੁੰਚ' : 'Reach'}
                  </div>
                  <div className="text-xs text-text-secondary">Pan-India</div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-cultural">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 bg-cultural-gradient rounded-full flex items-center justify-center mx-auto">
                    <Icon name="Rocket" size={32} color="white" strokeWidth={2} />
                  </div>
                  <div className="text-lg font-bold text-primary">2025</div>
                  <div className={`text-sm text-text-secondary ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {currentLanguage === 'hi' ? 'अगला मील का पत्थर' : 
                     currentLanguage === 'pa' ? 'ਅਗਲਾ ਮੀਲ ਪੱਥਰ' : 'Next Milestone'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partnership Section */}
        <div className="mt-16 bg-card border border-border rounded-2xl p-8 shadow-cultural">
          <div className="text-center space-y-6 mb-8">
            <h3 className={`text-2xl font-bold text-text-primary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'हमारे भागीदार' : 
               currentLanguage === 'pa' ? 'ਸਾਡੇ ਸਾਂਝੀਦਾਰ' : 'Our Partners'}
            </h3>
            <p className={`text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'प्रतिष्ठित संस्थानों के साथ मिलकर स्वास्थ्य सेवा में सुधार' : 
               currentLanguage === 'pa' ? 'ਪ੍ਰਤਿਸ਼ਠਿਤ ਸੰਸਥਾਵਾਂ ਨਾਲ ਮਿਲ ਕੇ ਸਿਹਤ ਸੇਵਾ ਵਿੱਚ ਸੁਧਾਰ' : 'Working with prestigious institutions to improve healthcare'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-medical-blue/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Building2" size={32} color="var(--color-medical-blue)" />
              </div>
              <div>
                <div className="font-semibold text-text-primary mb-2">
                  {currentLanguage === 'hi' ? 'चिकित्सा संस्थान' : 
                   currentLanguage === 'pa' ? 'ਮੈਡੀਕਲ ਸੰਸਥਾਵਾਂ' : 'Medical Institutions'}
                </div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? '50+ अस्पताल और क्लिनिक' : 
                   currentLanguage === 'pa' ? '50+ ਹਸਪਤਾਲ ਅਤੇ ਕਲੀਨਿਕ' : '50+ Hospitals & Clinics'}
                </div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Pill" size={32} color="var(--color-secondary)" />
              </div>
              <div>
                <div className="font-semibold text-text-primary mb-2">
                  {currentLanguage === 'hi' ? 'फार्मेसी नेटवर्क' : 
                   currentLanguage === 'pa' ? 'ਫਾਰਮੇਸੀ ਨੈਟਵਰਕ' : 'Pharmacy Network'}
                </div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? '500+ स्थानीय फार्मेसी' : 
                   currentLanguage === 'pa' ? '500+ ਸਥਾਨਕ ਫਾਰਮੇਸੀ' : '500+ Local Pharmacies'}
                </div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-saffron/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Users" size={32} color="var(--color-saffron)" />
              </div>
              <div>
                <div className="font-semibold text-text-primary mb-2">
                  {currentLanguage === 'hi' ? 'सामुदायिक संगठन' : 
                   currentLanguage === 'pa' ? 'ਭਾਈਚਾਰਕ ਸੰਗਠਨ' : 'Community Organizations'}
                </div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? '100+ NGO और स्वयंसेवी समूह' : 
                   currentLanguage === 'pa' ? '100+ NGO ਅਤੇ ਸਵੈਸੇਵੀ ਸਮੂਹ' : '100+ NGOs & Volunteer Groups'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;