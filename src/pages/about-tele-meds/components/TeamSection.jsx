import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TeamSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getTeamText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: "हमारी टीम",
          subtitle: "विशेषज्ञों का समूह जो ग्रामीण स्वास्थ्य सेवा को बेहतर बनाने के लिए प्रतिबद्ध है",
          categories: {
            medical: "चिकित्सा सलाहकार",
            tech: "तकनीकी विशेषज्ञ",
            cultural: "सांस्कृतिक सलाहकार"
          }
        };
      case 'pa':
        return {
          title: "ਸਾਡੀ ਟੀਮ",
          subtitle: "ਮਾਹਿਰਾਂ ਦਾ ਸਮੂਹ ਜੋ ਪਿੰਡੀ ਸਿਹਤ ਸੇਵਾ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਲਈ ਵਚਨਬੱਧ ਹੈ",
          categories: {
            medical: "ਮੈਡੀਕਲ ਸਲਾਹਕਾਰ",
            tech: "ਤਕਨੀਕੀ ਮਾਹਿਰ",
            cultural: "ਸੱਭਿਆਚਾਰਕ ਸਲਾਹਕਾਰ"
          }
        };
      default:
        return {
          title: "Our Team",
          subtitle: "A dedicated group of experts committed to improving rural healthcare access",
          categories: {
            medical: "Medical Advisors",
            tech: "Technology Experts",
            cultural: "Cultural Consultants"
          }
        };
    }
  };

  const text = getTeamText();

  const teamMembers = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      role: "Chief Medical Officer",
      roleHi: "मुख्य चिकित्सा अधिकारी",
      rolePa: "ਮੁੱਖ ਮੈਡੀਕਲ ਅਫਸਰ",
      category: "medical",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
      credentials: "MBBS, MD Internal Medicine",
      experience: "15+ years",
      description: "Specialized in rural healthcare delivery and telemedicine implementation.",
      descriptionHi: "ग्रामीण स्वास्थ्य सेवा वितरण और टेलीमेडिसिन कार्यान्वयन में विशेषज्ञ।",
      descriptionPa: "ਪਿੰਡੀ ਸਿਹਤ ਸੇਵਾ ਵਿਤਰਣ ਅਤੇ ਟੈਲੀਮੈਡੀਸਿਨ ਲਾਗੂਕਰਨ ਵਿੱਚ ਮਾਹਿਰ।"
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      role: "Pediatric Specialist",
      roleHi: "बाल रोग विशेषज्ञ",
      rolePa: "ਬਾਲ ਰੋਗ ਮਾਹਿਰ",
      category: "medical",
      image: "https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?w=300&h=300&fit=crop",
      credentials: "MBBS, MD Pediatrics",
      experience: "12+ years",
      description: "Expert in child healthcare and family medicine for rural communities.",
      descriptionHi: "ग्रामीण समुदायों के लिए बाल स्वास्थ्य देखभाल और पारिवारिक चिकित्सा में विशेषज्ञ।",
      descriptionPa: "ਪਿੰਡੀ ਭਾਈਚਾਰਿਆਂ ਲਈ ਬੱਚਿਆਂ ਦੀ ਸਿਹਤ ਦੇਖਭਾਲ ਅਤੇ ਪਰਿਵਾਰਕ ਦਵਾਈ ਵਿੱਚ ਮਾਹਿਰ।"
    },
    {
      id: 3,
      name: "Arjun Singh",
      role: "AI Technology Lead",
      roleHi: "AI तकनीकी प्रमुख",
      rolePa: "AI ਤਕਨੀਕੀ ਮੁਖੀ",
      category: "tech",
      image: "https://images.pixabay.com/photo/2507/indian-man-technology-1280.jpg?w=300&h=300&fit=crop",
      credentials: "MS Computer Science, AI/ML Expert",
      experience: "10+ years",
      description: "Leading AI development for healthcare applications and multilingual support.",
      descriptionHi: "स्वास्थ्य सेवा अनुप्रयोगों और बहुभाषी समर्थन के लिए AI विकास का नेतृत्व।",
      descriptionPa: "ਸਿਹਤ ਸੇਵਾ ਐਪਲੀਕੇਸ਼ਨਾਂ ਅਤੇ ਬਹੁ-ਭਾਸ਼ਾਈ ਸਹਾਇਤਾ ਲਈ AI ਵਿਕਾਸ ਦੀ ਅਗਵਾਈ।"
    },
    {
      id: 4,
      name: "Simran Kaur",
      role: "Cultural Consultant",
      roleHi: "सांस्कृतिक सलाहकार",
      rolePa: "ਸੱਭਿਆਚਾਰਕ ਸਲਾਹਕਾਰ",
      category: "cultural",
      image: "https://images.unsplash.com/photo-1594824804732-5f7e4a0e5c0b?w=300&h=300&fit=crop",
      credentials: "MA Anthropology, Rural Studies",
      experience: "8+ years",
      description: "Ensuring cultural sensitivity and community engagement in healthcare delivery.",
      descriptionHi: "स्वास्थ्य सेवा वितरण में सांस्कृतिक संवेदनशीलता और सामुदायिक भागीदारी सुनिश्चित करना।",
      descriptionPa: "ਸਿਹਤ ਸੇਵਾ ਵਿਤਰਣ ਵਿੱਚ ਸੱਭਿਆਚਾਰਕ ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਅਤੇ ਭਾਈਚਾਰਕ ਸ਼ਮੂਲੀਅਤ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣਾ।"
    }
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'medical': return 'Stethoscope';
      case 'tech': return 'Cpu';
      case 'cultural': return 'Users';
      default: return 'User';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'medical': return 'var(--color-medical-blue)';
      case 'tech': return 'var(--color-primary)';
      case 'cultural': return 'var(--color-saffron)';
      default: return 'var(--color-text-secondary)';
    }
  };

  const getMemberRole = (member) => {
    switch (currentLanguage) {
      case 'hi': return member?.roleHi;
      case 'pa': return member?.rolePa;
      default: return member?.role;
    }
  };

  const getMemberDescription = (member) => {
    switch (currentLanguage) {
      case 'hi': return member?.descriptionHi;
      case 'pa': return member?.descriptionPa;
      default: return member?.description;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <h2 className={`text-3xl lg:text-4xl font-bold text-text-primary ${
            currentLanguage === 'hi' ? 'font-noto-devanagari' : 
            currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
          }`}>
            {text?.title}
          </h2>
          <p className={`text-lg text-text-secondary max-w-3xl mx-auto ${
            currentLanguage === 'hi' ? 'font-noto-devanagari' : 
            currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
          }`}>
            {text?.subtitle}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers?.map((member) => (
            <div key={member?.id} className="bg-card border border-border rounded-2xl p-6 shadow-cultural hover-lift">
              {/* Profile Image */}
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto overflow-hidden rounded-full shadow-cultural">
                  <Image
                    src={member?.image}
                    alt={member?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div 
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-cultural"
                  style={{ backgroundColor: getCategoryColor(member?.category) }}
                >
                  <Icon 
                    name={getCategoryIcon(member?.category)} 
                    size={16} 
                    color="white" 
                  />
                </div>
              </div>

              {/* Member Info */}
              <div className="text-center space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {member?.name}
                  </h3>
                  <p className={`text-sm font-medium mb-2 ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`} style={{ color: getCategoryColor(member?.category) }}>
                    {getMemberRole(member)}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {member?.credentials}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <Icon name="Clock" size={14} color="var(--color-text-secondary)" />
                    <span className="text-xs text-text-secondary">{member?.experience}</span>
                  </div>
                </div>

                <p className={`text-sm text-text-secondary leading-relaxed ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {getMemberDescription(member)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-16 bg-card border border-border rounded-2xl p-8 shadow-cultural">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-medical-blue/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name="GraduationCap" size={32} color="var(--color-medical-blue)" />
              </div>
              <div>
                <div className="text-2xl font-bold text-medical-blue">50+</div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? 'चिकित्सा विशेषज्ञ' : 
                   currentLanguage === 'pa' ? 'ਮੈਡੀਕਲ ਮਾਹਿਰ' : 'Medical Experts'}
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Code" size={32} color="var(--color-primary)" />
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">15+</div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? 'तकनीकी विशेषज्ञ' : 
                   currentLanguage === 'pa' ? 'ਤਕਨੀਕੀ ਮਾਹਿਰ' : 'Tech Specialists'}
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="w-16 h-16 bg-saffron/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Heart" size={32} color="var(--color-saffron)" />
              </div>
              <div>
                <div className="text-2xl font-bold text-saffron">10+</div>
                <div className={`text-sm text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {currentLanguage === 'hi' ? 'सामुदायिक सलाहकार' : 
                   currentLanguage === 'pa' ? 'ਭਾਈਚਾਰਕ ਸਲਾਹਕਾਰ' : 'Community Advisors'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;