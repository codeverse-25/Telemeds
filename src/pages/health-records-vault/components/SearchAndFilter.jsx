import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchAndFilter = ({ onSearch, onFilter, searchQuery, activeFilters }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getSearchText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          search: 'रिकॉर्ड खोजें...',
          filters: 'फिल्टर',
          dateRange: 'दिनांक सीमा',
          doctor: 'डॉक्टर',
          fileType: 'फ़ाइल प्रकार',
          clear: 'साफ़ करें',
          apply: 'लागू करें'
        };
      case 'pa':
        return {
          search: 'ਰਿਕਾਰਡ ਖੋਜੋ...',
          filters: 'ਫਿਲਟਰ',
          dateRange: 'ਮਿਤੀ ਸੀਮਾ',
          doctor: 'ਡਾਕਟਰ',
          fileType: 'ਫਾਈਲ ਕਿਸਮ',
          clear: 'ਸਾਫ਼ ਕਰੋ',
          apply: 'ਲਾਗੂ ਕਰੋ'
        };
      default:
        return {
          search: 'Search records...',
          filters: 'Filters',
          dateRange: 'Date Range',
          doctor: 'Doctor',
          fileType: 'File Type',
          clear: 'Clear',
          apply: 'Apply'
        };
    }
  };

  const text = getSearchText();

  const handleSearchChange = (e) => {
    onSearch(e?.target?.value);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Search Input */}
        <div className="flex-1 lg:max-w-md">
          <div className="relative">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" 
            />
            <Input
              type="search"
              placeholder={text?.search}
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            iconName="Filter"
            iconPosition="left"
            onClick={() => setShowFilters(!showFilters)}
            className={showFilters ? 'bg-primary/10 border-primary text-primary' : ''}
          >
            {text?.filters}
          </Button>
          
          <Button
            variant="outline"
            iconName="Upload"
            iconPosition="left"
          >
            Upload
          </Button>
        </div>
      </div>
      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-6 pt-6 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                {text?.dateRange}
              </label>
              <div className="flex space-x-2">
                <Input type="date" className="flex-1" />
                <Input type="date" className="flex-1" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                {text?.doctor}
              </label>
              <Input placeholder="Select doctor..." />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                {text?.fileType}
              </label>
              <Input placeholder="All types..." />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-4">
            <Button variant="ghost" size="sm">
              {text?.clear}
            </Button>
            <Button variant="default" size="sm">
              {text?.apply}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;