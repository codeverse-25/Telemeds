import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';
import Icon from '../AppIcon';

const Header = ({ className = '' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const location = useLocation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('telemeds-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    localStorage.setItem('telemeds-language', language);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const navigationItems = [
    { path: '/homepage', label: 'Home', labelHi: 'होम', labelPa: 'ਘਰ' },
    { path: '/ai-health-assistant', label: 'AI Assistant', labelHi: 'AI सहायक', labelPa: 'AI ਸਹਾਇਕ' },
    { path: '/medicine-portal', label: 'Medicine', labelHi: 'दवाई', labelPa: 'ਦਵਾਈ' },
    { path: '/consultation-room', label: 'Consult', labelHi: 'परामर्श', labelPa: 'ਸਲਾਹ' },
    { path: '/health-records-vault', label: 'Records', labelHi: 'रिकॉर्ड', labelPa: 'ਰਿਕਾਰਡ' }
  ];

  const getNavigationLabel = (item) => {
    switch (currentLanguage) {
      case 'hi': return item?.labelHi;
      case 'pa': return item?.labelPa;
      default: return item?.label;
    }
  };

  const getLanguageText = () => {
    switch (currentLanguage) {
      case 'hi': return { emergency: 'आपातकाल', about: 'हमारे बारे में', lang: 'भाषा' };
      case 'pa': return { emergency: 'ਐਮਰਜੈਂਸੀ', about: 'ਸਾਡੇ ਬਾਰੇ', lang: 'ਭਾਸ਼ਾ' };
      default: return { emergency: 'Emergency', about: 'About', lang: 'Language' };
    }
  };

  const text = getLanguageText();

  return (
    <header className={`fixed top-0 left-0 right-0 z-fixed bg-background/95 backdrop-blur-sm border-b border-border ${className}`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo Section */}
          <Link 
            to="/homepage" 
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-normal"
            onClick={closeMenu}
          >
            <div className="flex items-center justify-center w-10 h-10 bg-cultural-gradient rounded-lg shadow-warm">
              <Icon name="Heart" size={24} color="white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-semibold text-primary font-inter">TeleMeds</span>
              <span className="text-xs text-text-secondary font-noto-devanagari">
                {currentLanguage === 'hi' ? 'स्वास्थ्य सेवा' : currentLanguage === 'pa' ? 'ਸਿਹਤ ਸੇਵਾ' : 'Healthcare'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-normal hover:bg-muted ${
                  isActivePath(item?.path)
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-primary hover:text-primary'
                }`}
              >
                {getNavigationLabel(item)}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Language Selector */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                iconName="Globe"
                iconPosition="left"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-text-secondary hover:text-primary"
              >
                {text?.lang}
              </Button>
              
              {isMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-cultural z-dropdown">
                  <div className="py-2">
                    <button
                      onClick={() => handleLanguageChange('en')}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                        currentLanguage === 'en' ? 'bg-primary/10 text-primary' : 'text-text-primary'
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => handleLanguageChange('hi')}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors font-noto-devanagari ${
                        currentLanguage === 'hi' ? 'bg-primary/10 text-primary' : 'text-text-primary'
                      }`}
                    >
                      हिंदी
                    </button>
                    <button
                      onClick={() => handleLanguageChange('pa')}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors font-noto-gurmukhi ${
                        currentLanguage === 'pa' ? 'bg-primary/10 text-primary' : 'text-text-primary'
                      }`}
                    >
                      ਪੰਜਾਬੀ
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Emergency Button */}
            <Button
              variant="destructive"
              size="sm"
              iconName="Phone"
              iconPosition="left"
              className="animate-pulse-emergency bg-emergency-red hover:bg-emergency-red/90"
            >
              {text?.emergency}
            </Button>

            {/* About Link */}
            <Link to="/about-tele-meds">
              <Button variant="outline" size="sm">
                {text?.about}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Mobile Emergency Button */}
            <Button
              variant="destructive"
              size="sm"
              iconName="Phone"
              className="animate-pulse-emergency bg-emergency-red hover:bg-emergency-red/90"
            />
            
            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              iconName={isMenuOpen ? "X" : "Menu"}
              onClick={toggleMenu}
              className="text-text-primary"
            />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border shadow-cultural">
            <div className="px-4 py-4 space-y-3">
              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navigationItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={closeMenu}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-normal ${
                      isActivePath(item?.path)
                        ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-primary hover:bg-muted hover:text-primary'
                    }`}
                  >
                    {getNavigationLabel(item)}
                  </Link>
                ))}
              </div>

              {/* Mobile Language Selector */}
              <div className="pt-3 border-t border-border">
                <div className="text-xs font-medium text-text-secondary mb-2 px-4">
                  {text?.lang}
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className={`w-full px-4 py-2 text-left text-sm rounded-lg transition-colors ${
                      currentLanguage === 'en' ? 'bg-primary/10 text-primary' : 'text-text-primary hover:bg-muted'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange('hi')}
                    className={`w-full px-4 py-2 text-left text-sm rounded-lg transition-colors font-noto-devanagari ${
                      currentLanguage === 'hi' ? 'bg-primary/10 text-primary' : 'text-text-primary hover:bg-muted'
                    }`}
                  >
                    हिंदी
                  </button>
                  <button
                    onClick={() => handleLanguageChange('pa')}
                    className={`w-full px-4 py-2 text-left text-sm rounded-lg transition-colors font-noto-gurmukhi ${
                      currentLanguage === 'pa' ? 'bg-primary/10 text-primary' : 'text-text-primary hover:bg-muted'
                    }`}
                  >
                    ਪੰਜਾਬੀ
                  </button>
                </div>
              </div>

              {/* Mobile About Link */}
              <div className="pt-3 border-t border-border">
                <Link
                  to="/about-tele-meds"
                  onClick={closeMenu}
                  className="block px-4 py-3 text-sm font-medium text-text-primary hover:bg-muted hover:text-primary rounded-lg transition-all duration-normal"
                >
                  {text?.about}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/20 z-modal-backdrop"
          onClick={closeMenu}
        />
      )}
    </header>
  );
};

export default Header;