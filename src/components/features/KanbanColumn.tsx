import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Column, Lead } from '../../types';
import LeadCard from './LeadCard';
import { Plus } from 'lucide-react';
import { cn } from '../../lib/utils'; // Make sure utils exist

interface SortableLeadCardProps {
  lead: Lead;
  onClick: () => void;
}

export function SortableLeadCard({ lead, onClick }: SortableLeadCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: lead.id,
    data: { type: 'Lead', lead }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="touch-manipulation pb-3">
      <LeadCard lead={lead} onClick={onClick} />
    </div>
  );
}

interface KanbanColumnProps {
  column: Column;
  leads: Lead[];
  onAddClick: () => void;
  onLeadClick: (id: string) => void;
}

export default function KanbanColumn({ column, leads, onAddClick, onLeadClick }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: 'Column', column }
  });

  return (
    <div className="flex-shrink-0 w-[300px] flex flex-col h-full bg-white/40 rounded-3xl p-3">
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: column.color }} />
          <h3 className="font-bold text-text-main text-lg">{column.title}</h3>
          <span className="text-text-sub text-xs bg-white px-2 py-0.5 rounded-full shadow-sm">
            {leads.length}
          </span>
        </div>
        <button 
          onClick={onAddClick}
          className="w-8 h-8 rounded-full bg-white text-brand flex items-center justify-center hover:bg-brand hover:text-white transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div 
        ref={setNodeRef}
        className={cn(
          "flex-1 overflow-y-auto no-scrollbar rounded-2xl p-1 transition-colors relative",
          isOver ? "bg-brand/5" : "bg-transparent"
        )}
      >
        <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
          {leads.map(lead => (
            <SortableLeadCard 
              key={lead.id} 
              lead={lead} 
              onClick={() => onLeadClick(lead.id)} 
            />
          ))}
          {/* Empty space placeholder to allow dropping on empty columns easier */}
          <div className="min-h-[100px] w-full" />
        </SortableContext>
      </div>
    </div>
  );
}
