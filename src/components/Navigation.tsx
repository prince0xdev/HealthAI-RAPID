import React from 'react';
import { Activity, Camera, AlertCircle, Info, ChevronRight } from 'lucide-react';

interface NavItemProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: (id: string) => void;
}

const NavItem = ({ id, label, icon, active, onClick }: NavItemProps) => (
  <button 
    onClick={() => onClick(id)}
    className={`nav-item w-full text-left font-medium ${active ? 'active' : ''}`}
  >
    <div className="flex-shrink-0">{icon}</div>
    <span className="flex-grow">{label}</span>
    {active && <ChevronRight className="w-4 h-4 ml-auto" />}
  </button>
);

export default function Navigation({ activeTab, onTabSelect }: { activeTab: string, onTabSelect: (id: string) => void }) {
  return (
    <nav className="h-full flex flex-col sidebar shrink-0">
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-xl font-bold tracking-tight text-white leading-tight">
            HealthAI <span className="text-brand-primary">Rapid</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Community Health Asst.</p>
        </div>
        
        <div className="flex flex-col -mx-8">
          <NavItem 
            id="symptoms" 
            label="Symptom Analyzer" 
            icon={<Activity className="w-5 h-5" />} 
            active={activeTab === 'symptoms'} 
            onClick={onTabSelect} 
          />
          <NavItem 
            id="vision" 
            label="Image Analyzer" 
            icon={<Camera className="w-5 h-5" />} 
            active={activeTab === 'vision'} 
            onClick={onTabSelect} 
          />
          <NavItem 
            id="epidemic" 
            label="Epidemic Alert" 
            icon={<AlertCircle className="w-5 h-5" />} 
            active={activeTab === 'epidemic'} 
            onClick={onTabSelect} 
          />
        </div>
      </div>

      <div className="p-6 mt-auto border-t border-gray-700">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
          <span>Satellite Sync: OK</span>
        </div>
        <p className="text-[10px] text-gray-500 mt-2">v0.9.2 - Rural Dev Edition</p>
      </div>
    </nav>
  );
}
