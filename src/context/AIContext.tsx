import React, { createContext, useContext, useState, useEffect } from 'react';

interface AIContextProps {
  isAIPopupsEnabled: boolean;
  toggleAIPopups: () => void;
  isAIAssistantEnabled: boolean;
  toggleAIAssistant: () => void;
}

const AIContext = createContext<AIContextProps>({
  isAIPopupsEnabled: false,
  toggleAIPopups: () => {},
  isAIAssistantEnabled: true,
  toggleAIAssistant: () => {},
});

export const AIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAIPopupsEnabled, setIsAIPopupsEnabled] = useState(false);
  const [isAIAssistantEnabled, setIsAIAssistantEnabled] = useState(true);

  useEffect(() => {
    const savedPopups = localStorage.getItem('aijobs_ai_popups');
    if (savedPopups !== null) {
      setIsAIPopupsEnabled(savedPopups === 'true');
    }
    const savedAssistant = localStorage.getItem('aijobs_ai_assistant');
    if (savedAssistant !== null) {
      setIsAIAssistantEnabled(savedAssistant === 'true');
    }
  }, []);

  const toggleAIPopups = () => {
    setIsAIPopupsEnabled(prev => {
      const next = !prev;
      localStorage.setItem('aijobs_ai_popups', String(next));
      return next;
    });
  };

  const toggleAIAssistant = () => {
    setIsAIAssistantEnabled(prev => {
      const next = !prev;
      localStorage.setItem('aijobs_ai_assistant', String(next));
      return next;
    });
  };

  return (
    <AIContext.Provider value={{ 
      isAIPopupsEnabled, 
      toggleAIPopups,
      isAIAssistantEnabled,
      toggleAIAssistant
    }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);
