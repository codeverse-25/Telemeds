import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecordCard = ({ record, onView, onShare, onDownload }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getCardText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          view: 'देखें',
          share: 'साझा करें',
          download: 'डाउनलोड',
          by: 'द्वारा',
          size: 'आकार'
        };
      case 'pa':
        return {
          view: 'ਵੇਖੋ',
          share: 'ਸਾਂਝਾ ਕਰੋ',
          download: 'ਡਾਊਨਲੋਡ',
          by: 'ਦੁਆਰਾ',
          size: 'ਆਕਾਰ'
        };
      default:
        return {
          view: 'View',
          share: 'Share',
          download: 'Download',
          by: 'by',
          size: 'Size'
        };
    }
  };

  const text = getCardText();

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return 'FileText';
      case 'image': return 'Image';
      case 'video': return 'Video';
      case 'audio': return 'Mic';
      default: return 'File';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'prescriptions': return 'bg-blue-100 text-blue-800';
      case 'test-results': return 'bg-green-100 text-green-800';
      case 'consultations': return 'bg-purple-100 text-purple-800';
      case 'vaccinations': return 'bg-orange-100 text-orange-800';
      case 'family-history': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-all duration-300 hover:border-primary/30">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name={getFileIcon(record?.type)} size={24} className="text-text-secondary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text-primary truncate mb-1">
              {record?.title}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-text-secondary mb-2">
              <span>{text?.by} {record?.doctor}</span>
              <span>•</span>
              <span>{record?.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(record?.category)}`}>
                {record?.categoryName}
              </span>
              <span className="text-xs text-text-secondary">
                {text?.size}: {record?.size}
              </span>
            </div>
          </div>
        </div>
        
        {record?.isNew && (
          <div className="bg-success text-white px-2 py-1 rounded-full text-xs font-medium">
            New
          </div>
        )}
      </div>
      {/* Preview */}
      {record?.preview && (
        <div className="mb-4 rounded-lg overflow-hidden bg-muted">
          {record?.type === 'image' ? (
            <Image 
              src={record?.preview} 
              alt={record?.title}
              className="w-full h-32 object-cover"
            />
          ) : (
            <div className="h-32 flex items-center justify-center">
              <Icon name={getFileIcon(record?.type)} size={48} className="text-text-secondary" />
            </div>
          )}
        </div>
      )}
      {/* Description */}
      {record?.description && (
        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {record?.description}
        </p>
      )}
      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            onClick={() => onView(record)}
          >
            {text?.view}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Share2"
            onClick={() => onShare(record)}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="Download"
            onClick={() => onDownload(record)}
          />
        </div>
        
        {record?.shared && (
          <div className="flex items-center space-x-1 text-xs text-text-secondary">
            <Icon name="Users" size={14} />
            <span>Shared</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecordCard;