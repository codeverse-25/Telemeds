import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const FamilyHealthManager = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedMember, setSelectedMember] = useState('self');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getFamilyText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'पारिवारिक स्वास्थ्य प्रबंधन',
          addMember: 'सदस्य जोड़ें',
          members: [
            { id: 'self', name: 'आप', relation: 'स्वयं', records: 47 },
            { id: 'mother', name: 'सुरिंदर कौर', relation: 'माता', records: 23 },
            { id: 'father', name: 'गुरदीप सिंह', relation: 'पिता', records: 18 },
            { id: 'child1', name: 'अर्जुन', relation: 'बेटा', records: 12 }
          ]
        };
      case 'pa':
        return {
          title: 'ਪਰਿਵਾਰਕ ਸਿਹਤ ਪ੍ਰਬੰਧਨ',
          addMember: 'ਮੈਂਬਰ ਜੋੜੋ',
          members: [
            { id: 'self', name: 'ਤੁਸੀਂ', relation: 'ਖੁਦ', records: 47 },
            { id: 'mother', name: 'ਸੁਰਿੰਦਰ ਕੌਰ', relation: 'ਮਾਤਾ', records: 23 },
            { id: 'father', name: 'ਗੁਰਦੀਪ ਸਿੰਘ', relation: 'ਪਿਤਾ', records: 18 },
            { id: 'child1', name: 'ਅਰਜੁਨ', relation: 'ਪੁੱਤਰ', records: 12 }
          ]
        };
      default:
        return {
          title: 'Family Health Management',
          addMember: 'Add Member',
          members: [
            { id: 'self', name: 'You', relation: 'Self', records: 47 },
            { id: 'mother', name: 'Surinder Kaur', relation: 'Mother', records: 23 },
            { id: 'father', name: 'Gurdeep Singh', relation: 'Father', records: 18 },
            { id: 'child1', name: 'Arjun', relation: 'Son', records: 12 }
          ]
        };
    }
  };

  const text = getFamilyText();

  const getAvatarUrl = (memberId) => {
    const avatars = {
      self: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      mother: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      father: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      child1: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=150&h=150&fit=crop&crop=face'
    };
    return avatars?.[memberId] || avatars?.self;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">{text?.title}</h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
        >
          {text?.addMember}
        </Button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {text?.members?.map((member) => (
          <button
            key={member?.id}
            onClick={() => setSelectedMember(member?.id)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
              selectedMember === member?.id
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border bg-card hover:border-primary/30 hover:shadow-sm'
            }`}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="relative">
                <Image
                  src={getAvatarUrl(member?.id)}
                  alt={member?.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                {selectedMember === member?.id && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="white" strokeWidth={2} />
                  </div>
                )}
              </div>
              <div className="text-center">
                <h4 className="font-medium text-text-primary text-sm">{member?.name}</h4>
                <p className="text-xs text-text-secondary mt-1">{member?.relation}</p>
                <div className="mt-2 px-2 py-1 bg-muted rounded-full">
                  <span className="text-xs font-medium text-text-secondary">
                    {member?.records} records
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Privacy Notice */}
      <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-warning text-sm mb-1">Privacy Protected</h4>
            <p className="text-xs text-text-secondary">
              {currentLanguage === 'hi' ?'पारिवारिक सदस्यों के रिकॉर्ड उनकी अनुमति के साथ ही देखे जा सकते हैं।'
                : currentLanguage === 'pa' ?'ਪਰਿਵਾਰਕ ਮੈਂਬਰਾਂ ਦੇ ਰਿਕਾਰਡ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦੀ ਇਜਾਜ਼ਤ ਨਾਲ ਹੀ ਦੇਖੇ ਜਾ ਸਕਦੇ ਹਨ।' :'Family member records can only be viewed with their permission.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamilyHealthManager;