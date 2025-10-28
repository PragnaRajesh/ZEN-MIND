import React from 'react';

interface SuggestedResponsesProps {
  onSelect: (response: string) => void;
}

export const SuggestedResponses: React.FC<SuggestedResponsesProps> = ({ onSelect }) => {
  const suggestions = [
    "I'm having trouble sleeping due to anxiety",
    "Everything feels overwhelming right now",
    "I need help with negative thoughts",
    "How can I manage panic attacks?",
    "I'm feeling lonely and isolated",
    "What are some relaxation techniques?",
  ];

  return (
    <div className="mt-4">
      <p className="text-xs mb-2" style={{ color: '#A33757' }}>Suggested responses:</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelect(suggestion)}
            className="text-sm px-3 py-1 rounded-full transition-colors"
            style={{ backgroundColor: '#FFB894', color: '#4C1D3D' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FB9590'; e.currentTarget.style.color = '#FFFFFF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#FFB894'; e.currentTarget.style.color = '#4C1D3D'; }}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};
