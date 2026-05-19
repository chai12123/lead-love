import React, { createContext, useContext, useEffect, useState } from 'react';
import { Activity, AppSettings, Column, Lead, Tag, Template, Product } from '../types';
import { generateId, getRandomPastelColor } from '../lib/utils';
import { format } from 'date-fns';

interface DataContextType {
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  leads: Lead[];
  addLead: (l: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'avatarColor'>) => void;
  updateLead: (id: string, l: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  columns: Column[];
  updateColumn: (id: string, col: Partial<Column>) => void;
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>;
  tags: Tag[];
  addTag: (t: Omit<Tag, 'id'>) => void;
  deleteTag: (id: string) => void;
  activities: Activity[];
  addActivity: (a: Omit<Activity, 'id'>) => void;
  templates: Template[];
  addTemplate: (t: Omit<Template, 'id'>) => void;
  updateTemplate: (id: string, t: Partial<Template>) => void;
  deleteTemplate: (id: string) => void;
  products: Product[];
  addProduct: (p: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, p: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  seedSampleData: () => void;
  resetData: () => void;
  importData: (jsonData: string) => boolean;
  exportData: () => string;
}

const DEFAULT_SETTINGS: AppSettings = { isOnboarded: false };
const DEFAULT_COLUMNS: Column[] = [
  { id: 'col-1', title: '🆕 ลีดใหม่', color: '#FF6B9D', order: 0 },
  { id: 'col-2', title: '📞 ติดต่อแล้ว', color: '#FFB088', order: 1 },
  { id: 'col-3', title: '💬 กำลังคุย', color: '#FFD93D', order: 2 },
  { id: 'col-4', title: '📅 นัดแล้ว', color: '#7DC8F7', order: 3 },
  { id: 'col-5', title: '✅ ปิดได้', color: '#7DD8B6', order: 4 },
  { id: 'col-6', title: '❌ ปิดไม่ได้', color: '#FF7B7B', order: 5 },
];
const DEFAULT_TAGS: Tag[] = [
  { id: 'tag-hot', name: '🔥 Hot', color: 'bg-[#FF4D8D]', isSystem: true },
  { id: 'tag-warm', name: '☀️ Warm', color: 'bg-[#FFD93D]', isSystem: true },
  { id: 'tag-cold', name: '❄️ Cold', color: 'bg-[#7DC8F7]', isSystem: true },
  { id: 'tag-vip', name: 'VIP', color: 'bg-[#A682FF]', isSystem: false },
];
const DEFAULT_TEMPLATES: Template[] = [
  { id: 'tpl-1', title: 'ทักครั้งแรก', content: 'สวัสดีค่ะคุณ {ชื่อ} ได้รับข้อมูลที่ติดต่อเข้ามานะคะ สนใจสอบถามเพิ่มเติมด้านไหนคะ?' },
  { id: 'tpl-2', title: 'ตามนัด', content: 'สวัสดีค่ะคุณ {ชื่อ} พรุ่งนี้เรามีนัดกันวันที่ {วันนัด} นะคะ สะดวกเวลาเดิมไหมคะ?' },
  { id: 'tpl-3', title: 'ขอบคุณ', content: 'ขอบคุณคุณ {ชื่อ} มากๆ นะคะที่ไว้วางใจให้เราดูแล ยินดีให้คำปรึกษาเสมอค่ะ' },
  { id: 'tpl-4', title: 'ส่งโบรชัวร์', content: 'ส่งรายละเอียดเพิ่มเติมให้ทางนี้นะคะคุณ {ชื่อ} หากมีข้อสงสัยสอบถามได้เลยค่ะ' },
  { id: 'tpl-5', title: 'อวยพรวันเกิด', content: 'สุขสันต์วันเกิดค่ะคุณ {ชื่อ} ขอให้มีความสุขมากๆ สุขภาพแข็งแรงนะคะ 🎂🎉' },
  { id: 'tpl-6', title: 'ขออนุญาตเข้าพบ', content: 'สวัสดีค่ะคุณ {ชื่อ} ไม่ทราบว่าสัปดาห์หน้าสะดวกให้เข้าไปอัปเดตข้อมูลสัก 15 นาทีไหมคะ?' },
];
const DEFAULT_PRODUCTS: Product[] = [
  { id: 'prod-1', name: 'ประกันสุขภาพเหมาจ่าย' },
  { id: 'prod-2', name: 'ประกันออมทรัพย์' },
  { id: 'prod-3', name: 'ประกันโรคร้ายแรง' },
  { id: 'prod-4', name: 'ประกันบำนาญ' },
  { id: 'prod-5', name: 'Unit Linked' },
];

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettingsState] = useState<AppSettings>(() => {
    const s = localStorage.getItem('leadlove_settings');
    return s ? JSON.parse(s) : DEFAULT_SETTINGS;
  });
  const [leads, setLeadsState] = useState<Lead[]>(() => {
    const s = localStorage.getItem('leadlove_leads');
    if (s) {
      const parsed = JSON.parse(s);
      return parsed.map((l: any) => ({
        ...l,
        email: l.email !== undefined ? l.email : undefined,
        occupation: l.occupation !== undefined ? l.occupation : undefined,
        dealValue: l.dealValue !== undefined ? l.dealValue : undefined,
        followUpDate: l.followUpDate !== undefined ? l.followUpDate : undefined,
      }));
    }
    return [];
  });
  const [columns, setColumnsState] = useState<Column[]>(() => {
    const s = localStorage.getItem('leadlove_columns');
    return s ? JSON.parse(s) : DEFAULT_COLUMNS;
  });
  const [tags, setTagsState] = useState<Tag[]>(() => {
    const s = localStorage.getItem('leadlove_tags');
    return s ? JSON.parse(s) : DEFAULT_TAGS;
  });
  const [activities, setActivitiesState] = useState<Activity[]>(() => {
    const s = localStorage.getItem('leadlove_activities');
    return s ? JSON.parse(s) : [];
  });
  const [templates, setTemplatesState] = useState<Template[]>(() => {
    const s = localStorage.getItem('leadlove_templates');
    return s ? JSON.parse(s) : DEFAULT_TEMPLATES;
  });
  const [products, setProductsState] = useState<Product[]>(() => {
    const s = localStorage.getItem('leadlove_products');
    return s ? JSON.parse(s) : DEFAULT_PRODUCTS;
  });

  // Persist effects
  useEffect(() => localStorage.setItem('leadlove_settings', JSON.stringify(settings)), [settings]);
  useEffect(() => localStorage.setItem('leadlove_leads', JSON.stringify(leads)), [leads]);
  useEffect(() => localStorage.setItem('leadlove_columns', JSON.stringify(columns)), [columns]);
  useEffect(() => localStorage.setItem('leadlove_tags', JSON.stringify(tags)), [tags]);
  useEffect(() => localStorage.setItem('leadlove_activities', JSON.stringify(activities)), [activities]);
  useEffect(() => localStorage.setItem('leadlove_templates', JSON.stringify(templates)), [templates]);
  useEffect(() => localStorage.setItem('leadlove_products', JSON.stringify(products)), [products]);

  // Actions
  const setSettings = (s: AppSettings) => setSettingsState(s);
  
  const addLead = (l: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'avatarColor'>) => {
    const newLead: Lead = {
      ...l,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      avatarColor: getRandomPastelColor()
    };
    setLeadsState(prev => [...prev, newLead]);
  };
  
  const updateLead = (id: string, l: Partial<Lead>) => {
    setLeadsState(prev => prev.map(lead => lead.id === id ? { ...lead, ...l, updatedAt: new Date().toISOString() } : lead));
  };
  
  const deleteLead = (id: string) => {
    setLeadsState(prev => prev.filter(l => l.id !== id));
    setActivitiesState(prev => prev.filter(a => a.leadId !== id)); // Cascading delete
  };

  const updateColumn = (id: string, col: Partial<Column>) => {
    setColumnsState(prev => prev.map(c => c.id === id ? { ...c, ...col } : c));
  };
  const setColumns = setColumnsState;

  const addTag = (t: Omit<Tag, 'id'>) => {
    setTagsState(prev => [...prev, { ...t, id: generateId() }]);
  };
  
  const deleteTag = (id: string) => {
    setTagsState(prev => prev.filter(t => t.id !== id));
    setLeadsState(prev => prev.map(l => ({ ...l, tagIds: l.tagIds.filter(tid => tid !== id) })));
  };

  const addActivity = (a: Omit<Activity, 'id'>) => {
    setActivitiesState(prev => [{ ...a, id: generateId() }, ...prev]);
  };

  const addTemplate = (t: Omit<Template, 'id'>) => {
    setTemplatesState(prev => [...prev, { ...t, id: generateId() }]);
  };

  const updateTemplate = (id: string, t: Partial<Template>) => {
    setTemplatesState(prev => prev.map(temp => temp.id === id ? { ...temp, ...t } : temp));
  };

  const deleteTemplate = (id: string) => {
    setTemplatesState(prev => prev.filter(t => t.id !== id));
  };

  const addProduct = (p: Omit<Product, 'id'>) => {
    setProductsState(prev => [...prev, { ...p, id: generateId() }]);
  };

  const updateProduct = (id: string, p: Partial<Product>) => {
    setProductsState(prev => prev.map(prod => prod.id === id ? { ...prod, ...p } : prod));
  };

  const deleteProduct = (id: string) => {
    setProductsState(prev => prev.filter(p => p.id !== id));
  };

  const seedSampleData = () => {
    const l1 = generateId(); // Hot, High Value
    const l2 = generateId(); // Appointment today
    const l3 = generateId(); // Follow up today
    const l4 = generateId(); // Overdue follow up
    const l5 = generateId(); // Stale lead (cold)
    const l6 = generateId(); // Closed this month
    const l7 = generateId(); // Just created

    const todayStr = new Date().toISOString().split('T')[0];
    const pastStr = new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0];
    const staleISO = new Date(Date.now() - 10 * 86400000).toISOString();
    const todayISO = new Date().toISOString();
    
    setLeadsState([
      { id: l1, name: 'คุณแม่สายเปย์', phone: '0812345678', email: 'mom123@gmail.com', occupation: 'เจ้าของกิจการ', lineId: 'mom123', source: 'Facebook Ads', notes: 'สนใจแผนประกันการศึกษาลูก ทุนสูง', columnId: 'col-1', temperature: '🔥', tagIds: ['tag-hot', 'tag-vip'], productId: 'prod-2', dealValue: 500000, createdAt: todayISO, updatedAt: todayISO, avatarColor: 'bg-[#FF9CEE]' },
      { id: l2, name: 'พี่สมชาย', phone: '0898765432', occupation: 'พนักงานเอกชน', source: 'แนะนำ', notes: 'เพื่อนคุณเอ แนะนำมา นัดหมายวันนี้เวลา 14.00 น.', columnId: 'col-4', temperature: '☀️', tagIds: ['tag-warm'], productId: 'prod-4', dealValue: 120000, createdAt: todayISO, updatedAt: todayISO, avatarColor: 'bg-[#7DC8F7]' },
      { id: l3, name: 'น้องน้ำใส', phone: '0823456789', email: 'namsai@yahoo.com', source: 'Walk-in', notes: 'เพิ่งเริ่มทำงาน อยากเก็บเงิน เริ่มคุยแล้วต้องตามต่อ', columnId: 'col-3', temperature: '☀️', tagIds: ['tag-vip'], productId: 'prod-1', dealValue: 50000, createdAt: todayISO, updatedAt: todayISO, followUpDate: todayStr, avatarColor: 'bg-[#98FF98]' }, 
      { id: l4, name: 'เฮียหมู', phone: '0845556677', occupation: 'ค้าขาย', source: 'LINE', notes: 'ทักมาถามเรื่องประกันสุขภาพ แล้วเงียบไป', columnId: 'col-2', temperature: '❄️', tagIds: ['tag-cold'], productId: 'prod-1', dealValue: 35000, createdAt: staleISO, updatedAt: staleISO, followUpDate: pastStr, avatarColor: 'bg-[#A682FF]' },
      { id: l5, name: 'คุณเอก', phone: '0865554444', source: 'LINE', notes: 'ส่งใบเสนอราคาแล้วลูกค้าบอกขอคิดดูก่อน', columnId: 'col-3', temperature: '❄️', tagIds: ['tag-cold'], productId: 'prod-3', dealValue: 200000, createdAt: staleISO, updatedAt: staleISO, avatarColor: 'bg-[#FFB088]' },
      { id: l6, name: 'เจ๊ณี', phone: '0841122334', occupation: 'ข้าราชการ', source: 'แนะนำ', notes: 'ซื้อแผนครอบครัว', columnId: 'col-5', temperature: '🔥', tagIds: ['tag-hot', 'tag-vip'], productId: 'prod-1', dealValue: 1200000, createdAt: staleISO, updatedAt: todayISO, avatarColor: 'bg-[#FFD93D]' },
      { id: l7, name: 'คุณพิม', phone: '0612349876', source: 'Facebook Ads', notes: 'ลีดเพิ่งเด้ง', columnId: 'col-1', temperature: '☀️', tagIds: [], productId: 'prod-5', dealValue: 80000, createdAt: todayISO, updatedAt: todayISO, avatarColor: 'bg-[#FF7B7B]' }
    ]);
    
