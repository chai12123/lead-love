# 💝 LeadLove - CRM สำหรับตัวแทนประกันและ MLM

**LeadLove** เป็นแอปพลิเคชัน Single-Page Web App (SPA) แนว CRM (Customer Relationship Management) ที่ออกแบบมาเพื่อยุคสมัยใหม่ เน้นการใช้งานบนมือถือ (Mobile-first) สำหรับตัวแทนประกันชีวิตและนักธุรกิจเครือข่าย (MLM) โดยเฉพาะ นำเสนอในรูปแบบดีไซน์ "Cute Pastel Productivity" ที่ให้ความรู้สึกเป็นมิตร น่าใช้งาน และลดความตึงเครียดในการทำงาน

---

## 🎨 1. UX/UI & Design System (Soft Candy Pastel)

การออกแบบของ LeadLove เน้นความนุ่มนวล สดใส แต่ยังคงความโปร่งสบายตาเพื่อให้ผู้ใช้ (อายุ 25-45 ปี) สามารถใช้งานได้ทั้งวันโดยไม่ล้าสายตา

*   **Color Palette (สีหลัก):**
    *   **Primary (Brand):** Pink Coral `#FF6B9D` (ปุ่มหลัก, เน้นความสำคัญ)
    *   **Secondary:** Peach `#FFB088` (สีรอง, ส่วนเสริม)
    *   **Success:** Mint Green `#7DD8B6` (สถานะสำเร็จ, ปิดการขายได้)
    *   **Warning:** Soft Yellow `#FFD93D` (แจ้งเตือน, Warm Lead)
    *   **Danger:** Coral Red `#FF7B7B` (เลยกำหนด, แจ้งเตือนสำคัญ)
    *   **Background:** Cream White `#FFF9F5` (พื้นหลังหลัก)
    *   **Text & Typography:** Deep Plum `#3D2C5C` (แทนสีดำสนิทเพื่อความนุ่มนวล) และ Mauve Gray `#8B7B95` (สำหรับข้อความรอง)
*   **Typography:** โลโก้และหัวข้อใช้ฟอนต์ตัวหนา (Sarabun หรือ Inter) อ่านง่าย มีลำดับชั้นชัดเจน (Hierarchy)
*   **Visual Cues:** 
    *   ใช้ Emoji สะท้อนสถานะ เช่น 🔥 ร้อน, ☀️ อุ่น, ❄️ เย็น
    *   Avatars สร้างจากตัวอักษรย่อตัวแรกพร้อมรหัสสีสุ่มจากชุดสี Pastel 10 สี
    *   รูปทรงแบบ Rounded Corners (ขอบโค้งมน) ขนาดใหญ่
    *   Soft Shadows เงาฟุ้งสีชมพูอ่อน สร้างมิติแบบลอยตัว

---

## 🚀 2. ฟีเจอร์หลัก (Key Features)

LeadLove ประกอบด้วย 10 ฟังก์ชั่นคอร์ที่ครอบคลุมการทำงานประจำวันของตัวแทน:

### 2.1 Today (หน้าแดชบอร์ดรายวัน)
*   คำกล่าวทักทายอัตโนมัติตามช่วงเวลา (เช้า/บ่าย/เย็น)
*   สรุป **"คลิกเดียวถึง"** แบ่งเป็น:
    *   🔔 **ต้อง Follow Up วันนี้** (ลีดที่ตั้งวันที่ระบุไว้เป็นวันนี้)
    *   📅 **นัดหมายวันนี้** (กิจกรรมประเภทนัดหมายที่ตรงกับวันนี้)
    *   ❄️ **ลีดเย็นเกิน 7 วัน** (ลีดที่ไม่มี Activity ใดๆ เกิน 7 วันเพื่อป้องกันการหลุดลอย)

### 2.2 Kanban Board (ระบบลากวางการ์ด)
*   บอร์ดติดตามลูกค้า 6 ขั้นตอน: `🆕 ลีดใหม่` -> `📞 ติดต่อแล้ว` -> `💬 กำลังคุย` -> `📅 นัดแล้ว` -> `✅ ปิดได้` -> `❌ ปิดไม่ได้`
*   รองรับ Drag-and-drop ระหว่างคอลัมน์ (ใช้ `@dnd-kit/core`)
*   มือถือสามารถ Swipe เลื่อนดูคอลัมน์ พร้อมตัวนับจำนวน Lead

### 2.3 Lead Card & Details
*   การ์ดข้อมูลแสดงผลกระชับ (Avatar, ชื่อ, เบอร์โทร, Tag, สินค้าที่สนใจ, อุณหภูมิ)
*   เมื่อคลิกจะเปิดเป็น **Bottom Sheet** ข้อมูลเจาะลึก: ชื่อ, เบอร์โทร, LINE ID, อายุ, แหล่งที่มา, ระดับความสนใจ, สินค้า/กรมธรรม์, และหมายเหตุ

### 2.4 Activity Log & Timeline
*   การบันทึกประวัติลีดแต่ละราย (📞 โทร, 💬 แชท LINE, 📧 อีเมล, 📅 นัด, 📝 บันทึก)
*   แสดงผลในรูปแบบ Vertical Timeline มีจุดเชื่อมและสีแยกประเภทชัดเจน

### 2.5 Tag & Products System
*   **Tags:** ระบบป้ายกำกับ Multi-select พร้อมป้ายแบบ System (🔥 Hot, ☀️ Warm, ❄️ Cold) สร้างเองได้
*   **Products:** ระบุชนิดกรมธรรม์หรือสินค้าที่กำลังคุยได้ เพื่อให้จำแนกความต้องการได้รวดเร็ว (แสดงในรูปแบบ Badge สี Indigo บน Lead Card)

### 2.6 Calendar View
*   ปฏิทินรายเดือนภาษาไทย พร้อมจุดสี (Dot indicator) แจ้งเตือนวันที่มีนัดหมายหรือกำหนด Follow up
*   คลิกที่วันที่เพื่อดูรายการลีดด้านล่างทันที

### 2.7 Stats & Dashboard (Pipeline Health Score)
*   **Health Score:** สมการคำนวณความแข็งแรงของพอร์ตลูกค้า `(Hot*10) + (นัดสัปดาห์นี้*5) - (ลีดเย็น*3)` แสดงเป็น Progress Ring
*   **Analytics:** กราฟวงกลม (Donut Chart) สรุปสถานะลีด และกราฟแท่ง (Bar Chart) สรุปแหล่งที่มา (ใช้ `recharts`)
*   Win Rate & Total Leads แทรคประสิทธิภาพรายเดือน/รวม

### 2.8 Backup, Restore & Export CSV
*   เพื่อความเป็นส่วนตัวและทำงานผ่าน LocalStorage ระบบจึงมีฟังก์ชัน Backup เป็น `JSON` ออกมาเก็บไว้
*   สามารถ Restore กู้คืนได้ทันที
*   เชื่อมโยงกับ Excel ด้วยการ Export ลีดเป็นไฟล์ `CSV` และรอบรับการ Import `CSV` สำหรับรายชื่อลูกค้าใหม่

### 2.9 Message Templates
*   ข้อความอัตโนมัติสำหรับ LINE หรือ SMS เช่น ทักทาย, ตามนัด, ขออนุญาตเข้าพบ
*   รองรับ Smart Placeholder `{ชื่อ}` และ `{วันนัด}` เพื่อแทนที่ด้วยชื่อลีดจริงๆ จากนั้นแค่กดปุ่ม "📋 คัดลอก" และวางในแอปแชท

### 2.10 Quick Actions (Tap-to-call / LINE)
*   แตะปุ่ม "โทร" จะเปิดแอปโทรศัพท์ (`tel:`) ยิงตรงเบอร์ลูกค้า พร้อม Toast แจ้งเตือนบันทึกและระบบบันทึก Activity Log (ประเภทการโทร) อัตโนมัติ
*   แตะ "LINE" จะสลับเข้าแอปพลิเคชัน LINE ไปยัง ID ของเป้าหมายทันที

---

## 🛠 3. Tech Stack & Architecture

*   **Framework:** React 18
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (Utility-first) + CSS Variables (สำหรับ Theme ท้องถิ่นใน `index.css`)
*   **State & Storage:** React Context API (`DataContext`) + ผูกกับ `localStorage` (Offline-first / No Backend)
*   **Drag & Drop:** `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`
*   **Charts & Visuals:** `recharts`
*   **Date Formatting:** `date-fns` (พร้อม `th` locale สำหรับภาษาไทย)
*   **Icons:** `lucide-react`
*   **Animation:** `motion/react` (Framer Motion สำหรับ Transition & Micro-interactions)

---

## 📂 4. โครงสร้าง Data Model (Types)

เพื่อให้การเก็บข้อมูลลง `localStorage` ทำงานได้อย่างบูรณาการ:

1.  **Lead (ข้อมูลลูกค้า):** เก็บ ID, ข้อมูลส่วนตัวติดต่อ, `columnId` (สถานะการขาย), `temperature`, `tagIds` (Array), `productId`, รูปแบบสี Avatar และ Timestamps
2.  **Activity (ประวัติการติดต่อ):** ผูกด้วย `leadId`, แจกแจง `type` (การโทร/แชท/นัดหมาย/บันทึก), เวลาที่เกิด, และข้อความย่อย
3.  **Column (ขั้นตอนการขาย):** ปกติมี 6 ขั้นตาม Default เก็บ id, สี, และความสำคัญ (order)
4.  **Tag / Product:** ชุดข้อมูลอ้างอิงที่มี id, เนื้อหาข้อความ และรหัสสี
5.  **Template (ข้อความ):** เก็บเนื้อหา Master สำหรับทำตัวแปรสลับแทนคำ (Placeholder)

---

## 📱 5. การทำงานบนอุปกรณ์ต่างๆ (Responsive Design)

ระบบยึดระเบียบ **Mobile-First**:
*   **แผงเมนู (Navigation):** 
    *   **Mobile (< 768px):** กลายเป็น Bottom Tab Bar ที่ขอบจอด้านล่าง
    *   **Desktop (>= 768px):** แผง Sidebar ด้านซ้ายติดฟิกซ์ พร้อมปุ่ม Settings สบายตา
*   **บัตรหน้าจอ (Kanban):**
    *   **Mobile:** เลื่อนแนวนอน (Horizontal Scroll แบบ Snap) ทีละ 1 คอลัมน์
    *   **Desktop:** ขยายความกว้างเต็มจอและแสดงทุกคอลัมน์เรียงกัน
*   **Dialog / Sheet:** นำเสนอรูปแบบ Bottom Sheet ทับเต็มหน้าจอบนมือถือ ส่วนบน Desktop จะแสดงแบบ Modal กลางหน้าจอ

---

## 💡 6. โฟลว์การใช้งานเบื้องต้น (Onboarding)

เมื่อโหลดแอพครั้งแรก จะตรวจเช็คจาก `localStorage` ว่าเคย Onboard ไปแล้วหรือไม่:
1.  **Welcome Screen:** สไลด์โชว์ 3 แผ่น นำเสนอความคุ้มค่าและดีไซน์
2.  **Option:** ผู้ใช้สามารถกด "ใส่ลีดตัวอย่าง 5 คน" ระบบจะทำการ Seed mock-data ทันทีเพื่อให้แสดงผลกราฟ หน้า Timeline และ Kanban ให้ดูมีมิติ
3.  **Ready:** กดเริ่มและพาเข้าหน้าแดชบอร์ดรายวันเป็นอันดับแรก

*(หมายเหตุ: เอกสารฉบับนี้ใช้สำหรับทีมพัฒนาและทำความเข้าใจภาพรวมการวางระบบของ LeadLove ทั้งหมด)*
