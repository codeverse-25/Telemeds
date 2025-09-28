import React from 'react';
import Icon from '../../../components/AppIcon';

const HealthEducationCard = ({ topic, onClick, currentLanguage = 'en' }) => {
  const getTopicText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: topic?.titleHi || topic?.title,
          description: topic?.descriptionHi || topic?.description,
          readMore: 'और पढ़ें'
        };
      case 'pa':
        return {
          title: topic?.titlePa || topic?.title,
          description: topic?.descriptionPa || topic?.description,
          readMore: 'ਹੋਰ ਪੜ੍ਹੋ'
        };
      default:
        return {
          title: topic?.title,
          description: topic?.description,
          readMore: 'Read More'
        };
    }
  };

  const text = getTopicText();

  return (
    <button
      onClick={() => onClick(topic)}
      className="w-full p-4 bg-card border border-border rounded-xl hover:shadow-md hover:border-primary/30 transition-all duration-normal text-left group"
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 w-12 h-12 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
          <Icon name={topic?.icon} size={24} color="var(--color-primary)" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm text-text-primary mb-2 group-hover:text-primary transition-colors">
            {text?.title}
          </h3>
          <p className="text-xs text-text-secondary line-clamp-2 mb-3">
            {text?.description}
          </p>
          
          <div className="flex items-center space-x-1 text-primary">
            <span className="text-xs font-medium">{text?.readMore}</span>
            <Icon name="ArrowRight" size={14} />
          </div>
        </div>
      </div>
    </button>
  );
};

export default HealthEducationCard;