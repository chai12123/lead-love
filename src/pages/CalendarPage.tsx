import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, getDay } from 'date-fns';
import { th } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar as CalIcon } from 'lucide-react';
import LeadCard from '../components/features/LeadCard';
import LeadDetailSheet from '../components/features/LeadDetailSheet';
import { cn } from '../lib/utils';
import { Lead } from '../types';

export default function CalendarPage() {
  const { leads, activities } = useData();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  let days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Compute padding for first day correctly (0 = Sunday in date-fns, but we want Mon-Sun or Sun-Sat. Let's stick to Sun-Sat)
  const startDay = getDay(monthStart);
  const prefixDays = Array.from({ length: startDay }).map((_, i) => null);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  // Compute events
  const getEventsForDay = (date: Date) => {
    const dayLeads: Lead[] = [];
    
    leads.forEach(lead => {
      let added = false;
      // Follow up
      if (lead.followUpDate && isSameDay(new Date(lead.followUpDate), date)) {
        dayLeads.push(lead);
        added = true;
      }
      
      // Appointment
      if (!added) {
        const hasAppt = activities.some(a => a.leadId === lead.id && a.type === '📅 นัด' && isSameDay(new Date(a.date), date));
        if (hasAppt) dayLeads.push(lead);
      }
    });

    return dayLeads;
  };

  const selectedLeads = getEventsForDay(selectedDate);
  const weekDays = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 animate-in fade-in duration-300 relative">
      <div className="flex-1 bg-white p-6 rounded-3xl shadow-sm border border-border-pastel h-max">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand to-peach capitalize">
            {format(currentDate, 'MMMM yyyy', { locale: th })}
          </h2>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronLeft className="w-5 h-5 text-gray-500" /></button>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="w-5 h-5 text-gray-500" /></button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map(d => (
            <div key={d} className="text-center text-xs font-bold text-gray-400 py-2">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 md:gap-2">
          {prefixDays.map((_, i) => <div key={`empty-${i}`} className="aspect-square" />)}
          
          {days.map(day => {
            const hasEvents = getEventsForDay(day).length > 0;
            const isSelected = isSameDay(day, selectedDate);
            const isToday = isSameDay(day, new Date());

            return (
              <button
                key={day.toString()}
                onClick={() => setSelectedDate(day)}
                className={cn(
                  "aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200 border-2",
                  isSelected ? "border-brand bg-brand-light/10 text-brand font-bold scale-105" : "border-transparent text-text-main hover:bg-gray-50",
                  isToday && !isSelected && "bg-brand/5 text-brand"
                )}
              >
                <span className={cn("text-sm md:text-base", isToday && "font-bold")}>{format(day, 'd')}</span>
                {hasEvents && (
                  <span className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-peach" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full md:w-80 flex flex-col h-max md:h-full pb-20 md:pb-0">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="font-bold flex items-center gap-2 text-text-main">
            <CalIcon className="w-5 h-5 text-brand" /> 
            {format(selectedDate, 'd MMM yyyy', { locale: th })}
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 px-1 pb-4">
          {selectedLeads.length === 0 ? (
            <div className="bg-white/50 border border-dashed border-border-pastel rounded-2xl p-6 text-center text-text-sub text-sm">
              ไม่มีนัดหมายในวันนี้
            </div>
          ) : (
            selectedLeads.map(lead => (
              <LeadCard key={lead.id} lead={lead} onClick={() => setSelectedLeadId(lead.id)} compact />
            ))
          )}
        </div>
      </div>

      <LeadDetailSheet 
        isOpen={!!selectedLeadId} 
        onClose={() => setSelectedLeadId(null)} 
        leadId={selectedLeadId}
      />
    </div>
  );
}
