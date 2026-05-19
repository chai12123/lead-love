import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const [innerValue, setInnerValue] = useState(value);

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (innerValue !== value) onChange(innerValue);
    }, 200);
    return () => clearTimeout(timer);
  }, [innerValue, value, onChange]);

  // Sync if external value changes (e.g. clear)
  useEffect(() => {
    setInnerValue(value);
  }, [value]);

  return (
    <div className="relative w-full mb-4">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        value={innerValue}
        onChange={(e) => setInnerValue(e.target.value)}
        placeholder="ค้นหาชื่อ, เบอร์, หรือ tag..."
        className="w-full pl-11 pr-10 py-3 bg-white border border-border-pastel rounded-2xl focus:ring-2 focus:ring-brand-light outline-none shadow-sm text-sm"
      />
      {innerValue && (
        <button 
          onClick={() => {
            setInnerValue('');
            onChange('');
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
