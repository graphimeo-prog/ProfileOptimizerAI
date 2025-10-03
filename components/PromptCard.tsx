import React, { useState, useCallback } from 'react';
import type { Prompt } from '../types';
import { generateLinkedInContent } from '../services/geminiService';
import { SparklesIcon, ClipboardIcon } from './icons';

interface PromptCardProps {
  prompt: Prompt;
}

enum PromptType {
  Standard = 'standard',
  Advanced = 'advanced',
}

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center space-x-2">
      <div className="w-2 h-2 rounded-full bg-linkedin-blue animate-bounce" style={{animationDelay: '0s'}}></div>
      <div className="w-2 h-2 rounded-full bg-linkedin-blue animate-bounce" style={{animationDelay: '0.2s'}}></div>
      <div className="w-2 h-2 rounded-full bg-linkedin-blue animate-bounce" style={{animationDelay: '0.4s'}}></div>
  </div>
);


export const PromptCard: React.FC<PromptCardProps> = ({ prompt }) => {
  const [userInput, setUserInput] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<PromptType>(PromptType.Standard);
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Veuillez saisir une valeur dans le champ ci-dessous.');
      return;
    }
    setIsLoading(true);
    setError('');
    setOutput('');

    const template = activeTab === PromptType.Standard ? prompt.promptTemplate : prompt.advancedPromptTemplate;
    if (!template) {
        setError("Ce type de prompt n'est pas disponible.");
        setIsLoading(false);
        return;
    }

    const finalPrompt = template.replace('{userInput}', userInput);

    const result = await generateLinkedInContent(finalPrompt);
    setOutput(result);
    setIsLoading(false);
  }, [userInput, activeTab, prompt]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-linkedin-border shadow-sm">
      <h3 className="text-xl font-bold text-linkedin-text">{prompt.title}</h3>
      <p className="mt-1 text-linkedin-text-secondary">{prompt.description}</p>

      {prompt.advancedPromptTemplate && (
        <div className="mt-4 border-b border-gray-200">
          <nav className="-mb-px flex space-x-6" aria-label="Tabs">
            <button
              onClick={() => setActiveTab(PromptType.Standard)}
              className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm ${
                activeTab === PromptType.Standard
                  ? 'border-linkedin-blue text-linkedin-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Prompt Standard
            </button>
            <button
              onClick={() => setActiveTab(PromptType.Advanced)}
              className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm ${
                activeTab === PromptType.Advanced
                  ? 'border-linkedin-blue text-linkedin-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Variante Avancée
            </button>
          </nav>
        </div>
      )}

      <div className="mt-6">
        <label htmlFor={`userInput-${prompt.id}`} className="block text-sm font-medium text-linkedin-text mb-1">
          {prompt.userInputLabel}
        </label>
        <textarea
          id={`userInput-${prompt.id}`}
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-linkedin-blue focus:border-linkedin-blue transition duration-150 ease-in-out bg-gray-100 text-linkedin-text"
          placeholder={prompt.placeholder}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      <div className="mt-4">
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-linkedin-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-linkedin-blue disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-150 ease-in-out"
        >
          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <SparklesIcon className="w-5 h-5 mr-2 -ml-1" />
              Générer avec l'IA
            </>
          )}
        </button>
      </div>

      {output && (
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-md relative">
          <h4 className="text-md font-semibold text-linkedin-text mb-2">Résultat Généré</h4>
          <pre className="whitespace-pre-wrap font-sans text-sm text-linkedin-text-secondary">{output}</pre>
          <button onClick={handleCopy} className="absolute top-2 right-2 p-1.5 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-600 transition">
            <ClipboardIcon className="h-5 w-5"/>
            <span className="sr-only">Copy to clipboard</span>
          </button>
          {copied && <span className="absolute top-10 right-2 text-xs bg-gray-800 text-white px-2 py-1 rounded">Copié!</span>}
        </div>
      )}
    </div>
  );
};
