import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import WaitingRoom from './components/WaitingRoom';
import VideoConsultation from './components/VideoConsultation';
import PreConsultationForm from './components/PreConsultationForm';
import ConsultationSummary from './components/ConsultationSummary';
import DoctorProfile from './components/DoctorProfile';

const ConsultationRoom = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [consultationStage, setConsultationStage] = useState('profile'); // profile, form, waiting, consultation, summary
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [preConsultationData, setPreConsultationData] = useState(null);
  const [consultationData, setConsultationData] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          consultationRoom: 'परामर्श कक्ष',
          selectDoctor: 'डॉक्टर चुनें',
          availableDoctors: 'उपलब्ध डॉक्टर',
          emergencyConsultation: 'आपातकालीन परामर्श',
          quickConsultation: 'त्वरित परामर्श',
          scheduledConsultation: 'निर्धारित परामर्श',
          backToHome: 'होम पर वापस जाएं',
          technicalSupport: 'तकनीकी सहायता',
          connectionIssues: 'कनेक्शन की समस्या?'
        };
      case 'pa':
        return {
          consultationRoom: 'ਸਲਾਹ ਕਮਰਾ',
          selectDoctor: 'ਡਾਕਟਰ ਚੁਣੋ',
          availableDoctors: 'ਉਪਲਬਧ ਡਾਕਟਰ',
          emergencyConsultation: 'ਐਮਰਜੈਂਸੀ ਸਲਾਹ',
          quickConsultation: 'ਤੁਰੰਤ ਸਲਾਹ',
          scheduledConsultation: 'ਨਿਰਧਾਰਿਤ ਸਲਾਹ',
          backToHome: 'ਘਰ ਵਾਪਸ ਜਾਓ',
          technicalSupport: 'ਤਕਨੀਕੀ ਸਹਾਇਤਾ',
          connectionIssues: 'ਕਨੈਕਸ਼ਨ ਦੀ ਸਮੱਸਿਆ?'
        };
      default:
        return {
          consultationRoom: 'Consultation Room',
          selectDoctor: 'Select Doctor',
          availableDoctors: 'Available Doctors',
          emergencyConsultation: 'Emergency Consultation',
          quickConsultation: 'Quick Consultation',
          scheduledConsultation: 'Scheduled Consultation',
          backToHome: 'Back to Home',
          technicalSupport: 'Technical Support',
          connectionIssues: 'Connection Issues?'
        };
    }
  };

  const text = getLanguageText();

  // Mock data for doctors
  const mockDoctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: currentLanguage === 'hi' ? 'सामान्य चिकित्सक' : currentLanguage === 'pa' ? 'ਜਨਰਲ ਫਿਜ਼ੀਸ਼ਨ' : 'General Physician',
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
      rating: 4.8,
      reviews: 245,
      experience: 15,
      consultationFee: 500,
      status: 'available',
      qualifications: ['MBBS', 'MD Internal Medicine', 'Fellowship in Cardiology'],
      languages: ['English', 'Hindi', 'Punjabi'],
      specializations: ['General Medicine', 'Cardiology', 'Diabetes Care'],
      availability: [
        { day: 'Mon', time: '9AM-5PM' },
        { day: 'Tue', time: '9AM-5PM' },
        { day: 'Wed', time: '9AM-5PM' },
        { day: 'Thu', time: '9AM-5PM' }
      ]
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: currentLanguage === 'hi' ? 'बाल रोग विशेषज्ञ' : currentLanguage === 'pa' ? 'ਬਾਲ ਰੋਗ ਵਿਸ਼ੇਸ਼ਗ' : 'Pediatrician',
      avatar: "https://images.unsplash.com/photo-1594824475317-d3c2d0b8b8b8?w=400&h=400&fit=crop&crop=face",
      rating: 4.9,
      reviews: 189,
      experience: 12,
      consultationFee: 600,
      status: 'busy',
      qualifications: ['MBBS', 'MD Pediatrics', 'Fellowship in Neonatology'],
      languages: ['English', 'Hindi'],
      specializations: ['Child Health', 'Vaccination', 'Growth Disorders'],
      availability: [
        { day: 'Mon', time: '10AM-6PM' },
        { day: 'Wed', time: '10AM-6PM' },
        { day: 'Fri', time: '10AM-6PM' },
        { day: 'Sat', time: '10AM-2PM' }
      ]
    },
    {
      id: 3,
      name: "Dr. Harpreet Singh",
      specialization: currentLanguage === 'hi' ? 'हृदय रोग विशेषज्ञ' : currentLanguage === 'pa' ? 'ਦਿਲ ਦੇ ਡਾਕਟਰ' : 'Cardiologist',
      avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face",
      rating: 4.7,
      reviews: 156,
      experience: 18,
      consultationFee: 800,
      status: 'available',
      qualifications: ['MBBS', 'MD Medicine', 'DM Cardiology'],
      languages: ['English', 'Hindi', 'Punjabi'],
      specializations: ['Heart Disease', 'Hypertension', 'Cardiac Surgery'],
      availability: [
        { day: 'Tue', time: '11AM-7PM' },
        { day: 'Thu', time: '11AM-7PM' },
        { day: 'Sat', time: '9AM-1PM' }
      ]
    }
  ];

  // Mock consultation data
  const mockConsultationData = {
    id: 'CONS-2025-001',
    doctor: selectedDoctor,
    date: new Date(),
    duration: 25,
    diagnosis: currentLanguage === 'hi' ? 'सामान्य सर्दी-जुकाम के साथ हल्का बुखार। वायरल संक्रमण के लक्षण दिखाई दे रहे हैं।' : 
              currentLanguage === 'pa'? 'ਆਮ ਸਰਦੀ-ਜ਼ੁਕਾਮ ਦੇ ਨਾਲ ਹਲਕਾ ਬੁਖਾਰ। ਵਾਇਰਲ ਇਨਫੈਕਸ਼ਨ ਦੇ ਲੱਛਣ ਦਿਖਾਈ ਦੇ ਰਹੇ ਹਨ।' : 'Common cold with mild fever. Showing symptoms of viral infection.',
    prescription: [
      {
        name: 'Paracetamol 500mg',
        dosage: '1 tablet',
        instructions: currentLanguage === 'hi' ? 'दिन में 3 बार भोजन के बाद' : currentLanguage === 'pa' ? 'ਦਿਨ ਵਿੱਚ 3 ਵਾਰ ਖਾਣੇ ਤੋਂ ਬਾਅਦ' : '3 times daily after meals',
        duration: currentLanguage === 'hi' ? '5 दिन' : currentLanguage === 'pa' ? '5 ਦਿਨ' : '5 days'
      },
      {
        name: 'Cetirizine 10mg',
        dosage: '1 tablet',
        instructions: currentLanguage === 'hi' ? 'रात को सोने से पहले' : currentLanguage === 'pa' ? 'ਰਾਤ ਨੂੰ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ' : 'Once daily at bedtime',
        duration: currentLanguage === 'hi' ? '3 दिन' : currentLanguage === 'pa' ? '3 ਦਿਨ' : '3 days'
      }
    ],
    notes: currentLanguage === 'hi' ? 'मरीज़ को पर्याप्त आराम करने और तरल पदार्थों का सेवन बढ़ाने की सलाह दी गई है। यदि 3 दिन में सुधार न हो तो दोबारा संपर्क करें।' :
           currentLanguage === 'pa'? 'ਮਰੀਜ਼ ਨੂੰ ਪੂਰਾ ਆਰਾਮ ਕਰਨ ਅਤੇ ਤਰਲ ਪਦਾਰਥਾਂ ਦਾ ਸੇਵਨ ਵਧਾਉਣ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਗਈ ਹੈ। ਜੇ 3 ਦਿਨ ਵਿੱਚ ਸੁਧਾਰ ਨਾ ਹੋਵੇ ਤਾਂ ਦੁਬਾਰਾ ਸੰਪਰਕ ਕਰੋ।' : 'Patient advised to take adequate rest and increase fluid intake. Contact again if no improvement in 3 days.',
    recommendations: [
      currentLanguage === 'hi' ? 'दिन में 8-10 गिलास पानी पिएं' : currentLanguage === 'pa' ? 'ਦਿਨ ਵਿੱਚ 8-10 ਗਲਾਸ ਪਾਣੀ ਪੀਓ' : 'Drink 8-10 glasses of water daily',
      currentLanguage === 'hi' ? 'पर्याप्त नींद लें (7-8 घंटे)' : currentLanguage === 'pa' ? 'ਪੂਰੀ ਨੀਂਦ ਲਓ (7-8 ਘੰਟੇ)' : 'Get adequate sleep (7-8 hours)',
      currentLanguage === 'hi' ? 'गर्म पानी से गरारे करें' : currentLanguage === 'pa' ? 'ਗਰਮ ਪਾਣੀ ਨਾਲ ਗਰਾਰੇ ਕਰੋ' : 'Gargle with warm salt water',
      currentLanguage === 'hi' ? 'ठंडे खाद्य पदार्थों से बचें' : currentLanguage === 'pa' ? 'ਠੰਡੇ ਖਾਣ-ਪੀਣ ਤੋਂ ਬਚੋ' : 'Avoid cold foods and drinks'
    ],
    nextSteps: [
      currentLanguage === 'hi' ? 'निर्धारित दवाएं नियमित रूप से लें' : currentLanguage === 'pa' ? 'ਦਿੱਤੀਆਂ ਦਵਾਈਆਂ ਨਿਯਮਿਤ ਲਓ' : 'Take prescribed medications regularly',
      currentLanguage === 'hi' ? '3 दिन बाद स्थिति की समीक्षा करें' : currentLanguage === 'pa' ? '3 ਦਿਨ ਬਾਅਦ ਸਥਿਤੀ ਦੀ ਸਮੀਖਿਆ ਕਰੋ' : 'Review condition after 3 days',
      currentLanguage === 'hi' ? 'यदि बुखार बढ़े तो तुरंत संपर्क करें' : currentLanguage === 'pa' ? 'ਜੇ ਬੁਖਾਰ ਵਧੇ ਤਾਂ ਤੁਰੰਤ ਸੰਪਰਕ ਕਰੋ' : 'Contact immediately if fever increases'
    ],
    followUpRequired: true
  };

  const handleDoctorSelection = (doctor) => {
    setSelectedDoctor(doctor);
    setConsultationStage('form');
  };

  const handlePreConsultationSubmit = (formData) => {
    setPreConsultationData(formData);
    setConsultationStage('waiting');
  };

  const handleJoinConsultation = () => {
    setConsultationStage('consultation');
  };

  const handleEndConsultation = () => {
    setConsultationData(mockConsultationData);
    setConsultationStage('summary');
  };

  const handleDownloadSummary = () => {
    // Mock download functionality
    alert(currentLanguage === 'hi' ? 'परामर्श सारांश डाउनलोड हो रहा है...' : 
          currentLanguage === 'pa'? 'ਸਲਾਹ ਸਾਰਾਂਸ਼ ਡਾਊਨਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...' : 'Downloading consultation summary...');
  };

  const handleScheduleFollowup = () => {
    navigate('/consultation-room');
    setConsultationStage('profile');
  };

  const renderConsultationStage = () => {
    switch (consultationStage) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Button
                variant="destructive"
                fullWidth
                iconName="AlertTriangle"
                iconPosition="left"
                className="animate-pulse-emergency"
              >
                {text?.emergencyConsultation}
              </Button>
              <Button
                variant="default"
                fullWidth
                iconName="Zap"
                iconPosition="left"
              >
                {text?.quickConsultation}
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="Calendar"
                iconPosition="left"
              >
                {text?.scheduledConsultation}
              </Button>
            </div>
            {/* Available Doctors */}
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">{text?.availableDoctors}</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockDoctors?.map((doctor) => (
                  <DoctorProfile
                    key={doctor?.id}
                    doctor={doctor}
                    onBookConsultation={() => handleDoctorSelection(doctor)}
                    currentLanguage={currentLanguage}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case 'form':
        return (
          <PreConsultationForm
            onSubmit={handlePreConsultationSubmit}
            currentLanguage={currentLanguage}
          />
        );

      case 'waiting':
        return (
          <WaitingRoom
            doctor={selectedDoctor}
            estimatedWaitTime={5}
            onJoinConsultation={handleJoinConsultation}
            currentLanguage={currentLanguage}
          />
        );

      case 'consultation':
        return (
          <VideoConsultation
            doctor={selectedDoctor}
            onEndConsultation={handleEndConsultation}
            currentLanguage={currentLanguage}
          />
        );

      case 'summary':
        return (
          <ConsultationSummary
            consultation={consultationData}
            onDownload={handleDownloadSummary}
            onScheduleFollowup={handleScheduleFollowup}
            currentLanguage={currentLanguage}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cultural-gradient rounded-lg flex items-center justify-center">
                <Icon name="Video" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">{text?.consultationRoom}</h1>
                <p className="text-text-secondary">
                  {currentLanguage === 'hi' ? 'विश्वसनीय डॉक्टरों से ऑनलाइन परामर्श' : 
                   currentLanguage === 'pa'? 'ਭਰੋਸੇਮੰਦ ਡਾਕਟਰਾਂ ਨਾਲ ਆਨਲਾਈਨ ਸਲਾਹ' : 'Online consultations with trusted doctors'}
                </p>
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="flex items-center space-x-3">
              {consultationStage !== 'profile' && (
                <Button
                  variant="outline"
                  iconName="ArrowLeft"
                  iconPosition="left"
                  onClick={() => {
                    if (consultationStage === 'form') setConsultationStage('profile');
                    else if (consultationStage === 'waiting') setConsultationStage('form');
                    else if (consultationStage === 'consultation') setConsultationStage('waiting');
                    else if (consultationStage === 'summary') setConsultationStage('profile');
                  }}
                >
                  {currentLanguage === 'hi' ? 'वापस' : currentLanguage === 'pa' ? 'ਵਾਪਸ' : 'Back'}
                </Button>
              )}
              
              <Button
                variant="ghost"
                iconName="Home"
                iconPosition="left"
                onClick={() => navigate('/homepage')}
              >
                {text?.backToHome}
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto">
            {renderConsultationStage()}
          </div>

          {/* Technical Support */}
          <div className="fixed bottom-6 right-6">
            <Button
              variant="outline"
              size="sm"
              iconName="HelpCircle"
              className="shadow-cultural"
            >
              {text?.technicalSupport}
            </Button>
          </div>

          {/* Connection Issues Help */}
          {(consultationStage === 'waiting' || consultationStage === 'consultation') && (
            <div className="fixed bottom-6 left-6">
              <Button
                variant="ghost"
                size="sm"
                iconName="Wifi"
                className="text-warning"
              >
                {text?.connectionIssues}
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ConsultationRoom;