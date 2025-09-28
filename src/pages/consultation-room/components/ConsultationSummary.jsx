import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ConsultationSummary = ({ consultation, onDownload, onScheduleFollowup, currentLanguage }) => {
  const [showPrescription, setShowPrescription] = useState(false);

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          consultationSummary: 'परामर्श सारांश',
          duration: 'अवधि',
          diagnosis: 'निदान',
          prescription: 'नुस्खा',
          recommendations: 'सुझाव',
          followUp: 'अगली मुलाकात',
          download: 'डाउनलोड करें',
          scheduleFollowup: 'अगली मुलाकात तय करें',
          viewPrescription: 'नुस्खा देखें',
          hidePrescription: 'नुस्खा छुपाएं',
          consultationDate: 'परामर्श की तारीख',
          doctorNotes: 'डॉक्टर की टिप्पणी',
          nextSteps: 'अगले कदम'
        };
      case 'pa':
        return {
          consultationSummary: 'ਸਲਾਹ ਸਾਰਾਂਸ਼',
          duration: 'ਮਿਆਦ',
          diagnosis: 'ਨਿਦਾਨ',
          prescription: 'ਨੁਸਖਾ',
          recommendations: 'ਸੁਝਾਅ',
          followUp: 'ਅਗਲੀ ਮੁਲਾਕਾਤ',
          download: 'ਡਾਊਨਲੋਡ ਕਰੋ',
          scheduleFollowup: 'ਅਗਲੀ ਮੁਲਾਕਾਤ ਤੈਅ ਕਰੋ',
          viewPrescription: 'ਨੁਸਖਾ ਵੇਖੋ',
          hidePrescription: 'ਨੁਸਖਾ ਲੁਕਾਓ',
          consultationDate: 'ਸਲਾਹ ਦੀ ਤਾਰੀਖ',
          doctorNotes: 'ਡਾਕਟਰ ਦੀਆਂ ਟਿੱਪਣੀਆਂ',
          nextSteps: 'ਅਗਲੇ ਕਦਮ'
        };
      default:
        return {
          consultationSummary: 'Consultation Summary',
          duration: 'Duration',
          diagnosis: 'Diagnosis',
          prescription: 'Prescription',
          recommendations: 'Recommendations',
          followUp: 'Follow-up',
          download: 'Download',
          scheduleFollowup: 'Schedule Follow-up',
          viewPrescription: 'View Prescription',
          hidePrescription: 'Hide Prescription',
          consultationDate: 'Consultation Date',
          doctorNotes: 'Doctor Notes',
          nextSteps: 'Next Steps'
        };
    }
  };

  const text = getLanguageText();

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString(
      currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'pa' ? 'pa-IN' : 'en-IN',
      { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  };

  const formatDuration = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hrs > 0) {
      return `${hrs}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-cultural">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="FileCheck" size={24} className="text-success" />
          <h2 className="text-xl font-semibold text-text-primary">{text?.consultationSummary}</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={onDownload}
          >
            {text?.download}
          </Button>
        </div>
      </div>
      {/* Doctor Info */}
      <div className="flex items-center space-x-4 mb-6 p-4 bg-muted rounded-lg">
        <div className="w-16 h-16 rounded-full overflow-hidden">
          <Image
            src={consultation?.doctor?.avatar}
            alt={consultation?.doctor?.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{consultation?.doctor?.name}</h3>
          <p className="text-sm text-text-secondary">{consultation?.doctor?.specialization}</p>
          <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
            <span>{text?.consultationDate}: {formatDate(consultation?.date)}</span>
            <span>{text?.duration}: {formatDuration(consultation?.duration)}</span>
          </div>
        </div>
      </div>
      {/* Diagnosis */}
      <div className="mb-6">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="Stethoscope" size={20} className="mr-2 text-primary" />
          {text?.diagnosis}
        </h4>
        <div className="bg-muted p-4 rounded-lg">
          <p className="text-text-primary">{consultation?.diagnosis}</p>
        </div>
      </div>
      {/* Prescription */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-text-primary flex items-center">
            <Icon name="Pill" size={20} className="mr-2 text-primary" />
            {text?.prescription}
          </h4>
          <Button
            variant="ghost"
            size="sm"
            iconName={showPrescription ? "ChevronUp" : "ChevronDown"}
            onClick={() => setShowPrescription(!showPrescription)}
          >
            {showPrescription ? text?.hidePrescription : text?.viewPrescription}
          </Button>
        </div>
        
        {showPrescription && (
          <div className="bg-white border border-border rounded-lg p-4">
            <div className="space-y-4">
              {consultation?.prescription?.map((med, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                  <Icon name="Pill" size={16} className="text-primary mt-1" />
                  <div className="flex-1">
                    <h5 className="font-medium text-text-primary">{med?.name}</h5>
                    <p className="text-sm text-text-secondary">{med?.dosage}</p>
                    <p className="text-sm text-text-secondary">{med?.instructions}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-text-primary">{med?.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Doctor Notes */}
      <div className="mb-6">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="FileText" size={20} className="mr-2 text-primary" />
          {text?.doctorNotes}
        </h4>
        <div className="bg-muted p-4 rounded-lg">
          <p className="text-text-primary">{consultation?.notes}</p>
        </div>
      </div>
      {/* Recommendations */}
      <div className="mb-6">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="Lightbulb" size={20} className="mr-2 text-primary" />
          {text?.recommendations}
        </h4>
        <div className="space-y-2">
          {consultation?.recommendations?.map((rec, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
              <Icon name="CheckCircle" size={16} className="text-success mt-1" />
              <p className="text-sm text-text-primary">{rec}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Next Steps */}
      <div className="mb-6">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="ArrowRight" size={20} className="mr-2 text-primary" />
          {text?.nextSteps}
        </h4>
        <div className="space-y-2">
          {consultation?.nextSteps?.map((step, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                {index + 1}
              </div>
              <p className="text-sm text-text-primary">{step}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Follow-up */}
      {consultation?.followUpRequired && (
        <div className="border-t border-border pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-text-primary mb-1">{text?.followUp}</h4>
              <p className="text-sm text-text-secondary">
                {currentLanguage === 'hi' ? 'अगली मुलाकात की सिफारिश की गई है' : 
                 currentLanguage === 'pa'? 'ਅਗਲੀ ਮੁਲਾਕਾਤ ਦੀ ਸਿਫਾਰਸ਼ ਕੀਤੀ ਗਈ ਹੈ' : 'Follow-up consultation recommended'}
              </p>
            </div>
            <Button
              variant="default"
              iconName="Calendar"
              iconPosition="left"
              onClick={onScheduleFollowup}
            >
              {text?.scheduleFollowup}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultationSummary;