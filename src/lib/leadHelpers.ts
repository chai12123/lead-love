import { differenceInDays, isToday, startOfDay, isBefore } from 'date-fns';
import { Lead, Activity } from '../types';

export function formatDealValue(value: number | undefined): string {
  if (!value) return '';
  if (value >= 1000000) return `฿${(value / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (value >= 1000) return `฿${(value / 1000).toFixed(0)}K`;
  return `฿${value}`;
}

export function formatDealValueFull(value: number | undefined): string {
  if (!value) return '0 บาท';
  return `${value.toLocaleString()} บาท`;
}

export function getLastContactDays(lead: Lead, activities: Activity[]): number {
  const leadActs = activities.filter(a => a.leadId === lead.id);
  const lastDate = leadActs.length > 0 
    ? new Date(Math.max(...leadActs.map(a => new Date(a.date).getTime())))
    : new Date(lead.createdAt);
  
  return differenceInDays(startOfDay(new Date()), startOfDay(lastDate));
}

export function isFollowUpToday(dateStr: string | undefined): boolean {
  if (!dateStr) return false;
  return isToday(new Date(dateStr));
}

export function isFollowUpOverdue(dateStr: string | undefined): boolean {
  if (!dateStr) return false;
  const date = startOfDay(new Date(dateStr));
  const today = startOfDay(new Date());
  return isBefore(date, today);
}
