import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicator = ({ currentLanguage = 'en' }) => {
  const getTrustText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'विश्वसनीय AI सहायक',
          points: [
            'डॉक्टरों द्वारा निरीक्षित सलाह',
            'चिकित्सा परामर्श का विकल्प नहीं',
            'आपकी गोपनीयता सुरक्षित है',
            'आपातकालीन स्थितियों में तुरंत रेफर करता है'
          ]
        };
      case 'pa':
        return {
          title: 'ਭਰੋਸੇਮੰਦ AI ਸਹਾਇਕ',
          points: [
            'ਡਾਕਟਰਾਂ ਦੁਆਰਾ ਨਿਰੀਖਿਤ ਸਲਾਹ',
            'ਮੈਡੀਕਲ ਸਲਾਹ ਦਾ ਵਿਕਲਪ ਨਹੀਂ',
            'ਤੁਹਾਡੀ ਗੁਪਤਤਾ ਸੁਰੱਖਿਤ ਹੈ',
            'ਐਮਰਜੈਂਸੀ ਵਿੱਚ ਤੁਰੰਤ ਰੈਫਰ ਕਰਦਾ ਹੈ'
          ]
        };
      default:
        return {
          title: 'Trusted AI Assistant',
          points: [
            'Doctor-supervised recommendations',
            'Not a replacement for medical consultation',
            'Your privacy is protected',
            'Immediate referral for emergencies'
          ]
        };
    }
  };

  const text = getTrustText();

  return (
    <div className="bg-muted/50 border border-border rounded-xl p-4">
      <div className="flex items-center space-x-2 mb-3">
        <Icon name="Shield" size={20} color="var(--color-trust-green)" />
        <h3 className="font-medium text-sm text-text-primary">{text?.title}</h3>
      </div>
      <div className="space-y-2">
        {text?.points?.map((point, index) => (
          <div key={index} className="flex items-start space-x-2">
            <Icon name="Check" size={14} color="var(--color-trust-green)" className="mt-0.5 flex-shrink-0" />
            <p className="text-xs text-text-secondary">{point}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustIndicator;