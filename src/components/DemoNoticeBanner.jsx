import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function DemoNoticeBanner() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#023B2B] text-[#E8D49A] border-b border-[#D6AD50]/30 text-xs sm:text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center justify-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#D6AD50] shrink-0" />
          <span>
            {t(
              'এই ওয়েবসাইটটি একটি প্রিভিউ ডেমো। প্রকৃত ভর্তি, পেমেন্ট ও অন্যান্য সুবিধা চূড়ান্ত ওয়েবসাইট চালু হওয়ার পর সক্রিয় করা হবে।',
              'This website is a preview demo. Real admission, payment, and other features will be activated after the final website launch.'
            )}
          </span>
        </div>
        <span className="font-en text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#D6AD50]/15 text-[#D6AD50] border border-[#D6AD50]/40 shrink-0">
          DEMO WEBSITE — POWERED BY TECH SOLUTION
        </span>
      </div>
    </div>
  );
}
