import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WaitingRoom = ({ doctor, estimatedWaitTime, onJoinConsultation, currentLanguage }) => {
  const [waitTime, setWaitTime] = useState(estimatedWaitTime);
  const [doctorStatus, setDoctorStatus] = useState('preparing');

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTime(prev => Math.max(0, prev - 1));
      if (waitTime <= 2) {
        setDoctorStatus('ready');
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [waitTime]);

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          waitingRoom: 'प्रतीक्षा कक्ष',
          estimatedWait: 'अनुमानित प्रतीक्षा समय',
          minutes: 'मिनट',
          doctorStatus: 'डॉक्टर की स्थिति',
          preparing: 'तैयारी कर रहे हैं',
          ready: 'तैयार हैं',
          joinConsultation: 'परामर्श में शामिल हों',
          healthTips: 'स्वास्थ्य सुझाव',
          checkConnection: 'कनेक्शन जांचें'
        };
      case 'pa':
        return {
          waitingRoom: 'ਉਡੀਕ ਕਮਰਾ',
          estimatedWait: 'ਅਨੁਮਾਨਿਤ ਉਡੀਕ ਸਮਾਂ',
          minutes: 'ਮਿੰਟ',
          doctorStatus: 'ਡਾਕਟਰ ਦੀ ਸਥਿਤੀ',
          preparing: 'ਤਿਆਰੀ ਕਰ ਰਹੇ ਹਨ',
          ready: 'ਤਿਆਰ ਹਨ',
          joinConsultation: 'ਸਲਾਹ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ',
          healthTips: 'ਸਿਹਤ ਸੁਝਾਅ',
          checkConnection: 'ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ'
        };
      default:
        return {
          waitingRoom: 'Waiting Room',
          estimatedWait: 'Estimated Wait Time',
          minutes: 'minutes',
          doctorStatus: 'Doctor Status',
          preparing: 'Preparing',
          ready: 'Ready',
          joinConsultation: 'Join Consultation',
          healthTips: 'Health Tips',
          checkConnection: 'Check Connection'
        };
    }
  };

  const text = getLanguageText();

  const healthTips = [
    {
      id: 1,
      title: currentLanguage === 'hi' ? 'परामर्श से पहले' : currentLanguage === 'pa' ? 'ਸਲਾਹ ਤੋਂ ਪਹਿਲਾਂ' : 'Before Consultation',
      content: currentLanguage === 'hi' ? 'अपने लक्षणों की एक सूची तैयार करें और कोई भी दवा जो आप ले रहे हैं उसे तैयार रखें।' : currentLanguage === 'pa' ? 'ਆਪਣੇ ਲੱਛਣਾਂ ਦੀ ਸੂਚੀ ਤਿਆਰ ਕਰੋ ਅਤੇ ਕੋਈ ਵੀ ਦਵਾਈ ਜੋ ਤੁਸੀਂ ਲੈ ਰਹੇ ਹੋ ਉਸਨੂੰ ਤਿਆਰ ਰੱਖੋ।' : 'Prepare a list of your symptoms and have any medications you are taking ready.',
      icon: 'FileText'
    },
    {
      id: 2,
      title: currentLanguage === 'hi' ? 'स्पष्ट संवाद' : currentLanguage === 'pa' ? 'ਸਪੱਸ਼ਟ ਗੱਲਬਾਤ' : 'Clear Communication',
      content: currentLanguage === 'hi' ? 'अपने लक्षणों के बारे में खुलकर और ईमानदारी से बात करें। कोई भी जानकारी न छुपाएं।' : currentLanguage === 'pa' ? 'ਆਪਣੇ ਲੱਛਣਾਂ ਬਾਰੇ ਖੁੱਲ੍ਹ ਕੇ ਅਤੇ ਇਮਾਨਦਾਰੀ ਨਾਲ ਗੱਲ ਕਰੋ। ਕੋਈ ਵੀ ਜਾਣਕਾਰੀ ਨਾ ਛੁਪਾਓ।' : 'Speak openly and honestly about your symptoms. Do not hide any information.',
      icon: 'MessageCircle'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-cultural">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">{text?.waitingRoom}</h2>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${doctorStatus === 'ready' ? 'bg-success animate-pulse' : 'bg-warning'}`}></div>
          <span className="text-sm text-text-secondary">
            {doctorStatus === 'ready' ? text?.ready : text?.preparing}
          </span>
        </div>
      </div>
      {/* Doctor Info */}
      <div className="flex items-center space-x-4 mb-6 p-4 bg-muted rounded-lg">
        <div className="w-16 h-16 rounded-full overflow-hidden">
          <Image
            src={doctor?.avatar}
            alt={doctor?.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{doctor?.name}</h3>
          <p className="text-sm text-text-secondary">{doctor?.specialization}</p>
          <div className="flex items-center space-x-1 mt-1">
            <Icon name="Star" size={16} className="text-accent fill-current" />
            <span className="text-sm text-text-secondary">{doctor?.rating} ({doctor?.reviews} reviews)</span>
          </div>
        </div>
      </div>
      {/* Wait Time */}
      <div className="text-center mb-6">
        <div className="text-3xl font-bold text-primary mb-2">{waitTime}</div>
        <p className="text-text-secondary">{text?.estimatedWait}: {waitTime} {text?.minutes}</p>
      </div>
      {/* Connection Check */}
      <div className="mb-6">
        <Button
          variant="outline"
          fullWidth
          iconName="Wifi"
          iconPosition="left"
          className="mb-4"
        >
          {text?.checkConnection}
        </Button>
      </div>
      {/* Health Tips */}
      <div className="mb-6">
        <h4 className="font-medium text-text-primary mb-3">{text?.healthTips}</h4>
        <div className="space-y-3">
          {healthTips?.map((tip) => (
            <div key={tip?.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
              <Icon name={tip?.icon} size={20} className="text-primary mt-0.5" />
              <div>
                <h5 className="font-medium text-sm text-text-primary mb-1">{tip?.title}</h5>
                <p className="text-xs text-text-secondary">{tip?.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Join Button */}
      <Button
        variant={doctorStatus === 'ready' ? 'default' : 'secondary'}
        fullWidth
        iconName="Video"
        iconPosition="left"
        disabled={doctorStatus !== 'ready'}
        onClick={onJoinConsultation}
        className={doctorStatus === 'ready' ? 'animate-pulse' : ''}
      >
        {text?.joinConsultation}
      </Button>
    </div>
  );
};

export default WaitingRoom;