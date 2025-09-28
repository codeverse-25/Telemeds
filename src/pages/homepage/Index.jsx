import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import TrustSection from './components/TrustSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialSection from './components/TestimonialSection';
import CTASection from './components/CTASection';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <HowItWorksSection />
        <TestimonialSection />
        <CTASection />
      </main>
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-cultural-gradient rounded-lg">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">TeleMeds</h3>
                  <p className="text-sm text-gray-400">Healthcare in Your Language</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                Connecting rural communities with quality healthcare through AI-powered assistance and verified medical professionals.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-gray-400">24/7 Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span className="text-sm text-gray-400">Verified Doctors</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/ai-health-assistant" className="hover:text-white transition-colors">AI Assistant</a></li>
                <li><a href="/consultation-room" className="hover:text-white transition-colors">Book Doctor</a></li>
                <li><a href="/medicine-portal" className="hover:text-white transition-colors">Medicine Portal</a></li>
                <li><a href="/health-records-vault" className="hover:text-white transition-colors">Health Records</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Emergency Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>24/7 Emergency Line:</p>
                <p className="text-red-400 font-semibold">+91-1800-TELEMEDS</p>
                <p className="text-red-400 font-semibold">+91-1800-835-3633</p>
                <p className="mt-4">For non-emergency:</p>
                <p>support@telemeds.in</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {new Date()?.getFullYear()} TeleMeds. All rights reserved. | Medical Board Certified Platform
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-sm text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="/about-tele-meds" className="text-sm text-gray-400 hover:text-white transition-colors">About Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;