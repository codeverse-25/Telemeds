import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PharmacyNetwork = ({ currentLanguage }) => {
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  const getText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'हमारे पार्टनर फार्मेसी',
          subtitle: 'आपके क्षेत्र में विश्वसनीय दवा दुकानें',
          rating: 'रेटिंग',
          deliveryTime: 'डिलीवरी समय',
          distance: 'दूरी',
          contact: 'संपर्क करें',
          viewDetails: 'विवरण देखें',
          services: 'सेवाएं',
          homeDelivery: 'घर डिलीवरी',
          emergencyService: 'आपातकालीन सेवा',
          onlinePayment: 'ऑनलाइन भुगतान',
          prescriptionVerification: 'पर्चा सत्यापन'
        };
      case 'pa':
        return {
          title: 'ਸਾਡੇ ਪਾਰਟਨਰ ਫਾਰਮੇਸੀ',
          subtitle: 'ਤੁਹਾਡੇ ਖੇਤਰ ਵਿੱਚ ਭਰੋਸੇਮੰਦ ਦਵਾਈ ਦੁਕਾਨਾਂ',
          rating: 'ਰੇਟਿੰਗ',
          deliveryTime: 'ਡਿਲੀਵਰੀ ਸਮਾਂ',
          distance: 'ਦੂਰੀ',
          contact: 'ਸੰਪਰਕ ਕਰੋ',
          viewDetails: 'ਵੇਰਵੇ ਵੇਖੋ',
          services: 'ਸੇਵਾਵਾਂ',
          homeDelivery: 'ਘਰ ਡਿਲੀਵਰੀ',
          emergencyService: 'ਐਮਰਜੈਂਸੀ ਸੇਵਾ',
          onlinePayment: 'ਔਨਲਾਈਨ ਭੁਗਤਾਨ',
          prescriptionVerification: 'ਨੁਸਖਾ ਤਸਦੀਕ'
        };
      default:
        return {
          title: 'Our Partner Pharmacies',
          subtitle: 'Trusted medicine stores in your area',
          rating: 'Rating',
          deliveryTime: 'Delivery Time',
          distance: 'Distance',
          contact: 'Contact',
          viewDetails: 'View Details',
          services: 'Services',
          homeDelivery: 'Home Delivery',
          emergencyService: 'Emergency Service',
          onlinePayment: 'Online Payment',
          prescriptionVerification: 'Prescription Verification'
        };
    }
  };

  const text = getText();

  const pharmacies = [
    {
      id: 1,
      name: "Sharma Medical Store",
      address: "Main Market, Ludhiana",
      rating: 4.8,
      reviewCount: 245,
      deliveryTime: "30-45 min",
      distance: "2.3 km",
      phone: "+91 98765 43210",
      services: ['homeDelivery', 'emergencyService', 'onlinePayment', 'prescriptionVerification'],
      isOpen: true,
      lat: 30.9010,
      lng: 75.8573
    },
    {
      id: 2,
      name: "Punjab Pharmacy",
      address: "Civil Lines, Jalandhar",
      rating: 4.6,
      reviewCount: 189,
      deliveryTime: "45-60 min",
      distance: "4.1 km",
      phone: "+91 98765 43211",
      services: ['homeDelivery', 'onlinePayment', 'prescriptionVerification'],
      isOpen: true,
      lat: 31.3260,
      lng: 75.5762
    },
    {
      id: 3,
      name: "Gupta Medical Hall",
      address: "Model Town, Amritsar",
      rating: 4.9,
      reviewCount: 312,
      deliveryTime: "20-30 min",
      distance: "1.8 km",
      phone: "+91 98765 43212",
      services: ['homeDelivery', 'emergencyService', 'onlinePayment', 'prescriptionVerification'],
      isOpen: false,
      lat: 31.6340,
      lng: 74.8723
    },
    {
      id: 4,
      name: "City Care Pharmacy",
      address: "Urban Estate, Patiala",
      rating: 4.5,
      reviewCount: 156,
      deliveryTime: "40-55 min",
      distance: "3.7 km",
      phone: "+91 98765 43213",
      services: ['homeDelivery', 'onlinePayment'],
      isOpen: true,
      lat: 30.3398,
      lng: 76.3869
    }
  ];

  const getServiceIcon = (service) => {
    switch (service) {
      case 'homeDelivery': return 'Truck';
      case 'emergencyService': return 'Zap';
      case 'onlinePayment': return 'CreditCard';
      case 'prescriptionVerification': return 'Shield';
      default: return 'Check';
    }
  };

  const getServiceLabel = (service) => {
    switch (service) {
      case 'homeDelivery': return text?.homeDelivery;
      case 'emergencyService': return text?.emergencyService;
      case 'onlinePayment': return text?.onlinePayment;
      case 'prescriptionVerification': return text?.prescriptionVerification;
      default: return service;
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-cultural">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">{text?.title}</h2>
        <p className="text-text-secondary">{text?.subtitle}</p>
      </div>
      {/* Map View */}
      <div className="mb-6 h-64 rounded-lg overflow-hidden border border-border">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Pharmacy Network Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=30.9010,75.8573&z=12&output=embed"
          className="w-full h-full"
        />
      </div>
      {/* Pharmacy List */}
      <div className="space-y-4">
        {pharmacies?.map((pharmacy) => (
          <div
            key={pharmacy?.id}
            className={`border border-border rounded-lg p-4 transition-all duration-normal hover:shadow-md ${
              selectedPharmacy?.id === pharmacy?.id ? 'border-primary bg-primary/5' : ''
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-text-primary">{pharmacy?.name}</h3>
                  <div className={`w-2 h-2 rounded-full ${
                    pharmacy?.isOpen ? 'bg-success' : 'bg-error'
                  }`} />
                  <span className={`text-xs font-medium ${
                    pharmacy?.isOpen ? 'text-success' : 'text-error'
                  }`}>
                    {pharmacy?.isOpen ? 'Open' : 'Closed'}
                  </span>
                </div>
                
                <p className="text-text-secondary text-sm mb-2">{pharmacy?.address}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Icon name="Star" size={14} color="var(--color-accent)" />
                    <span className="font-medium">{pharmacy?.rating}</span>
                    <span className="text-text-secondary">({pharmacy?.reviewCount})</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-text-secondary">
                    <Icon name="Clock" size={14} />
                    <span>{pharmacy?.deliveryTime}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-text-secondary">
                    <Icon name="MapPin" size={14} />
                    <span>{pharmacy?.distance}</span>
                  </div>
                </div>

                {/* Services */}
                <div className="mt-3">
                  <p className="text-xs font-medium text-text-secondary mb-2">{text?.services}:</p>
                  <div className="flex flex-wrap gap-2">
                    {pharmacy?.services?.map((service) => (
                      <div
                        key={service}
                        className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-xs"
                      >
                        <Icon name={getServiceIcon(service)} size={12} />
                        <span>{getServiceLabel(service)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Phone"
                  iconPosition="left"
                  onClick={() => window.open(`tel:${pharmacy?.phone}`)}
                >
                  {text?.contact}
                </Button>
                
                <Button
                  variant="primary"
                  size="sm"
                  iconName="Eye"
                  iconPosition="left"
                  onClick={() => setSelectedPharmacy(
                    selectedPharmacy?.id === pharmacy?.id ? null : pharmacy
                  )}
                >
                  {text?.viewDetails}
                </Button>
              </div>
            </div>

            {/* Expanded Details */}
            {selectedPharmacy?.id === pharmacy?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-text-primary mb-2">Contact Information</h4>
                    <p className="text-sm text-text-secondary mb-1">Phone: {pharmacy?.phone}</p>
                    <p className="text-sm text-text-secondary">Address: {pharmacy?.address}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-text-primary mb-2">Delivery Information</h4>
                    <p className="text-sm text-text-secondary mb-1">Estimated Time: {pharmacy?.deliveryTime}</p>
                    <p className="text-sm text-text-secondary">Distance: {pharmacy?.distance}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PharmacyNetwork;