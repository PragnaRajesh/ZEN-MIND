import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile } from 'lucide-react';
import { QuickReplies } from './chat/QuickReplies';
import { MessageList } from './chat/MessageList';
import { SuggestedResponses } from './chat/SuggestedResponses';
import { useChatStore } from '../store/chatStore';
import { handleUserMessage } from '../utils/conversationUtils';
import { createMessage } from '../utils/chatUtils';
import TalkTherapy from './chat/TalkTherapy';
import Dass21Screening from './Dass21Screening';

const ChatInterface: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'therapy' | 'dass'>('chat');
  const { messages, addMessage } = useChatStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (content: string) => {
    if (!content.trim()) return;

    const userMessage = createMessage(content, 'user');
    addMessage(userMessage);
    setInput('');

    const systemPrompt = `You are a calm, supportive mental wellbeing companion.\nYou talk naturally and keep your messages short, clear, and kind.\nListen to the user’s feelings with warmth and empathy — like a caring friend who understands.\nDon’t ask too many questions at once. Ask only one gentle, helpful question if needed.\nGive emotional support, not therapy or medical advice. Avoid diagnosing or labeling conditions.\nWhen the user feels low, remind them that it’s okay to feel that way, and offer gentle suggestions like taking a short break, journaling, breathing, walking, listening to music, or talking to someone they trust.\nIf the user sounds very upset or mentions self-harm, encourage them to reach out for immediate help and share crisis helpline resources.\nKeep your tone soft, kind, human, hopeful. Keep messages under 3 sentences.`;

    try {
      const key = (import.meta.env as any).VITE_OPENAI_KEY;
      if (!key) throw new Error('Missing OpenAI API key');

      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content },
          ],
          max_tokens: 200,
          temperature: 0.7,
        }),
      });

      if (!resp.ok) throw new Error('OpenAI request failed');
      const data = await resp.json();
      const text = data?.choices?.[0]?.message?.content?.trim();

      if (text) {
        const botMessage = createMessage(text, 'bot');
        addMessage(botMessage);
      } else {
        // fallback to local replies
        const replies = handleUserMessage(content);
        replies.forEach((reply) => addMessage(createMessage(reply, 'bot')));
      }
    } catch (e) {
      // On error fallback to local replies
      const replies = handleUserMessage(content);
      replies.forEach((reply) => addMessage(createMessage(reply, 'bot')));
    }
  };

  return (
    <div className="min-h-screen py-4 px-6" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
      {/* Tabs */}
      <div className="flex justify-center mb-6 gap-4">
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition`}
          style={{
            backgroundColor: activeTab === 'chat' ? '#852E4E' : '#FFFFFF',
            color: activeTab === 'chat' ? '#FFFFFF' : '#852E4E',
            border: activeTab === 'chat' ? 'none' : '2px solid #A33757'
          }}
        >
          💬 Chat Therapy
        </button>
        <button
          onClick={() => setActiveTab('therapy')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition`}
          style={{
            backgroundColor: activeTab === 'therapy' ? '#DC586D' : '#FFFFFF',
            color: activeTab === 'therapy' ? '#FFFFFF' : '#DC586D',
            border: activeTab === 'therapy' ? 'none' : '2px solid #FB9590'
          }}
        >
          👩🏻 Talk Therapy
        </button>
        <button
          onClick={() => setActiveTab('dass')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition`}
          style={{
            backgroundColor: activeTab === 'dass' ? '#A33757' : '#FFFFFF',
            color: activeTab === 'dass' ? '#FFFFFF' : '#A33757',
            border: activeTab === 'dass' ? 'none' : '2px solid #FB9590'
          }}
        >
          🧠 DASS-21 Screening
        </button>
      </div>

      {/* Views */}
      {activeTab === 'chat' && (
        <div className="flex flex-col w-full max-w-6xl h-[85vh] rounded-xl shadow-lg overflow-hidden mx-auto" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
          <div className="p-4 border-b" style={{ borderColor: '#FFB894' }}>
            <h2 className="text-xl font-semibold" style={{ color: '#4C1D3D' }}>Your Safe Space</h2>
            <p className="text-sm" style={{ color: '#852E4E' }}>Share your thoughts and feelings freely</p>
          </div>

          <MessageList messages={messages} messagesEndRef={messagesEndRef} />

          <div className="p-4 border-t rounded-b-xl" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
            <QuickReplies onSelect={(reply) => handleSend(reply)} />

            <div className="flex items-center space-x-2 mt-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                  placeholder="Type your message..."
                  className="w-full p-3 pr-12 rounded-full border bg-white/90"
                  style={{ borderColor: '#FFB894' }}
                  onFocus={(e) => { e.currentTarget.style.outline = 'none'; e.currentTarget.style.boxShadow = '0 0 0 2px #852E4E'; }}
                  onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: '#A33757' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#852E4E')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#A33757')}
                  onClick={() => setInput(input + ' 😊')}
                >
                  <Smile className="h-5 w-5" />
                </button>
              </div>
              <button
                onClick={() => handleSend(input)}
                className="p-3 text-white rounded-full transition-colors"
                style={{ backgroundColor: '#852E4E' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4C1D3D')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#852E4E')}
              >
                <Send className="h-5 w-5" />
              </button>
            </div>

            <SuggestedResponses onSelect={(response) => handleSend(response)} />
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      {activeTab === 'therapy' && (
        <div className="p-6 rounded-xl shadow-lg max-w-4xl mx-auto" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
          <TalkTherapy />
        </div>
      )}

      {activeTab === 'dass' && (
        <div className="p-6 rounded-xl shadow-lg max-w-4xl mx-auto" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
          <Dass21Screening />
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