    setActivitiesState([
      { id: generateId(), leadId: l2, type: '📅 นัด', date: todayISO, notes: 'นัดคุยเรื่องแบบประกันบำนาญที่ร้านกาแฟ' },
      { id: generateId(), leadId: l3, type: '📝 บันทึก', date: todayISO, notes: 'โทรคุยครั้งแรก สนใจมาก' },
      { id: generateId(), leadId: l5, type: '📞 โทร', date: staleISO, notes: 'ลูกค้าขอคิดดูก่อน 1 สัปดาห์' },
      { id: generateId(), leadId: l6, type: '📝 บันทึก', date: todayISO, notes: 'ปิดการขายเรียบร้อย โอนเงินแล้ว' }
    ]);
    
    setSettingsState({ isOnboarded: true });
    setColumnsState(DEFAULT_COLUMNS);
    setTagsState(DEFAULT_TAGS);
    setTemplatesState(DEFAULT_TEMPLATES);
    setProductsState(DEFAULT_PRODUCTS);
  };

  const resetData = () => {
    localStorage.clear();
    setSettingsState(DEFAULT_SETTINGS);
    setLeadsState([]);
    setColumnsState(DEFAULT_COLUMNS);
    setTagsState(DEFAULT_TAGS);
    setActivitiesState([]);
    setTemplatesState(DEFAULT_TEMPLATES);
    setProductsState(DEFAULT_PRODUCTS);
  };

  const exportData = () => {
    const data = { settings, leads, columns, tags, activities, templates, products };
    return JSON.stringify(data, null, 2);
  };

  const importData = (jsonData: string) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.settings) setSettingsState(data.settings);
      if (data.leads) setLeadsState(data.leads);
      if (data.columns) setColumnsState(data.columns);
      if (data.tags) setTagsState(data.tags);
      if (data.activities) setActivitiesState(data.activities);
      if (data.templates) setTemplatesState(data.templates);
      if (data.products) setProductsState(data.products);
      return true;
    } catch (e) {
      console.error("Failed to parse JSON");
      return false;
    }
  };

  return (
    <DataContext.Provider value={{
      settings, setSettings, leads, addLead, updateLead, deleteLead,
      columns, setColumns, updateColumn, tags, addTag, deleteTag, activities,
      addActivity, templates, addTemplate, updateTemplate, deleteTemplate,
      products, addProduct, updateProduct, deleteProduct,
      seedSampleData, resetData, importData, exportData
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
