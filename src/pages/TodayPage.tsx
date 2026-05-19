import { useData } from '../contexts/DataContext';
import { format, isToday, differenceInDays, isThisMonth } from 'date-fns';
import { th } from 'date-fns/locale';
import { Bell, Calendar as CalIcon, Snowflake, ChevronRight, AlertTriangle, Search } from 'lucide-react';
import LeadCard from '../components/features/LeadCard';
import { useState, useMemo } from 'react';
import LeadDetailSheet from '../components/features/LeadDetailSheet';
import { Lead } from '../types';
import SearchBar from '../components/shared/SearchBar';
import { isFollowUpToday, isFollowUpOverdue, getLastContactDays, formatDealValueFull } from '../lib/leadHelpers';

export default function TodayPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { leads, activities, tags } = useData();
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'สวัสดีตอนเช้า';
    if (hour < 17) return 'สวัสดีตอนบ่าย';
    return 'สวัสดีตอนเย็น';
  };

  const todayStr = format(new Date(), 'EEEEที่ d MMMM yyyy', { locale: th });

  const filteredLeads = useMemo(() => {
    if (!searchQuery.trim()) return leads;
    const query = searchQuery.toLowerCase().trim();
    return leads.filter(lead => {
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
  }, [leads, searchQuery, tags]);

  // Compute lists
  const followUpLeads = filteredLeads.filter(l => isFollowUpToday(l.followUpDate));
  
  const overdueLeads = filteredLeads.filter(l => isFollowUpOverdue(l.followUpDate));

  const appointmentLeads = filteredLeads.filter(l => {
    return activities.some(a => a.leadId === l.id && a.type === '📅 นัด' && isToday(new Date(a.date)));
  });

  const idleLeads = filteredLeads.filter(l => {
    return getLastContactDays(l, activities) >= 7 
        && l.columnId !== 'col-5' // ไม่รวมปิดได้
        && l.columnId !== 'col-6'; // ไม่รวมปิดไม่ได้
  });

  // Closed This Month Value
  const closedThisMonthValue = leads
    .filter(l => l.columnId === 'col-5' && isThisMonth(new Date(l.updatedAt)))
    .reduce((sum, l) => sum + (l.dealValue || 0), 0);

  const Section = ({ title, icon: Icon, color, items, emptyText }: any) => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${color}`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          {title}
          <span className="bg-gray-100 text-text-sub text-xs px-2 py-0.5 rounded-full ml-1">
            {items.length}
          </span>
        </h2>
        {items.length > 0 && (
          <button onClick={() => onNavigate('board')} className="text-sm font-medium text-brand flex items-center">
            ดูทั้งหมด <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white/50 border border-dashed border-border-pastel rounded-2xl p-6 flex flex-col items-center justify-center text-center">
          <div className="text-4xl mb-2 grayscale opacity-50">✨</div>
          <p className="text-text-sub text-sm">{emptyText}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((lead: Lead) => (
            <LeadCard 
              key={lead.id} 
              lead={lead} 
              onClick={() => setSelectedLeadId(lead.id)} 
              compact={true} 
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="bg-gradient-to-br from-brand to-peach rounded-3xl p-6 md:p-8 text-white shadow-pastel mb-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative z-10">
            <p className="text-white/80 font-medium mb-1">
              {todayStr}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold">
              {getGreeting()}! 💝
            </h1>
            <p className="mt-2 text-white/90">
              วันนี้มีเป้าหมายรออยู่เพียบเลย ลุยกัน!
            </p>
          </div>

          <div className="relative z-10 bg-white/20 backdrop-blur-sm rounded-2xl p-4 md:text-right border border-white/30 shrink-0">
             <p className="text-white/90 text-sm font-medium mb-1">💰 ยอดปิดได้เดือนนี้</p>
             <p className="text-2xl font-bold">{formatDealValueFull(closedThisMonthValue)}</p>
          </div>
          
          <div className="absolute -right-4 -bottom-4 text-[120px] opacity-20 transform -rotate-12">
            💝
          </div>
          <div className="absolute top-4 right-1/4 w-12 h-12 bg-white/20 rounded-full blur-xl" />
          <div className="absolute bottom-4 right-10 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
        </div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <Section 
          title="ต้อง Follow Up วันนี้" 
          icon={Bell} 
          color="bg-warning" 
          items={followUpLeads} 
          emptyText="ไม่มีงานค้างวันนี้"
        />

        <Section 
          title="Follow Up เลยกำหนด" 
          icon={AlertTriangle} 
          color="bg-danger" 
          items={overdueLeads} 
          emptyText="เยี่ยมเลย! ไม่มีงานที่ลืมติดตาม"
        />

        <Section 
          title="นัดหมายวันนี้" 
          icon={CalIcon} 
          color="bg-mint" 
          items={appointmentLeads} 
          emptyText="วันนี้ยังไม่มีนัดหมายใหม่"
        />

        <Section 
          title="ลีดเย็นเกิน 7 วัน" 
          icon={Snowflake} 
          color="bg-blue-400" 
          items={idleLeads} 
          emptyText="สุดยอด! คุณตามลีดได้ต่อเนื่องมาก"
        />
      </div>

      <LeadDetailSheet 
        isOpen={!!selectedLeadId} 
        onClose={() => setSelectedLeadId(null)} 
        leadId={selectedLeadId}
      />
    </>
  );
}
