import { useData } from '../../contexts/DataContext';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import { MessageCircle, Phone, Mail, Calendar, Edit3, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useState } from 'react';
import { useToast } from '../../contexts/ToastContext';

interface Props {
  leadId: string;
}

const icons = {
  '📞 โทร': Phone,
  '💬 แชท LINE': MessageCircle,
  '📧 อีเมล': Mail,
  '📅 นัด': Calendar,
  '📝 บันทึก': Edit3,
};

const colors = {
  '📞 โทร': 'bg-blue-100 text-blue-600',
  '💬 แชท LINE': 'bg-green-100 text-green-600',
  '📧 อีเมล': 'bg-orange-100 text-orange-600',
  '📅 นัด': 'bg-mint/20 text-emerald-600',
  '📝 บันทึก': 'bg-purple-100 text-purple-600',
};

export default function ActivityTimeline({ leadId }: Props) {
  const { activities, addActivity } = useData();
  const { toast } = useToast();
  
  const leadActivities = activities
    .filter(a => a.leadId === leadId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const [newNote, setNewNote] = useState('');
  const [newType, setNewType] = useState<keyof typeof icons>('📝 บันทึก');

  const handleAdd = () => {
    if (!newNote.trim()) return;
    addActivity({
      leadId,
      type: newType as string as any,
      date: new Date().toISOString(),
      notes: newNote
    });
    setNewNote('');
    toast('บันทึก activity แล้ว');
  };

  return (
    <div className="mt-4">
      <div className="bg-white border border-border-pastel rounded-xl p-3 mb-6 shadow-sm">
        <textarea 
          placeholder="บันทึกเพิ่มเติม..."
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          className="w-full text-sm bg-gray-50 border border-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-light resize-none h-20"
        />
        <div className="flex justify-between items-center mt-2">
          <select 
            value={newType} 
            onChange={(e) => setNewType(e.target.value as keyof typeof icons)}
            className="text-xs border border-gray-200 rounded-md p-1.5 bg-white text-text-sub outline-none"
          >
            {Object.keys(icons).map(k => <option key={k} value={k}>{k}</option>)}
          </select>
          <button 
            onClick={handleAdd}
            className="px-4 py-1.5 bg-brand text-white text-xs font-bold rounded-lg shadow-sm hover:opacity-90"
          >
            บันทึก
          </button>
        </div>
      </div>

      <div className="relative border-l-2 border-border-pastel ml-4 pl-6 space-y-6">
        {leadActivities.length === 0 ? (
          <p className="text-sm text-gray-400">ยังไม่มีประวัติการติดต่อ</p>
        ) : (
          leadActivities.map(act => {
            const Icon = icons[act.type as keyof typeof icons] || Edit3;
            const colorClass = colors[act.type as keyof typeof colors] || 'bg-gray-100 text-gray-600';
            
            return (
              <div key={act.id} className="relative">
                <div className={cn("absolute -left-[35px] w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm", colorClass)}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-text-main text-sm">{act.type}</span>
                    <span className="text-xs text-text-sub">
                      {format(new Date(act.date), 'd MMM yyyy, HH:mm', { locale: th })}
                    </span>
                  </div>
                  <p className="text-sm text-text-sub mt-1 whitespace-pre-wrap">{act.notes}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
