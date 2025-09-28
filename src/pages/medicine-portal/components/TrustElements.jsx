import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustElements = ({ currentLanguage }) => {
  const getText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'भरोसे की गारंटी',
          subtitle: 'आपकी सुरक्षा हमारी प्राथमिकता',
          authenticMedicines: 'प्रामाणिक दवाइयां',
          authenticDesc: 'सभी दवाइयां लाइसेंसी फार्मेसी से',
          licensedPharmacies: 'लाइसेंसी फार्मेसी',
          licensedDesc: 'केवल सत्यापित दवा दुकानों से साझेदारी',
          prescriptionVerification: 'पर्चा सत्यापन',
          prescriptionDesc: 'डॉक्टर द्वारा सत्यापित पर्चे',
          securePayment: 'सुरक्षित भुगतान',
          secureDesc: 'एन्क्रिप्टेड भुगतान गेटवे',
          dataProtection: 'डेटा सुरक्षा',
          dataDesc: 'आपकी जानकारी पूर्णतः सुरक्षित',
          qualityAssurance: 'गुणवत्ता आश्वासन',
          qualityDesc: '100% गुणवत्ता की गारंटी'
        };
      case 'pa':
        return {
          title: 'ਭਰੋਸੇ ਦੀ ਗਾਰੰਟੀ',
          subtitle: 'ਤੁਹਾਡੀ ਸੁਰੱਖਿਆ ਸਾਡੀ ਪ੍ਰਾਥਮਿਕਤਾ',
          authenticMedicines: 'ਪ੍ਰਮਾਣਿਕ ਦਵਾਈਆਂ',
          authenticDesc: 'ਸਾਰੀਆਂ ਦਵਾਈਆਂ ਲਾਇਸੈਂਸੀ ਫਾਰਮੇਸੀ ਤੋਂ',
          licensedPharmacies: 'ਲਾਇਸੈਂਸੀ ਫਾਰਮੇਸੀ',
          licensedDesc: 'ਸਿਰਫ਼ ਤਸਦੀਕ ਸ਼ੁਦਾ ਦਵਾਈ ਦੁਕਾਨਾਂ ਨਾਲ ਸਾਂਝੇਦਾਰੀ',
          prescriptionVerification: 'ਨੁਸਖਾ ਤਸਦੀਕ',
          prescriptionDesc: 'ਡਾਕਟਰ ਦੁਆਰਾ ਤਸਦੀਕ ਸ਼ੁਦਾ ਨੁਸਖੇ',
          securePayment: 'ਸੁਰੱਖਿਤ ਭੁਗਤਾਨ',
          secureDesc: 'ਐਨਕ੍ਰਿਪਟਿਡ ਭੁਗਤਾਨ ਗੇਟਵੇ',
          dataProtection: 'ਡੇਟਾ ਸੁਰੱਖਿਆ',
          dataDesc: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਤ',
          qualityAssurance: 'ਗੁਣਵੱਤਾ ਭਰੋਸਾ',
          qualityDesc: '100% ਗੁਣਵੱਤਾ ਦੀ ਗਾਰੰਟੀ'
        };
      default:
        return {
          title: 'Trust Guarantee',
          subtitle: 'Your safety is our priority',
          authenticMedicines: 'Authentic Medicines',
          authenticDesc: 'All medicines from licensed pharmacies',
          licensedPharmacies: 'Licensed Pharmacies',
          licensedDesc: 'Partnership only with verified medicine stores',
          prescriptionVerification: 'Prescription Verification',
          prescriptionDesc: 'Doctor-verified prescriptions only',
          securePayment: 'Secure Payment',
          secureDesc: 'Encrypted payment gateway',
          dataProtection: 'Data Protection',
          dataDesc: 'Your information is completely secure',
          qualityAssurance: 'Quality Assurance',
          qualityDesc: '100% quality guarantee'
        };
    }
  };

  const text = getText();

  const trustFeatures = [
    {
      icon: 'Shield',
      title: text?.authenticMedicines,
      description: text?.authenticDesc,
      color: 'var(--color-success)'
    },
    {
      icon: 'Award',
      title: text?.licensedPharmacies,
      description: text?.licensedDesc,
      color: 'var(--color-primary)'
    },
    {
      icon: 'FileCheck',
      title: text?.prescriptionVerification,
      description: text?.prescriptionDesc,
      color: 'var(--color-accent)'
    },
    {
      icon: 'Lock',
      title: text?.securePayment,
      description: text?.secureDesc,
      color: 'var(--color-trust-green)'
    },
    {
      icon: 'UserCheck',
      title: text?.dataProtection,
      description: text?.dataDesc,
      color: 'var(--color-medical-blue)'
    },
    {
      icon: 'CheckCircle',
      title: text?.qualityAssurance,
      description: text?.qualityDesc,
      color: 'var(--color-success)'
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001',
      description: 'Information Security Management',
      icon: 'Shield'
    },
    {
      name: 'HIPAA Compliant',
      description: 'Healthcare Data Protection',
      icon: 'Lock'
    },
    {
      name: 'FDA Approved',
      description: 'Medicine Quality Standards',
      icon: 'Award'
    },
    {
      name: 'PCI DSS',
      description: 'Payment Card Security',
      icon: 'CreditCard'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Trust Features */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-cultural">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-2">{text?.title}</h2>
          <p className="text-text-secondary">{text?.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustFeatures?.map((feature, index) => (
            <div
              key={index}
              className="text-center p-4 rounded-lg hover:bg-muted transition-all duration-normal"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <Icon name={feature?.icon} size={32} color={feature?.color} />
                </div>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{feature?.title}</h3>
              <p className="text-sm text-text-secondary">{feature?.description}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Certifications */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-cultural">
        <h3 className="text-lg font-semibold text-text-primary mb-6 text-center">
          Security Certifications & Compliance
        </h3>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications?.map((cert, index) => (
            <div
              key={index}
              className="text-center p-4 border border-border rounded-lg hover:border-primary/50 transition-all duration-normal"
            >
              <Icon name={cert?.icon} size={24} color="var(--color-primary)" className="mx-auto mb-2" />
              <h4 className="font-medium text-text-primary text-sm mb-1">{cert?.name}</h4>
              <p className="text-xs text-text-secondary">{cert?.description}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Statistics */}
      <div className="bg-cultural-gradient rounded-xl p-6 text-white">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold mb-1">50,000+</div>
            <div className="text-sm opacity-90">Verified Prescriptions</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">500+</div>
            <div className="text-sm opacity-90">Partner Pharmacies</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">99.9%</div>
            <div className="text-sm opacity-90">Uptime Guarantee</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">24/7</div>
            <div className="text-sm opacity-90">Customer Support</div>
          </div>
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="bg-emergency-red/10 border border-emergency-red/20 rounded-xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emergency-red rounded-full flex items-center justify-center animate-pulse-emergency">
            <Icon name="Phone" size={24} color="white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-text-primary mb-1">Emergency Medicine Support</h3>
            <p className="text-sm text-text-secondary">
              Need urgent medication? Call our 24/7 emergency helpline: <strong>1800-123-4567</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustElements;