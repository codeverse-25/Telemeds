import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getStatsText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          totalRecords: 'कुल रिकॉर्ड',
          recentUploads: 'हाल की अपलोड',
          sharedFiles: 'साझा फ़ाइलें',
          storageUsed: 'उपयोग किया गया स्टोरेज'
        };
      case 'pa':
        return {
          totalRecords: 'ਕੁੱਲ ਰਿਕਾਰਡ',
          recentUploads: 'ਹਾਲ ਦੀਆਂ ਅਪਲੋਡਾਂ',
          sharedFiles: 'ਸਾਂਝੀਆਂ ਫਾਈਲਾਂ',
          storageUsed: 'ਵਰਤਿਆ ਗਿਆ ਸਟੋਰੇਜ'
        };
      default:
        return {
          totalRecords: 'Total Records',
          recentUploads: 'Recent Uploads',
          sharedFiles: 'Shared Files',
          storageUsed: 'Storage Used'
        };
    }
  };

  const text = getStatsText();

  const stats = [
    {
      label: text?.totalRecords,
      value: '47',
      icon: 'FolderOpen',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: text?.recentUploads,
      value: '5',
      icon: 'Upload',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: text?.sharedFiles,
      value: '12',
      icon: 'Share2',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: text?.storageUsed,
      value: '2.4 GB',
      icon: 'HardDrive',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} strokeWidth={2} />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-text-primary mb-1">
              {stat?.value}
            </div>
            <div className="text-sm text-text-secondary">
              {stat?.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;