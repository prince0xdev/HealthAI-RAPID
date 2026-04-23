import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Navigation from './components/Navigation';
import HealthModule from './components/HealthModule';

type TabType = 'symptoms' | 'vision' | 'epidemic';

const TAB_CONTENT = {
  symptoms: {
    title: "Symptom Analyzer",
    description: "Rapidly assess patients based on clinical symptoms to prioritize urgent care.",
    placeholder: "Example: 5-year old child with high fever (39°C) for 2 days, dry cough, and lethargy. No visible rash."
  },
  vision: {
    title: "Image Analyzer",
    description: "Detection tool for visible signs of malnutrition, skin infections, or critical danger signs via camera.",
    placeholder: "Optional notes about the patient or the image source..."
  },
  epidemic: {
    title: "Epidemic Alert",
    description: "Analyze multiple case reports to detect localized outbreaks or emerging health patterns.",
    placeholder: "Example Case 1: Fever and rash in District A.\nExample Case 2: Similar symptoms in neighbouring village..."
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'symptoms' | 'vision' | 'epidemic'>('symptoms');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabChange = (id: string) => {
    setActiveTab(id as any);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#F0F2F5] overflow-hidden relative">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 w-[240px] h-full shrink-0 z-40
        transform transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Navigation activeTab={activeTab} onTabSelect={handleTabChange} />
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow relative z-10 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-[#1A202C] text-white flex items-center justify-between px-6 shrink-0 z-20 shadow-md">
          <h1 className="text-lg font-bold">HealthAI <span className="text-brand-primary">Rapid</span></h1>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        <div className="flex-grow overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <HealthModule 
                id={activeTab}
                title={TAB_CONTENT[activeTab].title}
                description={TAB_CONTENT[activeTab].description}
                placeholder={TAB_CONTENT[activeTab].placeholder}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

