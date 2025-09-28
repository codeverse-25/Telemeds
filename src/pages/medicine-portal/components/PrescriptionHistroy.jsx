import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PrescriptionHistory = ({ currentLanguage, onReorder }) => {
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  const getText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'पर्चे का इतिहास',
          subtitle: 'आपके पिछले पर्चे और दवाइयां',
          reorder: 'फिर से ऑर्डर करें',
          viewDetails: 'विवरण देखें',
          consultDoctor: 'डॉक्टर से सलाह लें',
          prescribedBy: 'द्वारा निर्धारित',
          date: 'दिनांक',
          status: 'स्थिति',
          medicines: 'दवाइयां',
          dosage: 'खुराक',
          duration: 'अवधि',
          completed: 'पूर्ण',
          ongoing: 'चालू',
          expired: 'समाप्त',
          refillReminder: 'रिफिल रिमाइंडर'
        };
      case 'pa':
        return {
          title: 'ਨੁਸਖੇ ਦਾ ਇਤਿਹਾਸ',
          subtitle: 'ਤੁਹਾਡੇ ਪਿਛਲੇ ਨੁਸਖੇ ਅਤੇ ਦਵਾਈਆਂ',
          reorder: 'ਦੁਬਾਰਾ ਆਰਡਰ ਕਰੋ',
          viewDetails: 'ਵੇਰਵੇ ਵੇਖੋ',
          consultDoctor: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ',
          prescribedBy: 'ਦੁਆਰਾ ਨਿਰਧਾਰਿਤ',
          date: 'ਤਾਰੀਖ',
          status: 'ਸਥਿਤੀ',
          medicines: 'ਦਵਾਈਆਂ',
          dosage: 'ਖੁਰਾਕ',
          duration: 'ਮਿਆਦ',
          completed: 'ਪੂਰਾ',
          ongoing: 'ਚਾਲੂ',
          expired: 'ਸਮਾਪਤ',
          refillReminder: 'ਰੀਫਿਲ ਰਿਮਾਈਂਡਰ'
        };
      default:
        return {
          title: 'Prescription History',
          subtitle: 'Your previous prescriptions and medications',
          reorder: 'Reorder',
          viewDetails: 'View Details',
          consultDoctor: 'Consult Doctor',
          prescribedBy: 'Prescribed by',
          date: 'Date',
          status: 'Status',
          medicines: 'Medicines',
          dosage: 'Dosage',
          duration: 'Duration',
          completed: 'Completed',
          ongoing: 'Ongoing',
          expired: 'Expired',
          refillReminder: 'Refill Reminder'
        };
    }
  };

  const text = getText();

  const prescriptions = [
    {
      id: 1,
      prescriptionId: "RX001234",
      doctorName: "Dr. Rajesh Kumar",
      doctorSpecialty: "General Physician",
      date: "2024-01-15",
      status: "ongoing",
      medicines: [
        {
          name: "Paracetamol 500mg",
          dosage: "1 tablet twice daily",
          duration: "5 days",
          completed: false
        },
        {
          name: "Amoxicillin 250mg",
          dosage: "1 capsule thrice daily",
          duration: "7 days",
          completed: false
        }
      ],
      totalAmount: 245,
      refillDate: "2024-01-22"
    },
    {
      id: 2,
      prescriptionId: "RX001235",
      doctorName: "Dr. Priya Sharma",
      doctorSpecialty: "Cardiologist",
      date: "2024-01-10",
      status: "completed",
      medicines: [
        {
          name: "Atorvastatin 10mg",
          dosage: "1 tablet daily",
          duration: "30 days",
          completed: true
        },
        {
          name: "Metoprolol 25mg",
          dosage: "1 tablet twice daily",
          duration: "30 days",
          completed: true
        }
      ],
      totalAmount: 680,
      refillDate: "2024-02-10"
    },
    {
      id: 3,
      prescriptionId: "RX001236",
      doctorName: "Dr. Manpreet Singh",
      doctorSpecialty: "Diabetologist",
      date: "2023-12-20",
      status: "expired",
      medicines: [
        {
          name: "Metformin 500mg",
          dosage: "1 tablet twice daily",
          duration: "30 days",
          completed: true
        }
      ],
      totalAmount: 120,
      refillDate: "2024-01-20"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'ongoing': return 'text-primary bg-primary/10';
      case 'completed': return 'text-success bg-success/10';
      case 'expired': return 'text-error bg-error/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'ongoing': return text?.ongoing;
      case 'completed': return text?.completed;
      case 'expired': return text?.expired;
      default: return status;
    }
  };

  const handleReorder = (prescription) => {
    onReorder(prescription);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-cultural">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">{text?.title}</h2>
        <p className="text-text-secondary">{text?.subtitle}</p>
      </div>
      <div className="space-y-4">
        {prescriptions?.map((prescription) => (
          <div
            key={prescription?.id}
            className="border border-border rounded-lg p-4 hover:shadow-md transition-all duration-normal"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-text-primary">#{prescription?.prescriptionId}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(prescription?.status)}`}>
                    {getStatusText(prescription?.status)}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">{text?.prescribedBy}</p>
                    <p className="font-medium text-text-primary">{prescription?.doctorName}</p>
                    <p className="text-xs text-text-secondary">{prescription?.doctorSpecialty}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-text-secondary mb-1">{text?.date}</p>
                    <p className="font-medium text-text-primary">
                      {new Date(prescription.date)?.toLocaleDateString('en-IN')}
                    </p>
                    <p className="text-xs text-text-secondary">
                      Total: ₹{prescription?.totalAmount}
                    </p>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-sm font-medium text-text-primary mb-2">{text?.medicines}:</p>
                  <div className="space-y-1">
                    {prescription?.medicines?.map((medicine, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-text-primary">{medicine?.name}</span>
                        <span className="text-text-secondary">{medicine?.dosage}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {prescription?.status === 'ongoing' && (
                  <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2">
                      <Icon name="Clock" size={16} color="var(--color-warning)" />
                      <span className="text-sm font-medium text-warning">
                        {text?.refillReminder}: {new Date(prescription.refillDate)?.toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Eye"
                  iconPosition="left"
                  onClick={() => setSelectedPrescription(
                    selectedPrescription?.id === prescription?.id ? null : prescription
                  )}
                >
                  {text?.viewDetails}
                </Button>
                
                {prescription?.status !== 'expired' && (
                  <Button
                    variant="primary"
                    size="sm"
                    iconName="RotateCcw"
                    iconPosition="left"
                    onClick={() => handleReorder(prescription)}
                  >
                    {text?.reorder}
                  </Button>
                )}
                
                <Button
                  variant="secondary"
                  size="sm"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  {text?.consultDoctor}
                </Button>
              </div>
            </div>

            {/* Expanded Details */}
            {selectedPrescription?.id === prescription?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="space-y-4">
                  <h4 className="font-medium text-text-primary">{text?.medicines} {text?.details}</h4>
                  {prescription?.medicines?.map((medicine, index) => (
                    <div key={index} className="bg-muted rounded-lg p-3">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <p className="font-medium text-text-primary">{medicine?.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-text-secondary mb-1">{text?.dosage}</p>
                          <p className="text-sm text-text-primary">{medicine?.dosage}</p>
                        </div>
                        <div>
                          <p className="text-sm text-text-secondary mb-1">{text?.duration}</p>
                          <p className="text-sm text-text-primary">{medicine?.duration}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrescriptionHistory;