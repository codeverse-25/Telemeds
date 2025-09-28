import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ImpactSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getImpactText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: "हमारा प्रभाव",
          subtitle: "ग्रामीण समुदायों में स्वास्थ्य सेवा में सुधार",
          testimonialTitle: "मरीज़ों की कहानियां"
        };
      case 'pa':
        return {
          title: "ਸਾਡਾ ਪ੍ਰਭਾਵ",
          subtitle: "ਪਿੰਡੀ ਭਾਈਚਾਰਿਆਂ ਵਿੱਚ ਸਿਹਤ ਸੇਵਾ ਵਿੱਚ ਸੁਧਾਰ",
          testimonialTitle: "ਮਰੀਜ਼ਾਂ ਦੀਆਂ ਕਹਾਣੀਆਂ"
        };
      default:
        return {
          title: "Our Impact",
          subtitle: "Transforming healthcare delivery in rural communities",
          testimonialTitle: "Patient Stories"
        };
    }
  };

  const text = getImpactText();

  const impactStats = [
    {
      id: 1,
      number: "50,000+",
      label: "Patients Served",
      labelHi: "मरीज़ों की सेवा की गई",
      labelPa: "ਮਰੀਜ਼ਾਂ ਦੀ ਸੇਵਾ ਕੀਤੀ ਗਈ",
      icon: "Users",
      color: "var(--color-primary)"
    },
    {
      id: 2,
      number: "2,500+",
      label: "Villages Reached",
      labelHi: "गांवों तक पहुंच",
      labelPa: "ਪਿੰਡਾਂ ਤੱਕ ਪਹੁੰਚ",
      icon: "MapPin",
      color: "var(--color-secondary)"
    },
    {
      id: 3,
      number: "95%",
      label: "Patient Satisfaction",
      labelHi: "मरीज़ संतुष्टि",
      labelPa: "ਮਰੀਜ਼ ਸੰਤੁਸ਼ਟੀ",
      icon: "Heart",
      color: "var(--color-success)"
    },
    {
      id: 4,
      number: "75%",
      label: "Cost Reduction",
      labelHi: "लागत में कमी",
      labelPa: "ਲਾਗਤ ਵਿੱਚ ਕਮੀ",
      icon: "TrendingDown",
      color: "var(--color-accent)"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Gurpreet Singh",
      location: "Village Khanna, Punjab",
      locationHi: "गांव खन्ना, पंजाब",
      locationPa: "ਪਿੰਡ ਖੰਨਾ, ਪੰਜਾਬ",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      testimonial: "TeleMeds helped me get proper treatment for my diabetes without traveling to the city. The AI assistant understood my symptoms in Punjabi, and the doctor was very helpful.",
      testimonialHi: "TeleMeds ने मुझे शहर जाए बिना मधुमेह का उचित इलाज पाने में मदद की। AI सहायक ने पंजाबी में मेरे लक्षणों को समझा, और डॉक्टर बहुत मददगार था।",
      testimonialPa: "TeleMeds ਨੇ ਮੈਨੂੰ ਸ਼ਹਿਰ ਗਏ ਬਿਨਾਂ ਮਧੂਮੇਹ ਦਾ ਸਹੀ ਇਲਾਜ ਪਾਉਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ। AI ਸਹਾਇਕ ਨੇ ਪੰਜਾਬੀ ਵਿੱਚ ਮੇਰੇ ਲੱਛਣਾਂ ਨੂੰ ਸਮਝਿਆ, ਅਤੇ ਡਾਕਟਰ ਬਹੁਤ ਮਦਦਗਾਰ ਸੀ।",
      rating: 5
    },
    {
      id: 2,
      name: "Rajinder Kaur",
      location: "Village Patiala, Punjab",
      locationHi: "गांव पटियाला, पंजाब",
      locationPa: "ਪਿੰਡ ਪਟਿਆਲਾ, ਪੰਜਾਬ",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=100&h=100&fit=crop",
      testimonial: "As a mother of three, TeleMeds has been a blessing. I can consult doctors for my children's health issues anytime. The prescription verification gives me confidence.",
      testimonialHi: "तीन बच्चों की मां के रूप में, TeleMeds एक वरदान रहा है। मैं अपने बच्चों की स्वास्थ्य समस्याओं के लिए कभी भी डॉक्टरों से सलाह ले सकती हूं। प्रिस्क्रिप्शन सत्यापन मुझे विश्वास दिलाता है।",
      testimonialPa: "ਤਿੰਨ ਬੱਚਿਆਂ ਦੀ ਮਾਂ ਹੋਣ ਦੇ ਨਾਤੇ, TeleMeds ਇੱਕ ਵਰਦਾਨ ਰਿਹਾ ਹੈ। ਮੈਂ ਆਪਣੇ ਬੱਚਿਆਂ ਦੀਆਂ ਸਿਹਤ ਸਮੱਸਿਆਵਾਂ ਲਈ ਕਦੇ ਵੀ ਡਾਕਟਰਾਂ ਨਾਲ ਸਲਾਹ ਲੈ ਸਕਦੀ ਹਾਂ। ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ ਪ੍ਰਮਾਣੀਕਰਣ ਮੈਨੂੰ ਭਰੋਸਾ ਦਿੰਦਾ ਹੈ।",
      rating: 5
    },
    {
      id: 3,
      name: "Harjeet Singh",
      location: "Village Ludhiana, Punjab",
      locationHi: "गांव लुधियाना, पंजाब",
      locationPa: "ਪਿੰਡ ਲੁਧਿਆਣਾ, ਪੰਜਾਬ",
      image: "https://images.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg?w=100&h=100&fit=crop",
      testimonial: "The elderly in our village now have access to quality healthcare. The platform respects our cultural values while providing modern medical care.",
      testimonialHi: "हमारे गांव के बुजुर्गों के पास अब गुणवत्तापूर्ण स्वास्थ्य सेवा तक पहुंच है। यह प्लेटफॉर्म आधुनिक चिकित्सा देखभाल प्रदान करते हुए हमारे सांस्कृतिक मूल्यों का सम्मान करता है।",
      testimonialPa: "ਸਾਡੇ ਪਿੰਡ ਦੇ ਬਜ਼ੁਰਗਾਂ ਕੋਲ ਹੁਣ ਗੁਣਵੱਤਾ ਵਾਲੀ ਸਿਹਤ ਸੇਵਾ ਤੱਕ ਪਹੁੰਚ ਹੈ। ਇਹ ਪਲੇਟਫਾਰਮ ਆਧੁਨਿਕ ਮੈਡੀਕਲ ਦੇਖਭਾਲ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹੋਏ ਸਾਡੇ ਸੱਭਿਆਚਾਰਕ ਮੁੱਲਾਂ ਦਾ ਸਤਿਕਾਰ ਕਰਦਾ ਹੈ।",
      rating: 5
    }
  ];

  const getStatLabel = (stat) => {
    switch (currentLanguage) {
      case 'hi': return stat?.labelHi;
      case 'pa': return stat?.labelPa;
      default: return stat?.label;
    }
  };

  const getTestimonialLocation = (testimonial) => {
    switch (currentLanguage) {
      case 'hi': return testimonial?.locationHi;
      case 'pa': return testimonial?.locationPa;
      default: return testimonial?.location;
    }
  };

  const getTestimonialText = (testimonial) => {
    switch (currentLanguage) {
      case 'hi': return testimonial?.testimonialHi;
      case 'pa': return testimonial?.testimonialPa;
      default: return testimonial?.testimonial;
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

        {/* Impact Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {impactStats?.map((stat) => (
            <div key={stat?.id} className="bg-card border border-border rounded-2xl p-6 text-center shadow-cultural hover-lift">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: `${stat?.color}15` }}
              >
                <Icon name={stat?.icon} size={32} color={stat?.color} />
              </div>
              <div className="text-3xl font-bold mb-2" style={{ color: stat?.color }}>
                {stat?.number}
              </div>
              <div className={`text-sm text-text-secondary ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {getStatLabel(stat)}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="space-y-8">
          <h3 className={`text-2xl font-bold text-text-primary text-center ${
            currentLanguage === 'hi' ? 'font-noto-devanagari' : 
            currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
          }`}>
            {text?.testimonialTitle}
          </h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial) => (
              <div key={testimonial?.id} className="bg-card border border-border rounded-2xl p-6 shadow-cultural hover-lift">
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} color="var(--color-accent)" className="fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className={`text-text-secondary mb-6 leading-relaxed ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  "{getTestimonialText(testimonial)}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 overflow-hidden rounded-full shadow-cultural">
                    <Image
                      src={testimonial?.image}
                      alt={testimonial?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">
                      {testimonial?.name}
                    </div>
                    <div className={`text-sm text-text-secondary ${
                      currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                      currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                    }`}>
                      {getTestimonialLocation(testimonial)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Visualization */}
        <div className="mt-16 bg-card border border-border rounded-2xl p-8 shadow-cultural">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className={`text-2xl font-bold text-text-primary ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                {currentLanguage === 'hi' ? 'स्वास्थ्य परिणामों में सुधार' : 
                 currentLanguage === 'pa' ? 'ਸਿਹਤ ਨਤੀਜਿਆਂ ਵਿੱਚ ਸੁਧਾਰ' : 'Improved Health Outcomes'}
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-text-secondary ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {currentLanguage === 'hi' ? 'प्रारंभिक निदान' : 
                     currentLanguage === 'pa' ? 'ਸ਼ੁਰੂਆਤੀ ਨਿਦਾਨ' : 'Early Diagnosis'}
                  </span>
                  <span className="text-success font-semibold">+85%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-success h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-text-secondary ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {currentLanguage === 'hi' ? 'दवा अनुपालन' : 
                     currentLanguage === 'pa' ? 'ਦਵਾਈ ਪਾਲਣਾ' : 'Medication Adherence'}
                  </span>
                  <span className="text-primary font-semibold">+70%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-text-secondary ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {currentLanguage === 'hi' ? 'यात्रा समय में कमी' : 
                     currentLanguage === 'pa' ? 'ਯਾਤਰਾ ਸਮੇਂ ਵਿੱਚ ਕਮੀ' : 'Travel Time Reduction'}
                  </span>
                  <span className="text-accent font-semibold">-90%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-xl shadow-cultural">
                <Image
                  src="https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?w=500&h=300&fit=crop"
                  alt="Healthcare impact visualization"
                  className="w-full h-64 object-cover"
                />
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-success text-white rounded-xl p-4 shadow-cultural">
                <div className="text-center">
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-xs">
                    {currentLanguage === 'hi' ? 'सफलता दर' : 
                     currentLanguage === 'pa' ? 'ਸਫਲਤਾ ਦਰ' : 'Success Rate'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;