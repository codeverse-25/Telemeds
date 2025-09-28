import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyAlert = ({ isVisible, onClose, currentLanguage = 'en' }) => {
  if (!isVisible) return null;

  const getAlertText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'तत्काल चिकित्सा सहायता की आवश्यकता',
          description: 'आपके लक्षणों के आधार पर, हम तुरंत डॉक्टर से सलाह लेने की सलाह देते हैं।',
          emergency: 'आपातकालीन कॉल',
          consult: 'डॉक्टर से सलाह लें',
          close: 'बंद करें'
        };
      case 'pa':
        return {
          title: 'ਤੁਰੰਤ ਮੈਡੀਕਲ ਸਹਾਇਤਾ ਦੀ ਲੋੜ',
          description: 'ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਦੇ ਆਧਾਰ ਤੇ, ਅਸੀਂ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰਨ ਦੀ ਸਿਫਾਰਸ਼ ਕਰਦੇ ਹਾਂ।',
          emergency: 'ਐਮਰਜੈਂਸੀ ਕਾਲ',
          consult: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ',
          close: 'ਬੰਦ ਕਰੋ'
        };
      default:
        return {
          title: 'Immediate Medical Attention Required',
          description: 'Based on your symptoms, we recommend consulting with a doctor immediately.',
          emergency: 'Emergency Call',
          consult: 'Consult Doctor',
          close: 'Close'
        };
    }
  };

  const text = getAlertText();

  return (
    <div className="fixed inset-0 z-modal bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-xl max-w-md w-full animate-scale-in">
        <div className="p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-emergency-red rounded-full flex items-center justify-center animate-pulse-emergency">
                <Icon name="AlertTriangle" size={24} color="white" />
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {text?.title}
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                {text?.description}
              </p>
              
              <div className="flex flex-col space-y-3">
                <Button
                  variant="destructive"
                  fullWidth
                  iconName="Phone"
                  iconPosition="left"
                  className="animate-pulse-emergency bg-emergency-red hover:bg-emergency-red/90"
                >
                  {text?.emergency}
                </Button>
                
                <Link to="/consultation-room" className="w-full">
                  <Button
                    variant="default"
                    fullWidth
                    iconName="Video"
                    iconPosition="left"
                  >
                    {text?.consult}
                  </Button>
                </Link>
                
                <Button
                  variant="ghost"
                  fullWidth
                  onClick={onClose}
                >
                  {text?.close}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyAlert;