import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RecordCategories = ({ onCategorySelect, selectedCategory }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getCategoriesText = () => {
    switch (currentLanguage) {
      case 'hi':
        return [
          { id: 'all', name: 'सभी रिकॉर्ड', icon: 'FolderOpen', count: 47 },
          { id: 'prescriptions', name: 'प्रिस्क्रिप्शन', icon: 'FileText', count: 15 },
          { id: 'test-results', name: 'टेस्ट रिपोर्ट', icon: 'Activity', count: 12 },
          { id: 'consultations', name: 'परामर्श नोट्स', icon: 'MessageSquare', count: 8 },
          { id: 'vaccinations', name: 'टीकाकरण', icon: 'Syringe', count: 6 },
          { id: 'family-history', name: 'पारिवारिक इतिहास', icon: 'Users', count: 6 }
        ];
      case 'pa':
        return [
          { id: 'all', name: 'ਸਾਰੇ ਰਿਕਾਰਡ', icon: 'FolderOpen', count: 47 },
          { id: 'prescriptions', name: 'ਨੁਸਖੇ', icon: 'FileText', count: 15 },
          { id: 'test-results', name: 'ਟੈਸਟ ਰਿਪੋਰਟਾਂ', icon: 'Activity', count: 12 },
          { id: 'consultations', name: 'ਸਲਾਹ ਨੋਟਸ', icon: 'MessageSquare', count: 8 },
          { id: 'vaccinations', name: 'ਟੀਕਾਕਰਨ', icon: 'Syringe', count: 6 },
          { id: 'family-history', name: 'ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ', icon: 'Users', count: 6 }
        ];
      default:
        return [
          { id: 'all', name: 'All Records', icon: 'FolderOpen', count: 47 },
          { id: 'prescriptions', name: 'Prescriptions', icon: 'FileText', count: 15 },
          { id: 'test-results', name: 'Test Results', icon: 'Activity', count: 12 },
          { id: 'consultations', name: 'Consultation Notes', icon: 'MessageSquare', count: 8 },
          { id: 'vaccinations', name: 'Vaccinations', icon: 'Syringe', count: 6 },
          { id: 'family-history', name: 'Family History', icon: 'Users', count: 6 }
        ];
    }
  };

  const categories = getCategoriesText();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {categories?.map((category) => (
        <button
          key={category?.id}
          onClick={() => onCategorySelect(category?.id)}
          className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-md ${
            selectedCategory === category?.id
              ? 'border-primary bg-primary/5 shadow-md'
              : 'border-border bg-card hover:border-primary/30'
          }`}
        >
          <div className="flex flex-col items-center space-y-2">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              selectedCategory === category?.id
                ? 'bg-primary text-white' :'bg-muted text-text-secondary'
            }`}>
              <Icon name={category?.icon} size={24} strokeWidth={2} />
            </div>
            <div className="text-center">
              <h3 className="font-medium text-sm text-text-primary">{category?.name}</h3>
              <p className="text-xs text-text-secondary mt-1">{category?.count} files</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default RecordCategories;