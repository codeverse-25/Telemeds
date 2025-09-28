import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import PrescriptionUpload from './components/PrescriptionUpload';
import MedicineCard from './components/MedicineCard';
import PharmacyNetwork from './components/PharmacyNetwork';
import PrescriptionHistory from './components/PrescriptionHistory';
import TrustElements from './components/TrustElements';

const MedicinePortal = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('upload');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'दवा पोर्टल',
          subtitle: 'सत्यापित दवाइयां, आपके गांव तक पहुंचाई गई',
          description: 'डॉक्टर के पर्चे के साथ प्रामाणिक दवाइयां ऑर्डर करें। तेज़ डिलीवरी, भरोसेमंद फार्मेसी।',
          uploadPrescription: 'पर्चा अपलोड करें',
          browseMedicines: 'दवाइयां देखें',
          pharmacyNetwork: 'फार्मेसी नेटवर्क',
          prescriptionHistory: 'पर्चे का इतिहास',
          trustElements: 'भरोसे की गारंटी',
          searchPlaceholder: 'दवाई का नाम खोजें...',
          categories: 'श्रेणियां',
          all: 'सभी',
          tablets: 'गोलियां',
          capsules: 'कैप्सूल',
          syrups: 'सिरप',
          injections: 'इंजेक्शन',
          ointments: 'मरहम',
          cart: 'कार्ट',
          items: 'आइटम',
          checkout: 'चेकआउट',
          emergencyOrder: 'आपातकालीन ऑर्डर',
          callNow: 'अभी कॉल करें'
        };
      case 'pa':
        return {
          title: 'ਦਵਾਈ ਪੋਰਟਲ',
          subtitle: 'ਤਸਦੀਕ ਸ਼ੁਦਾ ਦਵਾਈਆਂ, ਤੁਹਾਡੇ ਪਿੰਡ ਤੱਕ ਪਹੁੰਚਾਈਆਂ ਗਈਆਂ',
          description: 'ਡਾਕਟਰ ਦੇ ਨੁਸਖੇ ਨਾਲ ਪ੍ਰਮਾਣਿਕ ਦਵਾਈਆਂ ਆਰਡਰ ਕਰੋ। ਤੇਜ਼ ਡਿਲੀਵਰੀ, ਭਰੋਸੇਮੰਦ ਫਾਰਮੇਸੀ।',
          uploadPrescription: 'ਨੁਸਖਾ ਅਪਲੋਡ ਕਰੋ',
          browseMedicines: 'ਦਵਾਈਆਂ ਵੇਖੋ',
          pharmacyNetwork: 'ਫਾਰਮੇਸੀ ਨੈੱਟਵਰਕ',
          prescriptionHistory: 'ਨੁਸਖੇ ਦਾ ਇਤਿਹਾਸ',
          trustElements: 'ਭਰੋਸੇ ਦੀ ਗਾਰੰਟੀ',
          searchPlaceholder: 'ਦਵਾਈ ਦਾ ਨਾਮ ਖੋਜੋ...',
          categories: 'ਸ਼੍ਰੇਣੀਆਂ',
          all: 'ਸਾਰੇ',
          tablets: 'ਗੋਲੀਆਂ',
          capsules: 'ਕੈਪਸੂਲ',
          syrups: 'ਸਿਰਪ',
          injections: 'ਇੰਜੈਕਸ਼ਨ',
          ointments: 'ਮਰਹਮ',
          cart: 'ਕਾਰਟ',
          items: 'ਆਈਟਮ',
          checkout: 'ਚੈਕਆਊਟ',
          emergencyOrder: 'ਐਮਰਜੈਂਸੀ ਆਰਡਰ',
          callNow: 'ਹੁਣੇ ਕਾਲ ਕਰੋ'
        };
      default:
        return {
          title: 'Medicine Portal',
          subtitle: 'Verified Medicines, Delivered to Your Village',
          description: 'Order authentic medicines with doctor prescriptions. Fast delivery, trusted pharmacies.',
          uploadPrescription: 'Upload Prescription',
          browseMedicines: 'Browse Medicines',
          pharmacyNetwork: 'Pharmacy Network',
          prescriptionHistory: 'Prescription History',
          trustElements: 'Trust Guarantee',
          searchPlaceholder: 'Search medicine name...',
          categories: 'Categories',
          all: 'All',
          tablets: 'Tablets',
          capsules: 'Capsules',
          syrups: 'Syrups',
          injections: 'Injections',
          ointments: 'Ointments',
          cart: 'Cart',
          items: 'Items',
          checkout: 'Checkout',
          emergencyOrder: 'Emergency Order',
          callNow: 'Call Now'
        };
    }
  };

  const text = getText();

  const medicines = [
    {
      id: 1,
      name: "Paracetamol",
      manufacturer: "Cipla Ltd",
      image: "https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg",
      isGeneric: true,
      isVerified: true,
      prescriptionRequired: false,
      category: "tablets",
      variants: [
        {
          id: 1,
          strength: "500mg",
          count: 10,
          unit: "tablets",
          price: 25,
          originalPrice: 35,
          inStock: true
        },
        {
          id: 2,
          strength: "650mg",
          count: 15,
          unit: "tablets",
          price: 40,
          originalPrice: 55,
          inStock: true
        }
      ],
      usage: `Take 1-2 tablets every 4-6 hours as needed for pain or fever.\nDo not exceed 8 tablets in 24 hours.\nTake with or without food.`,
      sideEffects: "Rare: Skin rash, nausea, stomach upset. Stop use if allergic reaction occurs.",
      foodInteractions: "Can be taken with or without food. Avoid alcohol consumption."
    },
    {
      id: 2,
      name: "Amoxicillin",
      manufacturer: "Sun Pharma",
      image: "https://images.pexels.com/photos/3683073/pexels-photo-3683073.jpeg",
      isGeneric: false,
      isVerified: true,
      prescriptionRequired: true,
      category: "capsules",
      variants: [
        {
          id: 3,
          strength: "250mg",
          count: 10,
          unit: "capsules",
          price: 120,
          originalPrice: null,
          inStock: true
        },
        {
          id: 4,
          strength: "500mg",
          count: 10,
          unit: "capsules",
          price: 180,
          originalPrice: null,
          inStock: false
        }
      ],
      usage: `Take 1 capsule 3 times daily for 7-10 days.\nTake with food to reduce stomach upset.\nComplete the full course even if feeling better.`,
      sideEffects: "Common: Nausea, diarrhea, stomach pain. Rare: Allergic reactions, skin rash.",
      foodInteractions: "Take with food. Avoid dairy products 2 hours before/after taking."
    },
    {
      id: 3,
      name: "Cough Syrup",
      manufacturer: "Dabur India",
      image: "https://images.pexels.com/photos/3683071/pexels-photo-3683071.jpeg",
      isGeneric: true,
      isVerified: true,
      prescriptionRequired: false,
      category: "syrups",
      variants: [
        {
          id: 5,
          strength: "100ml",
          count: 1,
          unit: "bottle",
          price: 85,
          originalPrice: 100,
          inStock: true
        }
      ],
      usage: `Adults: 2 teaspoons 3 times daily.\nChildren (6-12 years): 1 teaspoon 3 times daily.\nShake well before use.`,
      sideEffects: "Mild drowsiness, dry mouth. Do not drive after taking.",
      foodInteractions: "Can be taken with or without food. Avoid alcohol."
    },
    {
      id: 4,
      name: "Insulin Injection",
      manufacturer: "Novo Nordisk",
      image: "https://images.pexels.com/photos/3683072/pexels-photo-3683072.jpeg",
      isGeneric: false,
      isVerified: true,
      prescriptionRequired: true,
      category: "injections",
      variants: [
        {
          id: 6,
          strength: "100IU/ml",
          count: 1,
          unit: "vial",
          price: 450,
          originalPrice: null,
          inStock: true
        }
      ],
      usage: `Inject subcutaneously as directed by doctor.\nRotate injection sites.\nStore in refrigerator.`,
      sideEffects: "Hypoglycemia, injection site reactions, weight gain.",
      foodInteractions: "Monitor blood sugar levels. Adjust diet as per doctor's advice."
    }
  ];

  const categories = [
    { id: 'all', label: text?.all, icon: 'Grid3X3' },
    { id: 'tablets', label: text?.tablets, icon: 'Pill' },
    { id: 'capsules', label: text?.capsules, icon: 'Capsule' },
    { id: 'syrups', label: text?.syrups, icon: 'Beaker' },
    { id: 'injections', label: text?.injections, icon: 'Syringe' },
    { id: 'ointments', label: text?.ointments, icon: 'Droplet' }
  ];

  const filteredMedicines = medicines?.filter(medicine => {
    const matchesSearch = medicine?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || medicine?.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePrescriptionUpload = (file) => {
    // Simulate AI processing and medicine identification
    console.log('Prescription uploaded:', file);
    setActiveTab('browse');
  };

  const handleAddToCart = (medicine) => {
    setCart(prev => [...prev, medicine]);
  };

  const handleReorder = (prescription) => {
    // Add prescription medicines to cart
    console.log('Reordering prescription:', prescription);
  };

  const tabs = [
    { id: 'upload', label: text?.uploadPrescription, icon: 'Upload' },
    { id: 'browse', label: text?.browseMedicines, icon: 'Search' },
    { id: 'network', label: text?.pharmacyNetwork, icon: 'MapPin' },
    { id: 'history', label: text?.prescriptionHistory, icon: 'History' },
    { id: 'trust', label: text?.trustElements, icon: 'Shield' }
  ];

  return (
    <>
      <Helmet>
        <title>{text?.title} - TeleMeds</title>
        <meta name="description" content={text?.description} />
        <meta name="keywords" content="medicine, pharmacy, prescription, delivery, rural healthcare, Punjab" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="bg-cultural-gradient text-white py-16">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-responsive-hero font-bold mb-6">
                  {text?.title}
                </h1>
                <p className="text-responsive-xl mb-4 opacity-90">
                  {text?.subtitle}
                </p>
                <p className="text-responsive-base opacity-80 mb-8">
                  {text?.description}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="secondary"
                    size="lg"
                    iconName="Upload"
                    iconPosition="left"
                    onClick={() => setActiveTab('upload')}
                  >
                    {text?.uploadPrescription}
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="Phone"
                    iconPosition="left"
                    className="bg-emergency-red hover:bg-emergency-red/90 text-white border-emergency-red animate-pulse-emergency"
                  >
                    {text?.emergencyOrder} - {text?.callNow}
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Navigation Tabs */}
          <section className="bg-card border-b border-border sticky top-16 z-sticky">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="flex overflow-x-auto scrollbar-hide">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-normal ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary bg-primary/5' :'border-transparent text-text-secondary hover:text-primary hover:border-primary/30'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    {tab?.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Cart Summary */}
          {cart?.length > 0 && (
            <section className="bg-success/10 border-b border-success/20">
              <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon name="ShoppingCart" size={20} color="var(--color-success)" />
                    <span className="font-medium text-success">
                      {cart?.length} {text?.items} in {text?.cart}
                    </span>
                  </div>
                  <Button variant="success" size="sm">
                    {text?.checkout}
                  </Button>
                </div>
              </div>
            </section>
          )}

          {/* Content Sections */}
          <section className="py-8">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              {activeTab === 'upload' && (
                <PrescriptionUpload
                  onPrescriptionUpload={handlePrescriptionUpload}
                  currentLanguage={currentLanguage}
                />
              )}

              {activeTab === 'browse' && (
                <div className="space-y-6">
                  {/* Search and Filters */}
                  <div className="bg-card rounded-xl border border-border p-6 shadow-cultural">
                    <div className="flex flex-col lg:flex-row gap-4 mb-6">
                      <div className="flex-1">
                        <div className="relative">
                          <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                          <input
                            type="text"
                            placeholder={text?.searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e?.target?.value)}
                            className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-normal"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Categories */}
                    <div>
                      <h3 className="font-medium text-text-primary mb-3">{text?.categories}</h3>
                      <div className="flex flex-wrap gap-2">
                        {categories?.map((category) => (
                          <button
                            key={category?.id}
                            onClick={() => setSelectedCategory(category?.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-normal ${
                              selectedCategory === category?.id
                                ? 'bg-primary text-white' :'bg-muted text-text-primary hover:bg-primary/10'
                            }`}
                          >
                            <Icon name={category?.icon} size={16} />
                            {category?.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Medicine Grid */}
                  <div className="space-y-6">
                    {filteredMedicines?.map((medicine) => (
                      <MedicineCard
                        key={medicine?.id}
                        medicine={medicine}
                        currentLanguage={currentLanguage}
                        onAddToCart={handleAddToCart}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'network' && (
                <PharmacyNetwork currentLanguage={currentLanguage} />
              )}

              {activeTab === 'history' && (
                <PrescriptionHistory
                  currentLanguage={currentLanguage}
                  onReorder={handleReorder}
                />
              )}

              {activeTab === 'trust' && (
                <TrustElements currentLanguage={currentLanguage} />
              )}
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default MedicinePortal;