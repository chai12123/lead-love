import React from 'react';
import { cn } from '../../lib/utils';

export type FilterType = 'all' | 'hot' | 'today' | 'overdue' | 'stale';

interface FilterChipsProps {
  selected: FilterType;
  onChange: (val: FilterType) => void;
}

export default function FilterChips({ selected, onChange }: FilterChipsProps) {
  const chips: { type: FilterType; label: string; icon?: string }[] = [
    { type: 'all', label: '🌟 ทั้งหมด' },
    { type: 'hot', label: '🔥 Hot' },
    { type: 'today', label: '🔔 ต้อง Follow Up วันนี้' },
    { type: 'overdue', label: '⚠️ เลยกำหนด' },
    { type: 'stale', label: '🥶 ค้างเกิน 7 วัน' },
  ];

  return (
    <div className="flex overflow-x-auto gap-2 pb-2 mb-2 no-scrollbar px-1">
      {chips.map(chip => {
        const isSelected = selected === chip.type;
        return (
          <button
            key={chip.type}
            onClick={() => {
              if (isSelected && chip.type !== 'all') onChange('all'); // toggle off
              else onChange(chip.type);
            }}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all border shrink-0",
              isSelected 
                ? "bg-brand text-white border-brand shadow-md shadow-brand/20" 
                : "bg-white text-gray-500 border-border-pastel hover:bg-gray-50"
            )}
          >
            {chip.label}
          </button>
        );
      })}
    </div>
  );
}
