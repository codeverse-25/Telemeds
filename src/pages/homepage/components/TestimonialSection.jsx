import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getTestimonialText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'मरीज़ों की आवाज़',
          subtitle: 'देखें कि TeleMeds ने कैसे हज़ारों परिवारों की मदद की है'
        };
      case 'pa':
        return {
          title: 'ਮਰੀਜ਼ਾਂ ਦੀ ਆਵਾਜ਼',
          subtitle: 'ਦੇਖੋ ਕਿ TeleMeds ਨੇ ਕਿਵੇਂ ਹਜ਼ਾਰਾਂ ਪਰਿਵਾਰਾਂ ਦੀ ਮਦਦ ਕੀਤੀ ਹੈ'
        };
      default:
        return {
          title: 'Patient Voices',
          subtitle: 'See how TeleMeds has helped thousands of families'
        };
    }
  };

  const text = getTestimonialText();

  const testimonials = [
    {
      id: 1,
      name: currentLanguage === 'hi' ? 'सुरिंदर कौर' : currentLanguage === 'pa' ? 'ਸੁਰਿੰਦਰ ਕੌਰ' : 'Surinder Kaur',
      location: currentLanguage === 'hi' ? 'जालंधर, पंजाब' : currentLanguage === 'pa' ? 'ਜਲੰਧਰ, ਪੰਜਾਬ' : 'Jalandhar, Punjab',
      age: '52',
      condition: currentLanguage === 'hi' ? 'मधुमेह प्रबंधन' : currentLanguage === 'pa' ? 'ਸ਼ੂਗਰ ਦਾ ਇਲਾਜ' : 'Diabetes Management',
      testimonial: currentLanguage === 'hi' ? 
        `TeleMeds ने मेरी जिंदगी बदल दी है। अब मुझे शहर जाने की जरूरत नहीं है। डॉक्टर घर बैठे ही मेरी जांच कर देते हैं और दवाई भी घर पहुंच जाती है। बहुत आसान और भरोसेमंद सेवा है।` :
        currentLanguage === 'pa' ? 
        `TeleMeds ਨੇ ਮੇਰੀ ਜ਼ਿੰਦਗੀ ਬਦਲ ਦਿੱਤੀ ਹੈ। ਹੁਣ ਮੈਨੂੰ ਸ਼ਹਿਰ ਜਾਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਡਾਕਟਰ ਘਰ ਬੈਠੇ ਹੀ ਮੇਰੀ ਜਾਂਚ ਕਰ ਦਿੰਦੇ ਹਨ ਅਤੇ ਦਵਾਈ ਵੀ ਘਰ ਪਹੁੰਚ ਜਾਂਦੀ ਹੈ। ਬਹੁਤ ਆਸਾਨ ਅਤੇ ਭਰੋਸੇਮੰਦ ਸੇਵਾ ਹੈ।` :
        `TeleMeds has changed my life. I no longer need to travel to the city. Doctors examine me from home and medicines are delivered too. Very easy and trustworthy service.`,
      avatar: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5
    },
    {
      id: 2,
      name: currentLanguage === 'hi' ? 'राजिंदर सिंह' : currentLanguage === 'pa' ? 'ਰਾਜਿੰਦਰ ਸਿੰਘ' : 'Rajinder Singh',
      location: currentLanguage === 'hi' ? 'अमृतसर, पंजाब' : currentLanguage === 'pa' ? 'ਅਮ੍ਰਿਤਸਰ, ਪੰਜਾਬ' : 'Amritsar, Punjab',
      age: '45',
      condition: currentLanguage === 'hi' ? 'हृदय रोग परामर्श' : currentLanguage === 'pa' ? 'ਦਿਲ ਦੀ ਬਿਮਾਰੀ ਸਲਾਹ' : 'Heart Disease Consultation',
      testimonial: currentLanguage === 'hi' ? 
        `मेरे दिल की समस्या के लिए TeleMeds के डॉक्टर ने बहुत अच्छी सलाह दी। AI असिस्टेंट भी बहुत मददगार है। अब मैं नियमित चेकअप कराता हूं और स्वस्थ महसूस करता हूं।` :
        currentLanguage === 'pa' ? 
        `ਮੇਰੇ ਦਿਲ ਦੀ ਸਮੱਸਿਆ ਲਈ TeleMeds ਦੇ ਡਾਕਟਰ ਨੇ ਬਹੁਤ ਚੰਗੀ ਸਲਾਹ ਦਿੱਤੀ। AI ਸਹਾਇਕ ਵੀ ਬਹੁਤ ਮਦਦਗਾਰ ਹੈ। ਹੁਣ ਮੈਂ ਨਿਯਮਿਤ ਚੈਕਅੱਪ ਕਰਵਾਉਂਦਾ ਹਾਂ ਅਤੇ ਸਿਹਤਮੰਦ ਮਹਿਸੂਸ ਕਰਦਾ ਹਾਂ।` :
        `For my heart problem, TeleMeds doctor gave excellent advice. The AI assistant is also very helpful. Now I get regular checkups and feel healthy.`,
      avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5
    },
    {
      id: 3,
      name: currentLanguage === 'hi' ? 'प्रीत कौर' : currentLanguage === 'pa' ? 'ਪ੍ਰੀਤ ਕੌਰ' : 'Preet Kaur',
      location: currentLanguage === 'hi' ? 'लुधियाना, पंजाब' : currentLanguage === 'pa' ? 'ਲੁਧਿਆਣਾ, ਪੰਜਾਬ' : 'Ludhiana, Punjab',
      age: '28',
      condition: currentLanguage === 'hi' ? 'बच्चे की देखभाल' : currentLanguage === 'pa' ? 'ਬੱਚੇ ਦੀ ਦੇਖਭਾਲ' : 'Child Care',
      testimonial: currentLanguage === 'hi' ? 
        `मेरे छोटे बच्चे के लिए TeleMeds बहुत उपयोगी है। रात में भी डॉक्टर उपलब्ध रहते हैं। पंजाबी में बात कर सकते हैं जो बहुत आरामदायक है। बहुत शुक्रिया TeleMeds!` :
        currentLanguage === 'pa' ? 
        `ਮੇਰੇ ਛੋਟੇ ਬੱਚੇ ਲਈ TeleMeds ਬਹੁਤ ਲਾਭਦਾਇਕ ਹੈ। ਰਾਤ ਨੂੰ ਵੀ ਡਾਕਟਰ ਉਪਲਬਧ ਰਹਿੰਦੇ ਹਨ। ਪੰਜਾਬੀ ਵਿੱਚ ਗੱਲ ਕਰ ਸਕਦੇ ਹਾਂ ਜੋ ਬਹੁਤ ਆਰਾਮਦਾਇਕ ਹੈ। ਬਹੁਤ ਧੰਨਵਾਦ TeleMeds!` :
        `TeleMeds is very useful for my small child. Doctors are available even at night. We can talk in Punjabi which is very comfortable. Thank you so much TeleMeds!`,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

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

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl p-8 lg:p-12 shadow-xl">
            {/* Current Testimonial */}
            <div className="text-center">
              {/* Avatar */}
              <div className="relative inline-block mb-6">
                <Image
                  src={testimonials?.[currentTestimonial]?.avatar}
                  alt={testimonials?.[currentTestimonial]?.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1">
                  <Icon name="CheckCircle" size={16} color="white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonials?.[currentTestimonial]?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className={`text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 italic ${
                currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
              }`}>
                "{testimonials?.[currentTestimonial]?.testimonial}"
              </blockquote>

              {/* Patient Info */}
              <div className="space-y-2">
                <h4 className={`text-xl font-bold text-gray-900 ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {testimonials?.[currentTestimonial]?.name}
                </h4>
                <p className={`text-text-secondary ${
                  currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                  currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                }`}>
                  {testimonials?.[currentTestimonial]?.location} • {currentLanguage === 'hi' ? 'उम्र' : currentLanguage === 'pa' ? 'ਉਮਰ' : 'Age'} {testimonials?.[currentTestimonial]?.age}
                </p>
                <div className="inline-flex items-center space-x-2 bg-blue-100 px-3 py-1 rounded-full">
                  <Icon name="Heart" size={16} className="text-blue-600" />
                  <span className={`text-sm font-medium text-blue-700 ${
                    currentLanguage === 'hi' ? 'font-noto-devanagari' : 
                    currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
                  }`}>
                    {testimonials?.[currentTestimonial]?.condition}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <Icon name="ChevronLeft" size={24} className="text-gray-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <Icon name="ChevronRight" size={24} className="text-gray-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-primary scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">4.9/5</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'औसत रेटिंग' : currentLanguage === 'pa' ? 'ਔਸਤ ਰੇਟਿੰਗ' : 'Average Rating'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">10,000+</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'समीक्षाएं' : currentLanguage === 'pa' ? 'ਸਮੀਖਿਆਵਾਂ' : 'Reviews'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">98%</div>
            <div className={`text-sm text-text-secondary ${
              currentLanguage === 'hi' ? 'font-noto-devanagari' : 
              currentLanguage === 'pa' ? 'font-noto-gurmukhi' : 'font-inter'
            }`}>
              {currentLanguage === 'hi' ? 'सिफारिश दर' : currentLanguage === 'pa' ? 'ਸਿਫਾਰਸ਼ ਦਰ' : 'Recommend Rate'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;