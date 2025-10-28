import React from 'react';
import { Heart, Brain, Frown, Sparkles, CloudRain } from 'lucide-react';

interface QuickRepliesProps {
  onSelect: (reply: string) => void;
}

export const QuickReplies: React.FC<QuickRepliesProps> = ({ onSelect }) => {
  const quickReplies = [
    { icon: CloudRain, text: "I'm feeling anxious", color: '#FB9590' },
    { icon: Brain, text: "I'm stressed", color: '#852E4E' },
    { icon: Frown, text: "I'm feeling depressed", color: '#A33757' },
    { icon: Heart, text: "I need support", color: '#DC586D' },
    { icon: Sparkles, text: "Share a coping strategy", color: '#FFB894' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {quickReplies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onSelect(reply.text)}
          className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white transition-colors"
          style={{ borderColor: reply.color, border: `2px solid ${reply.color}` }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = reply.color; e.currentTarget.style.color = '#FFFFFF'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#FFFFFF'; e.currentTarget.style.color = '#4C1D3D'; }}
        >
          <reply.icon className="h-4 w-4" style={{ color: reply.color }} />
          <span className="text-sm" style={{ color: '#4C1D3D' }}>{reply.text}</span>
        </button>
      ))}
    </div>
  );
};
