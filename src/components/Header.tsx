import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center space-x-2">
    <div className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">
      <MapPin size={20} />
    </div>
    <span className="font-semibold text-lg">highway delite</span>
  </div>
);

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Logo />
          <form onSubmit={handleSearch} className="flex-1 flex justify-center px-8">
            <div className="relative w-full max-w-lg flex">
              <input
                type="text"
                placeholder="Search experiences"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-gray-100 border border-gray-200 rounded-l-md py-2 pl-4 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button 
                type="submit"
                className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-r-md hover:bg-yellow-500 transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};