import { useState, useMemo } from 'react';
import { useData } from '../contexts/DataContext';
import KanbanColumn from '../components/features/KanbanColumn';
import LeadDetailSheet from '../components/features/LeadDetailSheet';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import LeadCard from '../components/features/LeadCard';
import { Lead } from '../types';
import SearchBar from '../components/shared/SearchBar';
import FilterChips, { FilterType } from '../components/shared/FilterChips';
import { getLastContactDays, isFollowUpToday, isFollowUpOverdue } from '../lib/leadHelpers';

export default function BoardPage() {
  const { columns, leads, updateLead, setColumns, tags, activities } = useData();
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('all');

  const filteredLeads = useMemo(() => {
    let result = leads;

    // Filter type logic
    if (filterType !== 'all') {
      result = result.filter(lead => {
        if (filterType === 'hot') return lead.temperature === '🔥';
        if (filterType === 'today') return isFollowUpToday(lead.followUpDate);
        if (filterType === 'overdue') return isFollowUpOverdue(lead.followUpDate);
        if (filterType === 'stale') return getLastContactDays(lead, activities) >= 7;
        return true;
      });
    }

    // Search query logic
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(lead => {
        const leadTagNames = tags.filter(t => lead.tagIds.includes(t.id)).map(t => t.name.toLowerCase());
        return (
          lead.name.toLowerCase().includes(query) ||
          lead.phone.includes(query) ||
          (lead.lineId && lead.lineId.toLowerCase().includes(query)) ||
          (lead.email && lead.email.toLowerCase().includes(query)) ||
          (lead.notes && lead.notes.toLowerCase().includes(query)) ||
          leadTagNames.some(tName => tName.includes(query))
        );
      });
    }

    return result;
  }, [leads, searchQuery, filterType, tags, activities]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const dragLead = filteredLeads.find(l => l.id === active.id);
    if (dragLead) setActiveLead(dragLead);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;
    
    // Determine target column
    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveLead = active.data.current?.type === 'Lead';
    const isOverLead = over.data.current?.type === 'Lead';
    const isOverColumn = over.data.current?.type === 'Column';

    if (!isActiveLead) return;

    if (isOverColumn) {
      updateLead(activeId as string, { columnId: overId as string });
    } else if (isOverLead) {
      const overColId = over.data.current?.lead.columnId;
      if (overColId) {
        updateLead(activeId as string, { columnId: overColId });
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveLead(null);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand to-peach">
            บอร์ดติดตามลูกค้า
          </h1>
          <p className="text-text-sub text-sm">ลากการ์ดเพื่อเปลี่ยนสถานะ</p>
        </div>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <FilterChips selected={filterType} onChange={setFilterType} />

      {/* Horizontal Scroll Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4 snap-x snap-mandatory mt-2">
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="h-full flex gap-4 px-1" style={{ width: 'max-content' }}>
            {columns.map(col => {
              const colLeads = filteredLeads.filter(l => l.columnId === col.id);
              return (
                <div key={col.id} className="h-full snap-center">
                  <KanbanColumn 
                    column={col} 
                    leads={colLeads} 
                    onAddClick={() => setSelectedLeadId('new-' + col.id)}
                    onLeadClick={(id) => setSelectedLeadId(id)}
                  />
                </div>
              );
            })}
          </div>

          <DragOverlay>
            {activeLead ? <LeadCard lead={activeLead} onClick={() => {}} /> : null}
          </DragOverlay>
        </DndContext>
      </div>

      <LeadDetailSheet 
        isOpen={!!selectedLeadId} 
        onClose={() => setSelectedLeadId(null)} 
        leadId={selectedLeadId}
      />
    </div>
  );
}
