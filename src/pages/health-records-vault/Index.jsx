import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import SecurityBanner from './components/SecurityBanner';
import QuickStats from './components/QuickStats';
import RecordCategories from './components/RecordCategories';
import SearchAndFilter from './components/SearchAndFilter';
import RecordCard from './components/RecordCard';
import RecentActivity from './components/RecentActivity';
import FamilyHealthManager from './components/FamilyHealthManager';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const HealthRecordsVault = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getPageText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'स्वास्थ्य रिकॉर्ड वॉल्ट',
          subtitle: 'आपके सभी मेडिकल रिकॉर्ड एक सुरक्षित स्थान पर',
          uploadNew: 'नया अपलोड करें',
          viewMode: 'दृश्य मोड',
          noRecords: 'कोई रिकॉर्ड नहीं मिला',
          noRecordsDesc: 'आपकी खोज के लिए कोई रिकॉर्ड नहीं मिला। कृपया अपने खोज शब्द बदलें या फिल्टर समायोजित करें।'
        };
      case 'pa':
        return {
          title: 'ਸਿਹਤ ਰਿਕਾਰਡ ਵਾਲਟ',
          subtitle: 'ਤੁਹਾਡੇ ਸਾਰੇ ਮੈਡੀਕਲ ਰਿਕਾਰਡ ਇੱਕ ਸੁਰੱਖਿਅਤ ਜਗ੍ਹਾ ਤੇ',
          uploadNew: 'ਨਵਾਂ ਅਪਲੋਡ ਕਰੋ',
          viewMode: 'ਦ੍ਰਿਸ਼ ਮੋਡ',
          noRecords: 'ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ',
          noRecordsDesc: 'ਤੁਹਾਡੀ ਖੋਜ ਲਈ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਖੋਜ ਸ਼ਬਦ ਬਦਲੋ ਜਾਂ ਫਿਲਟਰ ਐਡਜਸਟ ਕਰੋ।'
        };
      default:
        return {
          title: 'Health Records Vault',
          subtitle: 'All your medical records in one secure place',
          uploadNew: 'Upload New',
          viewMode: 'View Mode',
          noRecords: 'No Records Found',
          noRecordsDesc: 'No records found matching your search. Please try different search terms or adjust your filters.'
        };
    }
  };

  const text = getPageText();

  // Mock health records data
  const mockRecords = [
    {
      id: 1,
      title: currentLanguage === 'hi' ? 'रक्त जांच रिपोर्ट' : currentLanguage === 'pa' ? 'ਖੂਨ ਦੀ ਜਾਂਚ ਰਿਪੋਰਟ' : 'Blood Test Report',
      doctor: 'Dr. Rajesh Kumar',
      date: '15 Sep 2024',
      category: 'test-results',
      categoryName: currentLanguage === 'hi' ? 'टेस्ट रिपोर्ट' : currentLanguage === 'pa' ? 'ਟੈਸਟ ਰਿਪੋਰਟਾਂ' : 'Test Results',
      type: 'pdf',
      size: '2.4 MB',
      preview: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
      description: currentLanguage === 'hi' ? 'नियमित स्वास्थ्य जांच के लिए पूर्ण रक्त गणना रिपोर्ट' : currentLanguage === 'pa' ? 'ਨਿਯਮਤ ਸਿਹਤ ਜਾਂਚ ਲਈ ਪੂਰੀ ਖੂਨ ਗਿਣਤੀ ਰਿਪੋਰਟ' : 'Complete blood count report for routine health checkup',
      isNew: true,
      shared: false
    },
    {
      id: 2,
      title: currentLanguage === 'hi' ? 'डायबिटीज की दवा' : currentLanguage === 'pa' ? 'ਸ਼ੂਗਰ ਦੀ ਦਵਾਈ' : 'Diabetes Medication',
      doctor: 'Dr. Priya Sharma',
      date: '12 Sep 2024',
      category: 'prescriptions',
      categoryName: currentLanguage === 'hi' ? 'प्रिस्क्रिप्शन' : currentLanguage === 'pa' ? 'ਨੁਸਖੇ' : 'Prescriptions',
      type: 'pdf',
      size: '1.2 MB',
      description: currentLanguage === 'hi' ? 'मेटफॉर्मिन 500mg - दिन में दो बार भोजन के साथ' : currentLanguage === 'pa' ? 'ਮੈਟਫਾਰਮਿਨ 500mg - ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਖਾਣੇ ਨਾਲ' : 'Metformin 500mg - twice daily with meals',
      isNew: false,
      shared: true
    },
    {
      id: 3,
      title: currentLanguage === 'hi' ? 'हृदय परामर्श नोट्स' : currentLanguage === 'pa' ? 'ਦਿਲ ਦੀ ਸਲਾਹ ਨੋਟਸ' : 'Cardiology Consultation Notes',
      doctor: 'Dr. Amit Singh',
      date: '08 Sep 2024',
      category: 'consultations',
      categoryName: currentLanguage === 'hi' ? 'परामर्श नोट्स' : currentLanguage === 'pa' ? 'ਸਲਾਹ ਨੋਟਸ' : 'Consultation Notes',
      type: 'pdf',
      size: '3.1 MB',
      description: currentLanguage === 'hi' ? 'हृदय स्वास्थ्य मूल्यांकन और उपचार योजना' : currentLanguage === 'pa' ? 'ਦਿਲ ਦੀ ਸਿਹਤ ਮੁਲਾਂਕਣ ਅਤੇ ਇਲਾਜ ਯੋਜਨਾ' : 'Cardiac health assessment and treatment plan',
      isNew: false,
      shared: false
    },
    {
      id: 4,
      title: currentLanguage === 'hi' ? 'COVID-19 टीकाकरण प्रमाणपत्र' : currentLanguage === 'pa' ? 'COVID-19 ਟੀਕਾਕਰਨ ਸਰਟੀਫਿਕੇਟ' : 'COVID-19 Vaccination Certificate',
      doctor: 'PHC Ludhiana',
      date: '05 Sep 2024',
      category: 'vaccinations',
      categoryName: currentLanguage === 'hi' ? 'टीकाकरण' : currentLanguage === 'pa' ? 'ਟੀਕਾਕਰਨ' : 'Vaccinations',
      type: 'pdf',
      size: '0.8 MB',
      description: currentLanguage === 'hi' ? 'COVID-19 बूस्टर डोज़ प्रमाणपत्र' : currentLanguage === 'pa' ? 'COVID-19 ਬੂਸਟਰ ਡੋਜ਼ ਸਰਟੀਫਿਕੇਟ' : 'COVID-19 booster dose certificate',
      isNew: false,
      shared: true
    },
    {
      id: 5,
      title: currentLanguage === 'hi' ? 'एक्स-रे छाती' : currentLanguage === 'pa' ? 'ਐਕਸ-ਰੇ ਛਾਤੀ' : 'Chest X-Ray',
      doctor: 'Dr. Neha Gupta',
      date: '01 Sep 2024',
      category: 'test-results',
      categoryName: currentLanguage === 'hi' ? 'टेस्ट रिपोर्ट' : currentLanguage === 'pa' ? 'ਟੈਸਟ ਰਿਪੋਰਟਾਂ' : 'Test Results',
      type: 'image',
      size: '4.2 MB',
      preview: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop',
      description: currentLanguage === 'hi' ? 'सांस की समस्या के लिए छाती का एक्स-रे' : currentLanguage === 'pa' ? 'ਸਾਹ ਦੀ ਸਮੱਸਿਆ ਲਈ ਛਾਤੀ ਦਾ ਐਕਸ-ਰੇ' : 'Chest X-ray for respiratory issues',
      isNew: false,
      shared: false
    },
    {
      id: 6,
      title: currentLanguage === 'hi' ? 'पारिवारिक मधुमेह इतिहास' : currentLanguage === 'pa' ? 'ਪਰਿਵਾਰਕ ਸ਼ੂਗਰ ਇਤਿਹਾਸ' : 'Family Diabetes History',
      doctor: 'Self Reported',
      date: '28 Aug 2024',
      category: 'family-history',
      categoryName: currentLanguage === 'hi' ? 'पारिवारिक इतिहास' : currentLanguage === 'pa' ? 'ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ' : 'Family History',
      type: 'pdf',
      size: '1.5 MB',
      description: currentLanguage === 'hi' ? 'पारिवारिक मधुमेह का विस्तृत इतिहास और जोखिम कारक' : currentLanguage === 'pa' ? 'ਪਰਿਵਾਰਕ ਸ਼ੂਗਰ ਦਾ ਵਿਸਤ੍ਰਿਤ ਇਤਿਹਾਸ ਅਤੇ ਜੋਖਮ ਕਾਰਕ' : 'Detailed family diabetes history and risk factors',
      isNew: false,
      shared: false
    }
  ];

  const filteredRecords = mockRecords?.filter(record => {
    const matchesCategory = selectedCategory === 'all' || record?.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      record?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      record?.doctor?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      record?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleViewRecord = (record) => {
    console.log('Viewing record:', record);
    // Implementation for viewing record
  };

  const handleShareRecord = (record) => {
    console.log('Sharing record:', record);
    // Implementation for sharing record
  };

  const handleDownloadRecord = (record) => {
    console.log('Downloading record:', record);
    // Implementation for downloading record
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-text-primary mb-2">
              {text?.title}
            </h1>
            <p className="text-lg text-text-secondary">
              {text?.subtitle}
            </p>
          </div>

          {/* Security Banner */}
          <SecurityBanner />

          {/* Quick Stats */}
          <QuickStats />

          {/* Record Categories */}
          <RecordCategories 
            onCategorySelect={handleCategorySelect}
            selectedCategory={selectedCategory}
          />

          {/* Search and Filter */}
          <SearchAndFilter 
            onSearch={handleSearch}
            searchQuery={searchQuery}
            onFilter={() => {}}
            activeFilters={[]}
          />

          {/* View Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-text-secondary">
                {filteredRecords?.length} records found
              </span>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ?'bg-primary text-white' :'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon name="Grid3X3" size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ?'bg-primary text-white' :'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon name="List" size={18} />
                </button>
              </div>
              
              <Button
                variant="default"
                iconName="Upload"
                iconPosition="left"
              >
                {text?.uploadNew}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {filteredRecords?.length > 0 ? (
                <div className={`grid gap-6 ${
                  viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' :'grid-cols-1'
                }`}>
                  {filteredRecords?.map((record) => (
                    <RecordCard
                      key={record?.id}
                      record={record}
                      onView={handleViewRecord}
                      onShare={handleShareRecord}
                      onDownload={handleDownloadRecord}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon name="FileX" size={48} className="text-text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {text?.noRecords}
                  </h3>
                  <p className="text-text-secondary mb-6 max-w-md mx-auto">
                    {text?.noRecordsDesc}
                  </p>
                  <Button
                    variant="default"
                    iconName="Upload"
                    iconPosition="left"
                  >
                    {text?.uploadNew}
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <RecentActivity />
              <FamilyHealthManager />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HealthRecordsVault;