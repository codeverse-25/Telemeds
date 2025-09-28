import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getActivityText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'हाल की गतिविधि',
          viewAll: 'सभी देखें',
          activities: [
            { action: 'अपलोड किया गया', file: 'रक्त जांच रिपोर्ट', time: '2 घंटे पहले' },
            { action: 'साझा किया गया', file: 'प्रिस्क्रिप्शन', time: '5 घंटे पहले' },
            { action: 'देखा गया', file: 'एक्स-रे रिपोर्ट', time: '1 दिन पहले' },
            { action: 'अपलोड किया गया', file: 'टीकाकरण रिकॉर्ड', time: '2 दिन पहले' }
          ]
        };
      case 'pa':
        return {
          title: 'ਹਾਲ ਦੀ ਗਤੀਵਿਧੀ',
          viewAll: 'ਸਾਰੇ ਵੇਖੋ',
          activities: [
            { action: 'ਅਪਲੋਡ ਕੀਤਾ ਗਿਆ', file: 'ਖੂਨ ਦੀ ਜਾਂਚ ਰਿਪੋਰਟ', time: '2 ਘੰਟੇ ਪਹਿਲਾਂ' },
            { action: 'ਸਾਂਝਾ ਕੀਤਾ ਗਿਆ', file: 'ਨੁਸਖਾ', time: '5 ਘੰਟੇ ਪਹਿਲਾਂ' },
            { action: 'ਵੇਖਿਆ ਗਿਆ', file: 'ਐਕਸ-ਰੇ ਰਿਪੋਰਟ', time: '1 ਦਿਨ ਪਹਿਲਾਂ' },
            { action: 'ਅਪਲੋਡ ਕੀਤਾ ਗਿਆ', file: 'ਟੀਕਾਕਰਨ ਰਿਕਾਰਡ', time: '2 ਦਿਨ ਪਹਿਲਾਂ' }
          ]
        };
      default:
        return {
          title: 'Recent Activity',
          viewAll: 'View All',
          activities: [
            { action: 'Uploaded', file: 'Blood Test Report', time: '2 hours ago' },
            { action: 'Shared', file: 'Prescription', time: '5 hours ago' },
            { action: 'Viewed', file: 'X-Ray Report', time: '1 day ago' },
            { action: 'Uploaded', file: 'Vaccination Record', time: '2 days ago' }
          ]
        };
    }
  };

  const text = getActivityText();

  const getActivityIcon = (action) => {
    switch (action?.toLowerCase()) {
      case 'uploaded': case'अपलोड किया गया': case'ਅਪਲੋਡ ਕੀਤਾ ਗਿਆ':
        return { icon: 'Upload', color: 'text-success', bgColor: 'bg-success/10' };
      case 'shared': case'साझा किया गया': case'ਸਾਂਝਾ ਕੀਤਾ ਗਿਆ':
        return { icon: 'Share2', color: 'text-warning', bgColor: 'bg-warning/10' };
      case 'viewed': case'देखा गया': case'ਵੇਖਿਆ ਗਿਆ':
        return { icon: 'Eye', color: 'text-primary', bgColor: 'bg-primary/10' };
      default:
        return { icon: 'Activity', color: 'text-text-secondary', bgColor: 'bg-muted' };
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">{text?.title}</h3>
        <button className="text-sm text-primary hover:text-primary/80 font-medium">
          {text?.viewAll}
        </button>
      </div>
      <div className="space-y-4">
        {text?.activities?.map((activity, index) => {
          const iconConfig = getActivityIcon(activity?.action);
          return (
            <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className={`w-10 h-10 rounded-lg ${iconConfig?.bgColor} flex items-center justify-center flex-shrink-0`}>
                <Icon name={iconConfig?.icon} size={18} className={iconConfig?.color} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary">
                  <span className="font-medium">{activity?.action}</span> {activity?.file}
                </p>
                <p className="text-xs text-text-secondary mt-1">{activity?.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;