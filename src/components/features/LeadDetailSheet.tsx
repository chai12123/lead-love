import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { Lead, LeadSource, LeadTemperature } from '../../types';
import ActivityTimeline from './ActivityTimeline';
import { X, Trash2, Calendar, User, Phone, Check, Mail, Briefcase, DollarSign } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useToast } from '../../contexts/ToastContext';

interface SheetProps {
  leadId: string | null;  // if true, it acts as edit / add form (value contains selected column id if adding, or lead id if editing)
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadDetailSheet({ isOpen, onClose, leadId }: SheetProps) {
  const { leads, addLead, updateLead, deleteLead, tags, columns, templates, products } = useData();
  const { toast } = useToast();
  
  const isNew = leadId?.startsWith('new-');
  const targetColId = isNew ? leadId?.replace('new-', '') : '';
  
  const existingLead = leads.find(l => l.id === leadId);

  const [formData, setFormData] = useState<Partial<Lead>>({
    name: '',
    phone: '',
    lineId: '',
    email: '',
    source: 'Walk-in',
    notes: '',
    temperature: '',
    tagIds: [],
    columnId: columns[0]?.id
  });

  const [activeTab, setActiveTab] = useState<'info' | 'activity' | 'templates'>('info');

  useEffect(() => {
    if (existingLead) {
      setFormData(existingLead);
    } else if (isNew) {
      setFormData({
        name: '', phone: '', lineId: '', email: '', source: 'Walk-in', notes: '',
        temperature: '', tagIds: [], columnId: targetColId || columns[0]?.id
      });
    }
  }, [leadId, existingLead, isNew]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.name || !formData.phone) {
      toast('กรุณากรอกชื่อและเบอร์โทร', 'error');
      return;
    }
    
    if (existingLead) {
      updateLead(existingLead.id, formData);
      toast('บันทึกข้อมูลแล้ว');
    } else {
      addLead(formData as Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'avatarColor'>);
      toast('เพิ่มลีดใหม่แล้ว');
    }
    onClose();
  };

  const handleDelete = () => {
    if (existingLead) {
      if (confirm('ยืนยันการลบลีดนี้? ข้อมูลจะหายไปถาวร')) {
        deleteLead(existingLead.id);
        toast('ลบเรียบร้อยแล้ว', 'info');
        onClose();
      }
    }
  };

  const copyTemplate = (tplContent: string) => {
    let finalCode = tplContent.replace(/{ชื่อ}/g, formData.name || '');
    finalCode = finalCode.replace(/{วันนัด}/g, formData.followUpDate || '...');
    navigator.clipboard.writeText(finalCode);
    toast('คัดลอกข้อความแล้ว 📋');
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-gray-900/40 backdrop-blur-sm"
         onClick={onClose}>
      <div className="bg-white w-full md:w-[500px] h-full overflow-hidden shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col"
           onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-border-pastel bg-gradient-to-r from-bg-cream to-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            {isNew ? '✨ เพิ่มลีดใหม่' : '👤 ข้อมูลลีด'}
          </h2>
          <button onClick={onClose} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs - Only show if editing existing */}
        {!isNew && (
          <div className="flex border-b border-gray-100">
            {['info', 'activity', 'templates'].map(t => (
              <button 
                key={t}
                onClick={() => setActiveTab(t as any)}
                className={cn("flex-1 py-3 text-sm font-semibold capitalize", activeTab === t ? "text-brand border-b-2 border-brand" : "text-gray-400")}
              >
                {t === 'info' ? 'ข้อมูล' : t === 'activity' ? 'ประวัติ' : 'ข้อความ'}
              </button>
            ))}
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 relative">
           {(activeTab === 'info' || isNew) && (
             <div className="space-y-4 pb-20">
               <div>
                  <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">ชื่อ-นามสกุล *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input autoFocus type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="เช่น คุณสมหญิง..." />
                  </div>
               </div>
               
               <div>
                  <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">เบอร์โทรศัพท์ *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input type="text" value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="08xxxxxxxx" />
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">LINE ID</label>
                    <input type="text" value={formData.lineId || ''} onChange={e => setFormData({...formData, lineId: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="@id..." />
                 </div>
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">อายุ</label>
                    <input type="number" value={formData.age || ''} onChange={e => setFormData({...formData, age: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="xx" />
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">อีเมล</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input type="email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="name@email.com" />
                    </div>
                 </div>
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">อาชีพ</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input type="text" value={formData.occupation || ''} onChange={e => setFormData({...formData, occupation: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="พนักงานบริษัท..." />
                    </div>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">แหล่งที่มา</label>
                    <select value={formData.source || 'Walk-in'} onChange={e => setFormData({...formData, source: e.target.value as any})} className="w-full px-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none">
                      {['Facebook Ads', 'แนะนำ', 'Walk-in', 'LINE', 'อื่นๆ'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">ระดับความสนใจ</label>
                    <select value={formData.temperature || ''} onChange={e => setFormData({...formData, temperature: e.target.value as any})} className="w-full px-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none">
                      <option value="">(ไม่มี)</option>
                      <option value="🔥">🔥 ร้อน (Hot)</option>
                      <option value="☀️">☀️ อุ่น (Warm)</option>
                      <option value="❄️">❄️ เย็น (Cold)</option>
                    </select>
                 </div>
               </div>

               <div>
                 <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">สินค้า/กรมธรรม์ที่สนใจ</label>
                 <select value={formData.productId || ''} onChange={e => setFormData({...formData, productId: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none">
                   <option value="">(ไม่ระบุ)</option>
                   {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                 </select>
               </div>

               <div>
                 <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">ป้ายกำกับ (Tags)</label>
                 <div className="flex flex-wrap gap-2">
                   {tags.map(t => {
                     const isSelected = formData.tagIds?.includes(t.id);
                     return (
                       <button
                         key={t.id}
                         onClick={() => {
                           const newTags = isSelected 
                             ? formData.tagIds!.filter(id => id !== t.id)
                             : [...(formData.tagIds || []), t.id];
                           setFormData({...formData, tagIds: newTags});
                         }}
                         className={cn("px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all", isSelected ? t.color + " text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200")}
                       >
                         {isSelected && <Check className="w-3 h-3" />} {t.name}
                       </button>
                     );
                   })}
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">นัดหมายครั้งต่อไป</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input type="date" value={formData.followUpDate || ''} onChange={e => setFormData({...formData, followUpDate: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" />
                    </div>
                 </div>
                 <div>
                    <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">💰 มูลค่าดีล (บาท)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input type="text" value={formData.dealValue ? formData.dealValue.toLocaleString('en-US') : ''} onChange={e => {
                        const raw = e.target.value.replace(/,/g, '');
                        if (raw === '') setFormData({...formData, dealValue: undefined});
                        else if (!isNaN(Number(raw))) setFormData({...formData, dealValue: Number(raw)});
                      }} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none" placeholder="120,000" />
                    </div>
                 </div>
               </div>

               <div>
                  <label className="block text-xs font-semibold text-text-sub mb-1 uppercase">หมายเหตุเพิ่มเติม</label>
                  <textarea value={formData.notes || ''} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none h-24 resize-none" placeholder="บันทึกรายละเอียด..." />
               </div>

               {!isNew && (
                 <div className="pt-6 mt-6 border-t border-red-50 flex justify-center">
                   <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 text-danger hover:bg-danger/10 rounded-xl transition-colors font-semibold text-sm">
                     <Trash2 className="w-4 h-4" /> ลบลีดคนนี้
                   </button>
                 </div>
               )}
             </div>
           )}

           {activeTab === 'activity' && !isNew && existingLead && (
             <ActivityTimeline leadId={existingLead.id} />
           )}

           {activeTab === 'templates' && !isNew && existingLead && (
             <div className="space-y-3 mt-2">
               {templates.map(tpl => (
                 <div key={tpl.id} className="p-4 bg-gray-50 border border-border-pastel rounded-2xl group relative overflow-hidden">
                   <div className="flex justify-between items-center mb-2">
                     <h4 className="font-bold text-text-main text-sm">{tpl.title}</h4>
                     <button onClick={() => copyTemplate(tpl.content)} className="text-xs bg-white text-brand border border-brand-light px-3 py-1 rounded-lg font-semibold hover:bg-brand hover:text-white transition-colors">
                       คัดลอก 📋
                     </button>
                   </div>
                   <p className="text-sm text-text-sub break-words pr-2 line-clamp-3 group-hover:line-clamp-none transition-all">{tpl.content}</p>
                 </div>
               ))}
               <p className="text-xs text-text-sub text-center mt-4">แก้ไข templates ได้ที่เมนูตั้งค่าระบบ</p>
             </div>
           )}
        </div>

        {/* Footer */ }
        <div className="px-6 py-4 bg-white border-t border-border-pastel grid grid-cols-2 gap-3 z-10 w-full">
           <button onClick={onClose} className="py-3 bg-gray-100 rounded-xl font-bold text-text-sub hover:bg-gray-200 transition-colors">
             ยกเลิก
           </button>
           <button onClick={handleSave} className="py-3 bg-gradient-to-r from-brand to-peach text-white rounded-xl font-bold shadow-pastel hover:scale-[1.02] active:scale-[0.98] transition-all">
             บันทึกข้อมูล
           </button>
        </div>
      </div>
    </div>
  );
}
