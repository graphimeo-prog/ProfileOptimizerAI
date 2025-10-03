
import type React from 'react';

export interface Prompt {
  id: string;
  title: string;
  description: string;
  promptTemplate: string;
  advancedPromptTemplate?: string;
  userInputLabel: string;
  placeholder: string;
}

export interface PromptSection {
  id:string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  prompts: Prompt[];
}
