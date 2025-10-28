import React, { useState } from 'react';
import { MemoryGame } from './games/MemoryGame';
import { WordScramble } from './games/WordScramble';
import { BreathingExercise } from './games/BreathingExercise';
import { MandalaColoring } from './games/MandalaColoring';
import { MiniSudoku } from './games/MiniSudoku';
import { Brain, Sparkles } from 'lucide-react';

export const BrainBreaks: React.FC = () => {
  const [activeGame, setActiveGame] = useState<'memory' | 'word' | 'breathing' | 'mandala' | 'sudoku'>('memory');

  return (
    <div className="min-h-screen py-12" style={{ background: 'linear-gradient(180deg, #FFB894 0%, #FB9590 16.67%, #DC586D 33.33%, #A33757 50%, #852E4E 66.67%, #4C1D3D 100%)' }}>
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-8 w-8 mr-2" style={{ color: '#852E4E' }} />
            <h1 className="text-3xl font-bold text-gray-900">Brain Breaks</h1>
          </div>
          <p className="text-gray-600">Take a mental refresh with these engaging mind games</p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-gray-200 p-1 overflow-x-auto" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
            <button
              onClick={() => setActiveGame('memory')}
              className={`px-4 py-2 rounded-md`}
              style={{
                backgroundColor: activeGame === 'memory' ? '#852E4E' : 'transparent',
                color: activeGame === 'memory' ? '#FFFFFF' : '#852E4E'
              }}
            >
              Memory Match
            </button>
            <button
              onClick={() => setActiveGame('word')}
              className={`px-4 py-2 rounded-md`}
              style={{
                backgroundColor: activeGame === 'word' ? '#852E4E' : 'transparent',
                color: activeGame === 'word' ? '#FFFFFF' : '#852E4E'
              }}
            >
              Word Scramble
            </button>
            <button
              onClick={() => setActiveGame('breathing')}
              className={`px-4 py-2 rounded-md`}
              style={{
                backgroundColor: activeGame === 'breathing' ? '#852E4E' : 'transparent',
                color: activeGame === 'breathing' ? '#FFFFFF' : '#852E4E'
              }}
            >
              Breathing Exercise
            </button>
            <button
              onClick={() => setActiveGame('mandala')}
              className={`px-4 py-2 rounded-md`}
              style={{
                backgroundColor: activeGame === 'mandala' ? '#852E4E' : 'transparent',
                color: activeGame === 'mandala' ? '#FFFFFF' : '#852E4E'
              }}
            >
              Mandala Coloring
            </button>
            <button
              onClick={() => setActiveGame('sudoku')}
              className={`px-4 py-2 rounded-md`}
              style={{
                backgroundColor: activeGame === 'sudoku' ? '#852E4E' : 'transparent',
                color: activeGame === 'sudoku' ? '#FFFFFF' : '#852E4E'
              }}
            >
              Mini Sudoku
            </button>
          </div>
        </div>

        {activeGame === 'memory' && <MemoryGame />}
        {activeGame === 'word' && <WordScramble />}
        {activeGame === 'breathing' && <BreathingExercise />}
        {activeGame === 'mandala' && <MandalaColoring />}
        {activeGame === 'sudoku' && <MiniSudoku />}

        <div className="mt-8 rounded-xl shadow-lg p-6" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
          <div className="flex items-center mb-4">
            <Sparkles className="h-6 w-6 mr-2" style={{ color: '#852E4E' }} />
            <h2 className="text-xl font-semibold text-gray-900">Benefits of Brain Games</h2>
          </div>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#DC586D' }}></span>
              Improves memory and concentration
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#DC586D' }}></span>
              Reduces stress and anxiety
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#DC586D' }}></span>
              Enhances problem-solving skills
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#DC586D' }}></span>
              Provides a mental refresh during work breaks
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
