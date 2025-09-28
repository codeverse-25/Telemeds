import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const VideoConsultation = ({ doctor, onEndConsultation, currentLanguage }) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState('good');
  const [consultationTime, setConsultationTime] = useState(0);
  const [showPrescription, setShowPrescription] = useState(false);
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setConsultationTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          consultation: 'परामर्श',
          endCall: 'कॉल समाप्त करें',
          toggleVideo: 'वीडियो टॉगल करें',
          toggleAudio: 'ऑडियो टॉगल करें',
          startRecording: 'रिकॉर्डिंग शुरू करें',
          stopRecording: 'रिकॉर्डिंग बंद करें',
          prescription: 'नुस्खा',
          whiteboard: 'व्हाइटबोर्ड',
          emergency: 'आपातकाल',
          connectionGood: 'अच्छा कनेक्शन',
          connectionPoor: 'खराब कनेक्शन',
          shareScreen: 'स्क्रीन साझा करें'
        };
      case 'pa':
        return {
          consultation: 'ਸਲਾਹ',
          endCall: 'ਕਾਲ ਖਤਮ ਕਰੋ',
          toggleVideo: 'ਵੀਡੀਓ ਟੌਗਲ ਕਰੋ',
          toggleAudio: 'ਆਡੀਓ ਟੌਗਲ ਕਰੋ',
          startRecording: 'ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਕਰੋ',
          stopRecording: 'ਰਿਕਾਰਡਿੰਗ ਬੰਦ ਕਰੋ',
          prescription: 'ਨੁਸਖਾ',
          whiteboard: 'ਵ੍ਹਾਈਟਬੋਰਡ',
          emergency: 'ਐਮਰਜੈਂਸੀ',
          connectionGood: 'ਚੰਗਾ ਕਨੈਕਸ਼ਨ',
          connectionPoor: 'ਮਾੜਾ ਕਨੈਕਸ਼ਨ',
          shareScreen: 'ਸਕਰੀਨ ਸਾਂਝੀ ਕਰੋ'
        };
      default:
        return {
          consultation: 'Consultation',
          endCall: 'End Call',
          toggleVideo: 'Toggle Video',
          toggleAudio: 'Toggle Audio',
          startRecording: 'Start Recording',
          stopRecording: 'Stop Recording',
          prescription: 'Prescription',
          whiteboard: 'Whiteboard',
          emergency: 'Emergency',
          connectionGood: 'Good Connection',
          connectionPoor: 'Poor Connection',
          shareScreen: 'Share Screen'
        };
    }
  };

  const text = getLanguageText();

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden shadow-cultural">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-muted border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={doctor?.avatar}
              alt={doctor?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{doctor?.name}</h3>
            <p className="text-sm text-text-secondary">{doctor?.specialization}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${connectionQuality === 'good' ? 'bg-success' : 'bg-warning'}`}></div>
            <span className="text-sm text-text-secondary">
              {connectionQuality === 'good' ? text?.connectionGood : text?.connectionPoor}
            </span>
          </div>
          <div className="text-sm font-mono text-text-secondary">
            {formatTime(consultationTime)}
          </div>
        </div>
      </div>
      {/* Video Area */}
      <div className="relative bg-gray-900 aspect-video">
        {/* Doctor Video */}
        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
          {isVideoOn ? (
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <div className="text-white text-center">
                <Icon name="Video" size={48} className="mx-auto mb-2" />
                <p className="text-lg">Dr. {doctor?.name}</p>
              </div>
            </div>
          ) : (
            <div className="text-white text-center">
              <Icon name="VideoOff" size={48} className="mx-auto mb-2" />
              <p>Video Off</p>
            </div>
          )}
        </div>

        {/* Patient Video (Picture-in-Picture) */}
        <div className="absolute bottom-4 right-4 w-32 h-24 bg-gray-700 rounded-lg overflow-hidden border-2 border-white">
          {isVideoOn ? (
            <div className="w-full h-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
              <Icon name="User" size={24} className="text-white" />
            </div>
          ) : (
            <div className="w-full h-full bg-gray-600 flex items-center justify-center">
              <Icon name="UserX" size={20} className="text-white" />
            </div>
          )}
        </div>

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-600 text-white px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-sm">REC</span>
          </div>
        )}

        {/* Emergency Button */}
        <div className="absolute top-4 right-4">
          <Button
            variant="destructive"
            size="sm"
            iconName="AlertTriangle"
            className="animate-pulse-emergency"
          >
            {text?.emergency}
          </Button>
        </div>
      </div>
      {/* Controls */}
      <div className="p-4 bg-muted">
        <div className="flex items-center justify-center space-x-4">
          {/* Audio Toggle */}
          <Button
            variant={isAudioOn ? "default" : "destructive"}
            size="lg"
            iconName={isAudioOn ? "Mic" : "MicOff"}
            onClick={() => setIsAudioOn(!isAudioOn)}
            className="rounded-full w-12 h-12"
          />

          {/* Video Toggle */}
          <Button
            variant={isVideoOn ? "default" : "destructive"}
            size="lg"
            iconName={isVideoOn ? "Video" : "VideoOff"}
            onClick={() => setIsVideoOn(!isVideoOn)}
            className="rounded-full w-12 h-12"
          />

          {/* Recording Toggle */}
          <Button
            variant={isRecording ? "destructive" : "outline"}
            size="lg"
            iconName="Circle"
            onClick={() => setIsRecording(!isRecording)}
            className="rounded-full w-12 h-12"
          />

          {/* Screen Share */}
          <Button
            variant="outline"
            size="lg"
            iconName="Monitor"
            className="rounded-full w-12 h-12"
          />

          {/* Prescription */}
          <Button
            variant="outline"
            size="lg"
            iconName="FileText"
            onClick={() => setShowPrescription(!showPrescription)}
            className="rounded-full w-12 h-12"
          />

          {/* Whiteboard */}
          <Button
            variant="outline"
            size="lg"
            iconName="PenTool"
            onClick={() => setShowWhiteboard(!showWhiteboard)}
            className="rounded-full w-12 h-12"
          />

          {/* End Call */}
          <Button
            variant="destructive"
            size="lg"
            iconName="PhoneOff"
            onClick={onEndConsultation}
            className="rounded-full w-12 h-12"
          />
        </div>
      </div>
      {/* Prescription Panel */}
      {showPrescription && (
        <div className="border-t border-border p-4 bg-background">
          <h4 className="font-semibold text-text-primary mb-3">{text?.prescription}</h4>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-text-secondary">
              Digital prescription will appear here during consultation...
            </p>
          </div>
        </div>
      )}
      {/* Whiteboard Panel */}
      {showWhiteboard && (
        <div className="border-t border-border p-4 bg-background">
          <h4 className="font-semibold text-text-primary mb-3">{text?.whiteboard}</h4>
          <div className="bg-white border border-border rounded-lg h-48 flex items-center justify-center">
            <p className="text-text-secondary">Interactive whiteboard area</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoConsultation;