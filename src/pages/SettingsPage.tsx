import { useState, useRef } from 'react';
import { useData } from '../contexts/DataContext';
import { Download, Upload, FileJson, FileSpreadsheet, Trash2, Package } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { Lead } from '../types';

export default function SettingsPage() {
  const { exportData, importData, resetData, leads, addLead, columns, tags, templates, products, addProduct, deleteProduct } = useData();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const csvInputRef = useRef<HTMLInputElement>(null);

  const [newProductName, setNewProductName] = useState('');

  const handleAddProduct = () => {
    if (!newProductName.trim()) return;
    addProduct({ name: newProductName.trim() });
    setNewProductName('');
    toast('เพิ่มสินค้า/กรมธรรม์แล้ว', 'success');
  };

  const handleExportJson = () => {
    const dataStr = exportData();
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `leadlove-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    toast('ดาวน์โหลดไฟล์ Backup แล้ว');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const success = importData(event.target?.result as string);
      if (success) toast('กู้คืนข้อมูลสำเร็จ', 'success');
      else toast('ไฟล์ไม่ถูกต้อง', 'error');
    };
    reader.readAsText(file);
  };

  const handleExportCsv = () => {
    const headers = ['ชื่อ', 'เบอร์โทร', 'LINE ID', 'แหล่งที่มา', 'สถานะ', 'Tags', 'วันที่สร้าง'];
    const csvContent = [
      headers.join(','),
      ...leads.map(l => [
        `"${l.name}"`,
        `"${l.phone}"`,
        `"${l.lineId || ''}"`,
        `"${l.source}"`,
        `"${columns.find(c => c.id === l.columnId)?.title || ''}"`,
        `"${l.tagIds.join(';')}"`,
        `"${new Date(l.createdAt).toLocaleDateString('th-TH')}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `leadlove-export-${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast('Export CSV เรียบร้อยแล้ว');
  };

  const handleImportCsv = (e: React.ChangeEvent<HTMLInputElement>) => {
     // Simplified CSV import
     const file = e.target.files?.[0];
     if (!file) return;
     const reader = new FileReader();
     reader.onload = (event) => {
       const text = event.target?.result as string;
       const lines = text.split('\n');
       if (lines.length > 1) {
         let imported = 0;
         for (let i = 1; i < lines.length; i++) {
           const row = lines[i].split(',').map(s => s.replace(/"/g, '').trim());
           if (row.length >= 2 && row[0]) {
             addLead({
               name: row[0],
               phone: row[1],
               lineId: row[2] || '',
               source: 'อื่นๆ',
               temperature: '',
               notes: '',
               columnId: columns[0].id,
               tagIds: []
             });
             imported++;
           }
         }
         toast(`Import สำเร็จ ${imported} รายการ`, 'success');
       }
     };
     reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm('คุณแน่ใจหรือไม่? ข้อมูลทั้งหมดจะถูกลบและไม่สามารถกู้คืนได้')) {
      resetData();
      toast('ระบบถูกรีเซ็ตแล้ว', 'info');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <div className="animate-in fade-in duration-300 pb-20 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand to-peach mb-6">
        ตั้งค่าระบบ
      </h1>

      <div className="space-y-6">
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel">
          <h2 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
            <FileJson className="w-5 h-5 text-brand" /> สำรอง & กู้คืนข้อมูล (JSON)
          </h2>
          <p className="text-sm text-text-sub mb-4">ดาวน์โหลดข้อมูลทั้งหมดเก็บไว้ หรือนำข้อมูลเก่ากลับมาใช้</p>
          <div className="flex gap-4">
            <button onClick={handleExportJson} className="flex-1 flex items-center justify-center gap-2 py-3 bg-brand/10 text-brand rounded-2xl font-bold hover:bg-brand/20 transition-colors">
              <Download className="w-5 h-5" /> Backup Data
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-border-pastel text-text-main rounded-2xl font-bold hover:bg-gray-50 transition-colors">
              <Upload className="w-5 h-5 text-brand" /> Restore Data
            </button>
            <input type="file" ref={fileInputRef} onChange={handleImportJson} accept=".json" className="hidden" />
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel">
          <h2 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-mint" /> นำเข้า & ส่งออกตาราง (CSV)
          </h2>
          <p className="text-sm text-text-sub mb-4">Export ลีดทั้งหมดไปเปิดใน Excel หรือเพิ่มลีดใหม่จากไฟล์ CSV (คอลัมน์แรกคือชื่อ, คอลัมน์สองคือเบอร์โทร)</p>
          <div className="flex gap-4">
            <button onClick={handleExportCsv} className="flex-1 flex items-center justify-center gap-2 py-3 bg-mint/10 text-emerald-700 rounded-2xl font-bold hover:bg-mint/20 transition-colors">
              <Download className="w-5 h-5" /> Export Excel
            </button>
            <button onClick={() => csvInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-border-pastel text-text-main rounded-2xl font-bold hover:bg-gray-50 transition-colors">
              <Upload className="w-5 h-5 text-emerald-700" /> Import CSV
            </button>
            <input type="file" ref={csvInputRef} onChange={handleImportCsv} accept=".csv" className="hidden" />
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel">
          <h2 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
            แท็กและข้อความ (Tags & Templates)
          </h2>
          <p className="text-sm text-text-sub mb-4">ข้อมูลแท็กและข้อความด่วนสำหรับใช้งาน</p>
          <div className="space-y-4">
            <div>
               <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">แท็กที่มีในระบบ</h3>
               <div className="flex flex-wrap gap-2">
                 {tags.map(t => (
                   <span key={t.id} className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${t.color}`}>
                     {t.name}
                   </span>
                 ))}
               </div>
            </div>
            <div>
               <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">ข้อความด่วน ({templates.length})</h3>
               <div className="text-sm text-text-sub">
                 {templates.slice(0, 3).map(t => (
                   <div key={t.id} className="border-b border-gray-100 py-1 truncate">{t.title}: {t.content}</div>
                 ))}
                 {templates.length > 3 && <div className="py-1 text-brand">+ ทรงข้อความอื่นๆ อีก {templates.length - 3} รายการ</div>}
               </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-sm border border-border-pastel">
          <h2 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-500" /> สินค้าและบริการ (Products)
          </h2>
          <p className="text-sm text-text-sub mb-4">รายการสินค้า กรมธรรม์ หรือบริการที่ให้ลูกค้าเลือก</p>
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newProductName} 
                  onChange={e => setNewProductName(e.target.value)} 
                  placeholder="เช่น ประกันสุขภาพเหมาจ่าย 5 ล้าน..." 
                  className="flex-1 px-4 py-2.5 bg-gray-50 border border-border-pastel rounded-xl focus:ring-2 focus:ring-brand-light outline-none"
                  onKeyDown={e => e.key === 'Enter' && handleAddProduct()}
                />
                <button onClick={handleAddProduct} className="px-6 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-bold hover:bg-indigo-100 transition-colors">
                  เพิ่ม
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                {products.map(p => (
                  <div key={p.id} className="flex items-center justify-between px-4 py-2 border border-gray-100 rounded-xl">
                    <span className="text-sm font-medium">{p.name}</span>
                    <button onClick={() => deleteProduct(p.id)} className="text-gray-400 hover:text-danger p-1">
                       <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {products.length === 0 && <p className="text-sm text-text-sub">ยังไม่มีสินค้าในระบบ</p>}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-red-50 rounded-3xl p-6 shadow-sm border border-red-100">
          <h2 className="text-lg font-bold text-danger mb-4 flex items-center gap-2">
            <Trash2 className="w-5 h-5" /> ล้างข้อมูลทั้งหมด
          </h2>
          <p className="text-sm text-red-600/80 mb-4">
            รีเซ็ตแอปพลิเคชันกลับเหมือนเปิดครั้งแรก ลบข้อมูลลีด ประวัติ และการตั้งค่าทั้งหมด แนะนำให้ Backup ก่อนทำรายการนี้
          </p>
          <button onClick={handleReset} className="w-full py-3 bg-white text-danger border-2 border-red-200 rounded-2xl font-bold hover:bg-red-100 transition-colors">
            รีเซ็ตแอปพลิเคชัน
          </button>
        </section>
      </div>
    </div>
  );
}
