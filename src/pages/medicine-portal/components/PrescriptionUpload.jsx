import React, { useState, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PrescriptionUpload = ({ onPrescriptionUpload, currentLanguage }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const getText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'डॉक्टर का पर्चा अपलोड करें',
          subtitle: 'अपने डॉक्टर के पर्चे की फोटो खींचें या अपलोड करें',
          dragText: 'पर्चे की फोटो यहाँ खींचें या क्लिक करें',
          uploadBtn: 'फोटो अपलोड करें',
          cameraBtn: 'कैमरा से फोटो लें',
          processing: 'पर्चा स्कैन हो रहा है...',
          tips: 'बेहतर परिणाम के लिए सुझाव:',
          tip1: '• पर्चा साफ और स्पष्ट हो',
          tip2: '• अच्छी रोशनी में फोटो लें',
          tip3: '• पूरा पर्चा दिखाई दे'
        };
      case 'pa':
        return {
          title: 'ਡਾਕਟਰ ਦਾ ਨੁਸਖਾ ਅਪਲੋਡ ਕਰੋ',
          subtitle: 'ਆਪਣੇ ਡਾਕਟਰ ਦੇ ਨੁਸਖੇ ਦੀ ਫੋਟੋ ਖਿੱਚੋ ਜਾਂ ਅਪਲੋਡ ਕਰੋ',
          dragText: 'ਨੁਸਖੇ ਦੀ ਫੋਟੋ ਇੱਥੇ ਖਿੱਚੋ ਜਾਂ ਕਲਿੱਕ ਕਰੋ',
          uploadBtn: 'ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ',
          cameraBtn: 'ਕੈਮਰੇ ਨਾਲ ਫੋਟੋ ਲਓ',
          processing: 'ਨੁਸਖਾ ਸਕੈਨ ਹੋ ਰਿਹਾ ਹੈ...',
          tips: 'ਬਿਹਤਰ ਨਤੀਜਿਆਂ ਲਈ ਸੁਝਾਅ:',
          tip1: '• ਨੁਸਖਾ ਸਾਫ਼ ਅਤੇ ਸਪਸ਼ਟ ਹੋਵੇ',
          tip2: '• ਚੰਗੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਫੋਟੋ ਲਓ',
          tip3: '• ਪੂਰਾ ਨੁਸਖਾ ਦਿਖਾਈ ਦੇਵੇ'
        };
      default:
        return {
          title: 'Upload Doctor Prescription',
          subtitle: 'Take a photo or upload your doctor\'s prescription',
          dragText: 'Drag prescription photo here or click to upload',
          uploadBtn: 'Upload Photo',
          cameraBtn: 'Take Photo with Camera',
          processing: 'Scanning prescription...',
          tips: 'Tips for better results:',
          tip1: '• Ensure prescription is clear and readable',
          tip2: '• Take photo in good lighting',
          tip3: '• Include entire prescription in frame'
        };
    }
  };

  const text = getText();

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFile(e?.dataTransfer?.files?.[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFile(e?.target?.files?.[0]);
    }
  };

  const handleFile = async (file) => {
    if (file && file?.type?.startsWith('image/')) {
      setUploadedFile(file);
      setIsProcessing(true);
      
      // Simulate AI processing
      setTimeout(() => {
        setIsProcessing(false);
        onPrescriptionUpload(file);
      }, 3000);
    }
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  const openCamera = () => {
    if (fileInputRef?.current) {
      fileInputRef?.current?.setAttribute('capture', 'environment');
      fileInputRef?.current?.click();
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-cultural">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">{text?.title}</h2>
        <p className="text-text-secondary">{text?.subtitle}</p>
      </div>
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-normal ${
          dragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {isProcessing ? (
          <div className="py-8">
            <div className="animate-spin mx-auto mb-4 w-12 h-12 border-4 border-primary border-t-transparent rounded-full"></div>
            <p className="text-primary font-medium">{text?.processing}</p>
          </div>
        ) : uploadedFile ? (
          <div className="py-4">
            <Icon name="CheckCircle" size={48} color="var(--color-success)" className="mx-auto mb-4" />
            <p className="text-success font-medium mb-2">Prescription uploaded successfully!</p>
            <p className="text-sm text-text-secondary">{uploadedFile?.name}</p>
          </div>
        ) : (
          <div>
            <Icon name="Upload" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
            <p className="text-text-primary mb-4">{text?.dragText}</p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="outline"
                iconName="Upload"
                iconPosition="left"
                onClick={openFileDialog}
              >
                {text?.uploadBtn}
              </Button>
              
              <Button
                variant="primary"
                iconName="Camera"
                iconPosition="left"
                onClick={openCamera}
              >
                {text?.cameraBtn}
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
      <div className="mt-6 bg-muted rounded-lg p-4">
        <h3 className="font-medium text-text-primary mb-2">{text?.tips}</h3>
        <div className="text-sm text-text-secondary space-y-1">
          <p>{text?.tip1}</p>
          <p>{text?.tip2}</p>
          <p>{text?.tip3}</p>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionUpload;