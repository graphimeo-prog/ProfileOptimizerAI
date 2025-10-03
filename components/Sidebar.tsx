
import React from 'react';
import { PROMPT_SECTIONS } from '../constants';

interface SidebarProps {
  activeSectionId: string;
  setActiveSectionId: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSectionId, setActiveSectionId }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-linkedin-border sticky top-24">
      <h2 className="text-lg font-bold mb-4 text-linkedin-text">Catégories</h2>
      <nav className="space-y-2">
        {PROMPT_SECTIONS.map((section) => {
          const isActive = section.id === activeSectionId;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSectionId(section.id)}
              className={`w-full text-left flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                isActive
                  ? 'bg-linkedin-blue/10 text-linkedin-blue border-l-4 border-linkedin-blue'
                  : 'text-linkedin-text-secondary hover:bg-gray-100'
              }`}
            >
              <section.icon className={`h-6 w-6 mr-3 ${isActive ? 'text-linkedin-blue' : 'text-gray-500'}`} />
              {section.title}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
