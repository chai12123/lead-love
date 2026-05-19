export type LeadTemperature = '🔥' | '☀️' | '❄️' | '';
export type LeadSource = 'Facebook Ads' | 'แนะนำ' | 'Walk-in' | 'LINE' | 'อื่นๆ';
export type ActivityType = '📞 โทร' | '💬 แชท LINE' | '📧 อีเมล' | '📅 นัด' | '📝 บันทึก';

export interface Tag {
  id: string;
  name: string;
  color: string;
  isSystem?: boolean;
}

export interface Activity {
  id: string;
  leadId: string;
  type: ActivityType;
  date: string;
  notes: string;
}

export interface Product {
  id: string;
  name: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  lineId?: string;
  email?: string;
  age?: number;
  job?: string;
  occupation?: string;
  source: LeadSource;
  notes: string;
  columnId: string;
  temperature: LeadTemperature;
  tagIds: string[];
  productId?: string;
  createdAt: string;
  updatedAt: string;
  followUpDate?: string;
  dealValue?: number;
  avatarColor: string;
}

export interface Column {
  id: string;
  title: string;
  color: string;
  order: number;
}

export interface Template {
  id: string;
  title: string;
  content: string;
}

export interface AppSettings {
  isOnboarded: boolean;
}
