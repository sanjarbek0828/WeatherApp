import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocation: () => void;
  isLoading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onLocation, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full space-x-3">
      <div className="relative flex-grow">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <Search className="w-5 h-5 text-white/40" />
        </div>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 backdrop-blur-lg transition-all text-sm font-medium placeholder:text-white/40 text-slate-100"
        />
      </div>
      <button
        type="button"
        onClick={onLocation}
        disabled={isLoading}
        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl backdrop-blur-md transition-all disabled:opacity-50 text-white/70 hover:text-cyan-400"
        title="Use my location"
      >
        <MapPin className="w-5 h-5" />
      </button>
      <button
        type="submit"
        disabled={!city.trim() || isLoading}
        className="hidden"
      >
        Search
      </button>
    </form>
  );
};
