import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { HeartHandshake, ArrowRight, Sparkles, MoveRight, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function OnboardingPage({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const { seedSampleData, setSettings } = useData();

  const slides = [
    {
      icon: HeartHandshake,
      title: "สวัสดี! 💝",
      desc: "ยินดีต้อนรับสู่ LeadLove\nCRM สุดน่ารักสำหรับตัวแทนคนเก่ง",
      color: "text-brand",
      bg: "bg-brand/10"
    },
    {
      icon: MoveRight,
      title: "จัดการ Lead ง่ายๆ ✨",
      desc: "ติดตามสถานะลูกค้าแค่ลากการ์ด\nเปลี่ยนทุกการขายให้เป็นเรื่องสนุก",
      color: "text-peach",
      bg: "bg-peach/10"
    },
    {
      icon: Sparkles,
      title: "พร้อมแล้ว! 🚀",
      desc: "มาเริ่มจัดระเบียบและเพิ่มยอดขาย\nให้พุ่งกระฉูดกันเถอะ",
      color: "text-mint",
      bg: "bg-mint/10"
    }
  ];

  const CurrentIcon = slides[step].icon;

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(s => s + 1);
    }
  };

  const handleStart = (withSample: boolean) => {
    if (withSample) {
      seedSampleData();
    } else {
      setSettings({ isOnboarded: true });
    }
    onComplete();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden bg-bg-cream">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-10 w-40 h-40 bg-brand-light/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 -right-10 w-60 h-60 bg-peach/20 rounded-full blur-3xl" />

      <div className="w-full max-w-sm flex flex-col items-center z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className={cn("w-32 h-32 rounded-full mb-8 flex items-center justify-center shadow-pastel", slides[step].bg)}>
              <CurrentIcon className={cn("w-16 h-16", slides[step].color)} strokeWidth={1.5} />
            </div>
            
            <h1 className="text-3xl font-bold mb-4 text-text-main">{slides[step].title}</h1>
            <p className="text-lg text-text-sub whitespace-pre-line leading-relaxed">
              {slides[step].desc}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex gap-2 mt-12 mb-10">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                step === i ? "w-8 bg-brand" : "w-2.5 bg-brand-light/40"
              )} 
            />
          ))}
        </div>

        {/* Buttons */}
        <div className="w-full space-y-3">
          {step < slides.length - 1 ? (
            <button 
              onClick={handleNext}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand to-peach text-white font-bold text-lg shadow-pastel hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              ถัดไป <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex flex-col gap-3"
            >
              <button 
                onClick={() => handleStart(false)}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand to-peach text-white font-bold text-lg shadow-pastel hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                เริ่มใช้งานหน้าเปล่า
              </button>
              <button 
                onClick={() => handleStart(true)}
                className="w-full py-3.5 rounded-2xl bg-white text-text-main border-2 border-border-pastel font-bold text-md hover:bg-gray-50 flex items-center justify-center gap-2 transition-all hover:border-brand-light"
              >
                <Users className="w-5 h-5 text-brand" /> ใส่ลีดตัวอย่าง 5 คน
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
