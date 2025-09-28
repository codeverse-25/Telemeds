import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DoctorProfile = ({ doctor, onBookConsultation, currentLanguage }) => {
  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          experience: 'अनुभव',
          years: 'साल',
          specialization: 'विशेषज्ञता',
          qualifications: 'योग्यता',
          languages: 'भाषाएं',
          consultationFee: 'परामर्श शुल्क',
          availability: 'उपलब्धता',
          bookConsultation: 'परामर्श बुक करें',
          rating: 'रेटिंग',
          reviews: 'समीक्षाएं',
          available: 'उपलब्ध',
          busy: 'व्यस्त',
          offline: 'ऑफलाइन'
        };
      case 'pa':
        return {
          experience: 'ਤਜਰਬਾ',
          years: 'ਸਾਲ',
          specialization: 'ਵਿਸ਼ੇਸ਼ਤਾ',
          qualifications: 'ਯੋਗਤਾ',
          languages: 'ਭਾਸ਼ਾਵਾਂ',
          consultationFee: 'ਸਲਾਹ ਫੀਸ',
          availability: 'ਉਪਲਬਧਤਾ',
          bookConsultation: 'ਸਲਾਹ ਬੁੱਕ ਕਰੋ',
          rating: 'ਰੇਟਿੰਗ',
          reviews: 'ਸਮੀਖਿਆਵਾਂ',
          available: 'ਉਪਲਬਧ',
          busy: 'ਵਿਅਸਤ',
          offline: 'ਆਫਲਾਈਨ'
        };
      default:
        return {
          experience: 'Experience',
          years: 'years',
          specialization: 'Specialization',
          qualifications: 'Qualifications',
          languages: 'Languages',
          consultationFee: 'Consultation Fee',
          availability: 'Availability',
          bookConsultation: 'Book Consultation',
          rating: 'Rating',
          reviews: 'reviews',
          available: 'Available',
          busy: 'Busy',
          offline: 'Offline'
        };
    }
  };

  const text = getLanguageText();

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'text-success';
      case 'busy': return 'text-warning';
      case 'offline': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available': return text?.available;
      case 'busy': return text?.busy;
      case 'offline': return text?.offline;
      default: return status;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-cultural">
      {/* Header */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="w-20 h-20 rounded-full overflow-hidden">
          <Image
            src={doctor?.avatar}
            alt={doctor?.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold text-text-primary">{doctor?.name}</h2>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                doctor?.status === 'available' ? 'bg-success' : 
                doctor?.status === 'busy' ? 'bg-warning' : 'bg-error'
              }`}></div>
              <span className={`text-sm ${getStatusColor(doctor?.status)}`}>
                {getStatusText(doctor?.status)}
              </span>
            </div>
          </div>
          <p className="text-text-secondary mb-2">{doctor?.specialization}</p>
          <div className="flex items-center space-x-4 text-sm text-text-secondary">
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={16} className="text-accent fill-current" />
              <span>{doctor?.rating}</span>
              <span>({doctor?.reviews} {text?.reviews})</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={16} />
              <span>{doctor?.experience} {text?.years} {text?.experience}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Qualifications */}
        <div>
          <h4 className="font-semibold text-text-primary mb-3 flex items-center">
            <Icon name="GraduationCap" size={18} className="mr-2 text-primary" />
            {text?.qualifications}
          </h4>
          <div className="space-y-2">
            {doctor?.qualifications?.map((qual, index) => (
              <div key={index} className="text-sm text-text-secondary bg-muted p-2 rounded">
                {qual}
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div>
          <h4 className="font-semibold text-text-primary mb-3 flex items-center">
            <Icon name="Globe" size={18} className="mr-2 text-primary" />
            {text?.languages}
          </h4>
          <div className="flex flex-wrap gap-2">
            {doctor?.languages?.map((lang, index) => (
              <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
      {/* Specializations */}
      <div className="mb-6">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="Stethoscope" size={18} className="mr-2 text-primary" />
          {text?.specialization}
        </h4>
        <div className="flex flex-wrap gap-2">
          {doctor?.specializations?.map((spec, index) => (
            <span key={index} className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full">
              {spec}
            </span>
          ))}
        </div>
      </div>
      {/* Availability */}
      <div className="mb-6">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="Calendar" size={18} className="mr-2 text-primary" />
          {text?.availability}
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {doctor?.availability?.map((slot, index) => (
            <div key={index} className="text-center p-2 bg-muted rounded text-sm">
              <div className="font-medium text-text-primary">{slot?.day}</div>
              <div className="text-text-secondary">{slot?.time}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Consultation Fee */}
      <div className="flex items-center justify-between p-4 bg-muted rounded-lg mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="IndianRupee" size={20} className="text-primary" />
          <span className="font-semibold text-text-primary">{text?.consultationFee}</span>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">₹{doctor?.consultationFee}</div>
          <div className="text-sm text-text-secondary">
            {currentLanguage === 'hi' ? 'प्रति परामर्श' : 
             currentLanguage === 'pa'? 'ਪ੍ਰਤੀ ਸਲਾਹ' : 'per consultation'}
          </div>
        </div>
      </div>
      {/* Book Consultation Button */}
      <Button
        variant="default"
        fullWidth
        iconName="Video"
        iconPosition="left"
        onClick={onBookConsultation}
        disabled={doctor?.status !== 'available'}
        className={doctor?.status === 'available' ? 'animate-pulse' : ''}
      >
        {text?.bookConsultation}
      </Button>
      {/* Additional Info */}
      {doctor?.status !== 'available' && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Info" size={16} className="text-warning" />
            <span className="text-sm text-warning">
              {doctor?.status === 'busy' 
                ? (currentLanguage === 'hi' ? 'डॉक्टर वर्तमान में व्यस्त हैं। कृपया बाद में प्रयास करें।' :
                   currentLanguage === 'pa'? 'ਡਾਕਟਰ ਇਸ ਵੇਲੇ ਵਿਅਸਤ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' : 'Doctor is currently busy. Please try again later.')
                : (currentLanguage === 'hi' ? 'डॉक्टर वर्तमान में ऑफलाइन हैं।' :
                   currentLanguage === 'pa'? 'ਡਾਕਟਰ ਇਸ ਵੇਲੇ ਆਫਲਾਈਨ ਹਨ।' : 'Doctor is currently offline.')
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorProfile;