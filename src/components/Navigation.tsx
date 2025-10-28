import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Flower2, Phone, BarChart2, MessageCircle, Heart, LogOut, Brain } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Navigation: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/feedback');
  };

  return (
    <nav className="shadow-lg" style={{ backgroundColor: '#FFB894' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex items-center">
              <Heart className="h-8 w-8" style={{ color: '#852E4E' }} />
              <span className="ml-2 text-xl font-semibold" style={{ color: '#4C1D3D' }}>ZenMind</span>
            </Link>

            {isAuthenticated && (
              <div className="hidden md:flex md:items-center md:ml-10 space-x-8">
                <Link to="/wellness" className="flex items-center" style={{ color: '#4C1D3D' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#852E4E')} onMouseLeave={(e) => (e.currentTarget.style.color = '#4C1D3D')}>
                  <Flower2 className="h-5 w-5 mr-1" />
                  <span>Wellness Tips</span>
                </Link>
                <Link to="/library" className="flex items-center" style={{ color: '#4C1D3D' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#852E4E')} onMouseLeave={(e) => (e.currentTarget.style.color = '#4C1D3D')}>
                  <BookOpen className="h-5 w-5 mr-1" />
                  <span>Healing Library</span>
                </Link>
                <Link to="/hotlines" className="flex items-center" style={{ color: '#4C1D3D' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#852E4E')} onMouseLeave={(e) => (e.currentTarget.style.color = '#4C1D3D')}>
                  <Phone className="h-5 w-5 mr-1" />
                  <span>Hotlines</span>
                </Link>
                <Link to="/stats" className="flex items-center" style={{ color: '#4C1D3D' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#852E4E')} onMouseLeave={(e) => (e.currentTarget.style.color = '#4C1D3D')}>
                  <BarChart2 className="h-5 w-5 mr-1" />
                  <span>Statistics</span>
                </Link>
                <Link to="/brain-breaks" className="flex items-center" style={{ color: '#4C1D3D' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#852E4E')} onMouseLeave={(e) => (e.currentTarget.style.color = '#4C1D3D')}>
                  <Brain className="h-5 w-5 mr-1" />
                  <span>Brain Breaks</span>
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center text-white px-4 py-2 rounded-md"
                style={{ backgroundColor: '#852E4E' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4C1D3D')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#852E4E')}
              >
                <LogOut className="h-5 w-5 mr-2" />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="text-white px-4 py-2 rounded-md"
                style={{ backgroundColor: '#852E4E' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4C1D3D')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#852E4E')}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
