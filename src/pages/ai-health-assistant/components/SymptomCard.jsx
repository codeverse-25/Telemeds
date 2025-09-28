import React from 'react';
import Icon from '../../../components/AppIcon';

const SymptomCard = ({ symptom, onClick, isSelected = false, currentLanguage = 'en' }) => {
  const getSymptomText = () => {
    switch (currentLanguage) {
      case 'hi':
        return symptom?.labelHi || symptom?.label;
      case 'pa':
        return symptom?.labelPa || symptom?.label;
      default:
        return symptom?.label;
    }
  };

  const getDescriptionText = () => {
    switch (currentLanguage) {
      case 'hi':
        return symptom?.descriptionHi || symptom?.description;
      case 'pa':
        return symptom?.descriptionPa || symptom?.description;
      default:
        return symptom?.description;
    }
  };

  return (
    <button
      onClick={() => onClick(symptom)}
      className={`w-full p-4 rounded-xl border-2 transition-all duration-normal hover:shadow-md text-left ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-md'
          : 'border-border bg-card hover:border-primary/30'
      }`}
    >
      <div className="flex items-start space-x-3">
        <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
          isSelected ? 'bg-primary text-white' : 'bg-muted text-primary'
        }`}>
          <Icon name={symptom?.icon} size={24} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium text-sm mb-1 ${
            isSelected ? 'text-primary' : 'text-text-primary'
          }`}>
            {getSymptomText()}
          </h3>
          <p className="text-xs text-text-secondary line-clamp-2">
            {getDescriptionText()}
          </p>
        </div>
        
        {isSelected && (
          <div className="flex-shrink-0">
            <Icon name="Check" size={16} color="var(--color-primary)" />
          </div>
        )}
      </div>
    </button>
  );
};

export default SymptomCard;