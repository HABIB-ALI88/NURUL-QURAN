import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function TermsPage() {
  const { t } = useLanguage();

  return (
    <div className="py-12 lg:py-16 bg-[#F8F5E9] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-10 rounded-2xl border border-[#D6AD50]/40 shadow-sm space-y-5">
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
          {t('ডেমো শর্তাবলী — ক্লায়েন্ট অনুমোদনের অপেক্ষায়', 'Demo Terms — Pending Client Approval')}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#023B2B]">
          {t('শর্তাবলী (Terms & Conditions)', 'Terms & Conditions')}
        </h1>
        <p className="text-sm text-[#023B2B]/85 leading-relaxed">
          {t(
            'এই ওয়েবসাইটটি Tech Solution কর্তৃক প্রস্তুতকৃত একটি ক্লায়েন্ট প্রেজেন্টেশন ডেমো। এখানে প্রদর্শিত সকল কোর্স, শিক্ষকের প্রোফাইল, ভর্তি ফরম ও পেমেন্ট ব্যবস্থা শুধুমাত্র নমুনা হিসেবে দেখানো হয়েছে।',
            'This website is a client presentation demo developed by Tech Solution. All courses, teacher profiles, admission forms, and payment UIs shown here are for demonstration purposes only.'
          )}
        </p>
        <p className="text-sm text-[#023B2B]/85 leading-relaxed">
          {t(
            'চূড়ান্ত ওয়েবসাইট অনুমোদনের পর একাডেমির প্রকৃত নিয়মাবলী, ক্লাসের সময়সূচি ও ফি সংক্রান্ত শর্তাবলী এখানে যুক্ত করা হবে।',
            'Final academy rules, class schedules, and fee terms will be updated here upon client approval.'
          )}
        </p>
      </div>
    </div>
  );
}
