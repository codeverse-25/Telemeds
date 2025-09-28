import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreConsultationForm = ({ onSubmit, currentLanguage }) => {
  const [formData, setFormData] = useState({
    chiefComplaint: '',
    symptoms: [],
    duration: '',
    severity: '',
    currentMedications: '',
    allergies: '',
    previousConsultations: '',
    familyHistory: '',
    consentRecording: false,
    consentDataSharing: false
  });

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          preConsultation: 'परामर्श पूर्व फॉर्म',
          chiefComplaint: 'मुख्य समस्या',
          symptoms: 'लक्षण',
          duration: 'अवधि',
          severity: 'गंभीरता',
          currentMedications: 'वर्तमान दवाएं',
          allergies: 'एलर्जी',
          previousConsultations: 'पिछले परामर्श',
          familyHistory: 'पारिवारिक इतिहास',
          consentRecording: 'रिकॉर्डिंग की सहमति',
          consentDataSharing: 'डेटा साझाकरण की सहमति',
          submit: 'जमा करें',
          mild: 'हल्का',
          moderate: 'मध्यम',
          severe: 'गंभीर',
          days: 'दिन',
          weeks: 'सप्ताह',
          months: 'महीने'
        };
      case 'pa':
        return {
          preConsultation: 'ਸਲਾਹ ਤੋਂ ਪਹਿਲਾਂ ਫਾਰਮ',
          chiefComplaint: 'ਮੁੱਖ ਸਮੱਸਿਆ',
          symptoms: 'ਲੱਛਣ',
          duration: 'ਮਿਆਦ',
          severity: 'ਗੰਭੀਰਤਾ',
          currentMedications: 'ਮੌਜੂਦਾ ਦਵਾਈਆਂ',
          allergies: 'ਐਲਰਜੀ',
          previousConsultations: 'ਪਿਛਲੀਆਂ ਸਲਾਹਾਂ',
          familyHistory: 'ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ',
          consentRecording: 'ਰਿਕਾਰਡਿੰਗ ਦੀ ਸਹਿਮਤੀ',
          consentDataSharing: 'ਡੇਟਾ ਸਾਂਝਾਕਰਨ ਦੀ ਸਹਿਮਤੀ',
          submit: 'ਜਮ੍ਹਾਂ ਕਰੋ',
          mild: 'ਹਲਕਾ',
          moderate: 'ਮੱਧਮ',
          severe: 'ਗੰਭੀਰ',
          days: 'ਦਿਨ',
          weeks: 'ਹਫ਼ਤੇ',
          months: 'ਮਹੀਨੇ'
        };
      default:
        return {
          preConsultation: 'Pre-Consultation Form',
          chiefComplaint: 'Chief Complaint',
          symptoms: 'Symptoms',
          duration: 'Duration',
          severity: 'Severity',
          currentMedications: 'Current Medications',
          allergies: 'Allergies',
          previousConsultations: 'Previous Consultations',
          familyHistory: 'Family History',
          consentRecording: 'Consent to Recording',
          consentDataSharing: 'Consent to Data Sharing',
          submit: 'Submit',
          mild: 'Mild',
          moderate: 'Moderate',
          severe: 'Severe',
          days: 'Days',
          weeks: 'Weeks',
          months: 'Months'
        };
    }
  };

  const text = getLanguageText();

  const severityOptions = [
    { value: 'mild', label: text?.mild },
    { value: 'moderate', label: text?.moderate },
    { value: 'severe', label: text?.severe }
  ];

  const durationOptions = [
    { value: '1-3 days', label: `1-3 ${text?.days}` },
    { value: '1 week', label: `1 ${text?.weeks}` },
    { value: '2-4 weeks', label: `2-4 ${text?.weeks}` },
    { value: '1-3 months', label: `1-3 ${text?.months}` },
    { value: '3+ months', label: `3+ ${text?.months}` }
  ];

  const commonSymptoms = [
    { id: 'fever', label: currentLanguage === 'hi' ? 'बुखार' : currentLanguage === 'pa' ? 'ਬੁਖਾਰ' : 'Fever' },
    { id: 'headache', label: currentLanguage === 'hi' ? 'सिरदर्द' : currentLanguage === 'pa' ? 'ਸਿਰ ਦਰਦ' : 'Headache' },
    { id: 'cough', label: currentLanguage === 'hi' ? 'खांसी' : currentLanguage === 'pa' ? 'ਖੰਘ' : 'Cough' },
    { id: 'fatigue', label: currentLanguage === 'hi' ? 'थकान' : currentLanguage === 'pa' ? 'ਥਕਾਵਟ' : 'Fatigue' },
    { id: 'nausea', label: currentLanguage === 'hi' ? 'मतली' : currentLanguage === 'pa' ? 'ਜੀ ਮਿਚਲਾਉਣਾ' : 'Nausea' },
    { id: 'pain', label: currentLanguage === 'hi' ? 'दर्द' : currentLanguage === 'pa' ? 'ਦਰਦ' : 'Pain' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSymptomChange = (symptomId, checked) => {
    setFormData(prev => ({
      ...prev,
      symptoms: checked 
        ? [...prev?.symptoms, symptomId]
        : prev?.symptoms?.filter(s => s !== symptomId)
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-cultural">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="FileText" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">{text?.preConsultation}</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Chief Complaint */}
        <Input
          label={text?.chiefComplaint}
          type="text"
          placeholder={currentLanguage === 'hi' ? 'अपनी मुख्य समस्या बताएं' : currentLanguage === 'pa' ? 'ਆਪਣੀ ਮੁੱਖ ਸਮੱਸਿਆ ਦੱਸੋ' : 'Describe your main health concern'}
          value={formData?.chiefComplaint}
          onChange={(e) => handleInputChange('chiefComplaint', e?.target?.value)}
          required
        />

        {/* Symptoms */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">{text?.symptoms}</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {commonSymptoms?.map((symptom) => (
              <Checkbox
                key={symptom?.id}
                label={symptom?.label}
                checked={formData?.symptoms?.includes(symptom?.id)}
                onChange={(e) => handleSymptomChange(symptom?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Duration and Severity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label={text?.duration}
            options={durationOptions}
            value={formData?.duration}
            onChange={(value) => handleInputChange('duration', value)}
            placeholder={currentLanguage === 'hi' ? 'अवधि चुनें' : currentLanguage === 'pa' ? 'ਮਿਆਦ ਚੁਣੋ' : 'Select duration'}
          />
          <Select
            label={text?.severity}
            options={severityOptions}
            value={formData?.severity}
            onChange={(value) => handleInputChange('severity', value)}
            placeholder={currentLanguage === 'hi' ? 'गंभीरता चुनें' : currentLanguage === 'pa' ? 'ਗੰਭੀਰਤਾ ਚੁਣੋ' : 'Select severity'}
          />
        </div>

        {/* Current Medications */}
        <Input
          label={text?.currentMedications}
          type="text"
          placeholder={currentLanguage === 'hi' ? 'वर्तमान में ली जा रही दवाएं' : currentLanguage === 'pa' ? 'ਮੌਜੂਦਾ ਦਵਾਈਆਂ' : 'Current medications you are taking'}
          value={formData?.currentMedications}
          onChange={(e) => handleInputChange('currentMedications', e?.target?.value)}
        />

        {/* Allergies */}
        <Input
          label={text?.allergies}
          type="text"
          placeholder={currentLanguage === 'hi' ? 'कोई एलर्जी या प्रतिक्रिया' : currentLanguage === 'pa' ? 'ਕੋਈ ਐਲਰਜੀ ਜਾਂ ਪ੍ਰਤੀਕਿਰਿਆ' : 'Any allergies or reactions'}
          value={formData?.allergies}
          onChange={(e) => handleInputChange('allergies', e?.target?.value)}
        />

        {/* Previous Consultations */}
        <Input
          label={text?.previousConsultations}
          type="text"
          placeholder={currentLanguage === 'hi' ? 'पिछले डॉक्टर के परामर्श' : currentLanguage === 'pa' ? 'ਪਿਛਲੀਆਂ ਡਾਕਟਰੀ ਸਲਾਹਾਂ' : 'Previous doctor consultations'}
          value={formData?.previousConsultations}
          onChange={(e) => handleInputChange('previousConsultations', e?.target?.value)}
        />

        {/* Family History */}
        <Input
          label={text?.familyHistory}
          type="text"
          placeholder={currentLanguage === 'hi' ? 'पारिवारिक बीमारी का इतिहास' : currentLanguage === 'pa' ? 'ਪਰਿਵਾਰਕ ਬਿਮਾਰੀ ਦਾ ਇਤਿਹਾਸ' : 'Family medical history'}
          value={formData?.familyHistory}
          onChange={(e) => handleInputChange('familyHistory', e?.target?.value)}
        />

        {/* Consent Checkboxes */}
        <div className="space-y-3 p-4 bg-muted rounded-lg">
          <Checkbox
            label={currentLanguage === 'hi' ? 'मैं इस परामर्श की रिकॉर्डिंग के लिए सहमति देता हूं' : currentLanguage === 'pa' ? 'ਮੈਂ ਇਸ ਸਲਾਹ ਦੀ ਰਿਕਾਰਡਿੰਗ ਲਈ ਸਹਿਮਤੀ ਦਿੰਦਾ ਹਾਂ' : 'I consent to recording this consultation'}
            checked={formData?.consentRecording}
            onChange={(e) => handleInputChange('consentRecording', e?.target?.checked)}
          />
          <Checkbox
            label={currentLanguage === 'hi' ? 'मैं चिकित्सा डेटा साझाकरण के लिए सहमति देता हूं' : currentLanguage === 'pa' ? 'ਮੈਂ ਮੈਡੀਕਲ ਡੇਟਾ ਸਾਂਝਾਕਰਨ ਲਈ ਸਹਿਮਤੀ ਦਿੰਦਾ ਹਾਂ' : 'I consent to sharing medical data with healthcare providers'}
            checked={formData?.consentDataSharing}
            onChange={(e) => handleInputChange('consentDataSharing', e?.target?.checked)}
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
        >
          {text?.submit}
        </Button>
      </form>
    </div>
  );
};

export default PreConsultationForm;