import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { PromptCard } from './components/PromptCard';
import { PROMPT_SECTIONS } from './constants';
import type { PromptSection } from './types';
import { Footer } from './components/Footer';
import { PhotoAnalyzerCard } from './components/PhotoAnalyzerCard';
import { BannerCard } from './components/BannerCard';

const App: React.FC = () => {
  const [activeSectionId, setActiveSectionId] = useState<string>('profile');

  const activeSection: PromptSection | undefined = useMemo(() => {
    return PROMPT_SECTIONS.find(section => section.id === activeSectionId);
  }, [activeSectionId]);

  return (
    <div className="min-h-screen bg-linkedin-bg font-sans text-linkedin-text">
      <Header />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Sidebar 
              activeSectionId={activeSectionId} 
              setActiveSectionId={setActiveSectionId} 
            />
          </aside>
          <div className="lg:col-span-3 space-y-8">
            {activeSection ? (
              <>
                <div className="bg-white p-6 rounded-lg border border-linkedin-border">
                  <h1 className="text-3xl font-bold text-linkedin-text">{activeSection.title}</h1>
                  <p className="mt-2 text-linkedin-text-secondary">{activeSection.description}</p>
                </div>
                {activeSection.id === 'photo' ? (
                  <PhotoAnalyzerCard />
                ) : activeSection.id === 'banner' ? (
                  <BannerCard />
                ) : (
                  activeSection.prompts.map((prompt) => (
                    <PromptCard key={prompt.id} prompt={prompt} />
                  ))
                )}
              </>
            ) : (
              <p>Section not found.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
