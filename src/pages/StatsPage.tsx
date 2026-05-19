import { useData } from '../contexts/DataContext';
import { differenceInDays, isThisWeek, isThisMonth } from 'date-fns';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Trophy, Target, Users, DollarSign } from 'lucide-react';
import { cn } from '../lib/utils';
import { formatDealValueFull } from '../lib/leadHelpers';

export default function StatsPage() {
  const { leads, activities, columns } = useData();

  // 1. Calculate Score
  const hotLeads = leads.filter(l => l.temperature === '🔥').length;
  const apptThisWeek = activities.filter(a => a.type === '📅 นัด' && isThisWeek(new Date(a.date))).length;
  const idleLeads = leads.filter(l => {
    const act = activities.filter(a => a.leadId === l.id);
    const lastActive = act.length > 0 ? new Date(Math.max(...act.map(a => new Date(a.date).getTime()))) : new Date(l.createdAt);
    return differenceInDays(new Date(), lastActive) > 7 && l.columnId !== 'col-5' && l.columnId !== 'col-6';
  }).length;

  let score = Math.round((hotLeads * 10) + (apptThisWeek * 5) - (idleLeads * 3));
  if (score < 0) score = 0;
  if (score > 100) score = 100;

  const scoreMsg = score >= 80 ? "พีคมาก! 🚀" : score >= 50 ? "ไปได้สวย ✨" : "อย่ายอมแพ้ 💪";
  
  // Progress Ring logic
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  // 2. Data for Donut (By Stage)
  const stageData = columns.map(c => ({
    name: c.title,
    value: leads.filter(l => l.columnId === c.id).length,
    color: c.color
  })).filter(d => d.value > 0);

  // 3. Data for Bar (By Source)
  const sources = ['Facebook Ads', 'แนะนำ', 'Walk-in', 'LINE', 'อื่นๆ'];
  const sourceData = sources.map(s => ({
    name: s,
    amount: leads.filter(l => l.source === s).length
  }));

  const closedLeads = leads.filter(l => l.columnId === 'col-5').length;
  const totalLeads = leads.length;
  const winRate = totalLeads === 0 ? 0 : Math.round((closedLeads / totalLeads) * 100);

  const closedThisMonthValue = leads
    .filter(l => l.columnId === 'col-5' && isThisMonth(new Date(l.updatedAt)))
    .reduce((sum, l) => sum + (l.dealValue || 0), 0);

  return (
    <div className="animate-in fade-in duration-300 pb-20">
      <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand to-peach mb-6">
        สถิติภาพรวม
      </h1>

      <div className="bg-gradient-to-r from-emerald-400 to-mint rounded-3xl p-6 md:p-8 text-white shadow-pastel mb-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between">
        <div className="relative z-10 flex flex-col">
          <p className="text-white/90 text-sm md:text-base font-semibold uppercase tracking-wider mb-1 flex items-center gap-2">
             <DollarSign className="w-5 h-5" /> ปิดได้เดือนนี้
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">{formatDealValueFull(closedThisMonthValue)}</h2>
        </div>
        <div className="absolute right-0 -bottom-8 opacity-20">
          <DollarSign className="w-48 h-48" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Health Score Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel flex flex-col items-center justify-center col-span-1 md:col-span-1">
          <h3 className="text-text-sub font-semibold mb-4 text-center">Pipeline Health</h3>
          <div className="relative flex items-center justify-center">
            <svg className="transform -rotate-90 w-40 h-40">
              <circle cx="80" cy="80" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
              <circle cx="80" cy="80" r={radius} stroke="url(#gradient)" strokeWidth="12" fill="transparent"
                strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
                className="transition-all duration-1000 ease-out" />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF6B9D" />
                  <stop offset="100%" stopColor="#7DD8B6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-text-main">{score}</span>
            </div>
          </div>
          <p className="mt-4 font-bold text-brand">{scoreMsg}</p>
        </div>

        {/* Quick Stats Grid */}
        <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel flex flex-col justify-center">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center mb-4">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-text-sub text-sm font-semibold">ลีดทั้งหมด</p>
            <p className="text-3xl font-bold text-text-main">{totalLeads}</p>
          </div>
          
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel flex flex-col justify-center">
            <div className="w-10 h-10 rounded-xl bg-mint/20 text-emerald-600 flex items-center justify-center mb-4">
              <Trophy className="w-5 h-5" />
            </div>
            <p className="text-text-sub text-sm font-semibold">ปิดการขายได้</p>
            <p className="text-3xl font-bold text-text-main">{closedLeads}</p>
          </div>
          
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel flex flex-col justify-center col-span-2">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <p className="text-text-sub text-sm font-semibold">Conversion Rate</p>
            <div className="flex items-end gap-3 mt-1">
              <p className="text-3xl font-bold text-text-main">{winRate}%</p>
              <div className="flex-1 h-3 bg-gray-100 rounded-full mb-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-400 to-peach rounded-full" style={{ width: `${winRate}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel">
          <h3 className="text-text-main font-bold mb-6">ลีดตามสถานะ</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stageData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {stageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {stageData.map(s => (
              <div key={s.name} className="flex items-center gap-1.5 text-xs text-text-sub">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel">
          <h3 className="text-text-main font-bold mb-6">ลีดตามแหล่งที่มา</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#FFE5EC" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8B7B95' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8B7B95' }} />
                <Tooltip cursor={{ fill: '#FFF9F5' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="amount" fill="#FFB088" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
