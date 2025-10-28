import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Send, ThumbsUp } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Feedback: React.FC = () => {
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the feedback to your backend
    setSubmitted(true);
    setTimeout(() => {
      logout();
      navigate('/login');
    }, 2000);
  };

  const handleSkip = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen py-12" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
      <div className="max-w-2xl mx-auto px-4">
        {!submitted ? (
          <div className="rounded-xl shadow-lg p-8" style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FFFFFF 100%)' }}>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Feedback Matters</h1>
              <p className="text-gray-600">
                Help us improve our mental health support services
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-4">
                  How would you rate your experience?
                </label>
                <div className="flex justify-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="focus:outline-none"
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => setRating(star)}
                    >
                      <Star
                        className={`h-8 w-8`}
                        style={{
                          fill: star <= (hoveredRating || rating) ? '#DC586D' : 'none',
                          color: star <= (hoveredRating || rating) ? '#DC586D' : '#D3D3D3'
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="feedback" className="block text-lg font-medium text-gray-700 mb-2">
                  Share your thoughts
                </label>
                <textarea
                  id="feedback"
                  rows={4}
                  className="w-full rounded-lg border shadow-sm"
                  style={{ borderColor: '#FB9590', outlineColor: '#852E4E' }}
                  placeholder="What did you find helpful? What could we improve?"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                ></textarea>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="text-gray-500 hover:text-gray-700 font-medium"
                >
                  Skip & Logout
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-white focus:outline-none"
                  style={{ backgroundColor: '#852E4E' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4C1D3D')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#852E4E')}
                >
                  <Send className="h-5 w-5 mr-2" />
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="rounded-xl shadow-lg p-8 text-center" style={{ backgroundColor: '#F5E6D3' }}>
            <div className="flex justify-center mb-4">
              <div className="rounded-full p-3" style={{ backgroundColor: '#FFB894' }}>
                <ThumbsUp className="h-8 w-8" style={{ color: '#852E4E' }} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
            <p className="text-gray-600">Your feedback helps us provide better support.</p>
          </div>
        )}
      </div>
    </div>
  );
};
