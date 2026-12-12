import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function PrivacyPolicyPage() {
  const { t } = useLanguage();

  return (
    <div className="py-12 lg:py-16 bg-[#F8F5E9] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-10 rounded-2xl border border-[#D6AD50]/40 shadow-sm space-y-5">
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
          {t('ডেমো নীতিমালা — ক্লায়েন্ট অনুমোদনের অপেক্ষায়', 'Demo Policy — Pending Client Approval')}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#023B2B]">
          {t('গোপনীয়তা নীতি (Privacy Policy)', 'Privacy Policy')}
        </h1>
        <p className="text-sm text-[#023B2B]/85 leading-relaxed">
          {t(
            'নুরুল কুরআন অনলাইন একাডেমির এই ওয়েবসাইটটি বর্তমানে একটি প্রিভিউ ডেমো হিসেবে প্রদর্শিত হচ্ছে। এই ডেমো সংস্করণে কোনো ব্যবহারকারীর ব্যক্তিগত তথ্য সংগ্রহ, সংরক্ষণ বা তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।',
            'This website for Nurul Quran Online Academy is currently presented as a preview demo. No personal user data is collected, stored, or shared in this demo version.'
          )}
        </p>
        <p className="text-sm text-[#023B2B]/85 leading-relaxed">
          {t(
            'চূড়ান্ত ওয়েবসাইট চালু হওয়ার পর শিক্ষার্থীর নাম, অভিভাবকের যোগাযোগের তথ্য এবং ক্লাস সংক্রান্ত তথ্য শুধুমাত্র একাডেমির শিক্ষা কার্যক্রম পরিচালনার জন্য নিরাপদভাবে ব্যবহৃত হবে।',
            'Upon final launch, student and guardian contact details will be used solely for managing academy classes securely.'
          )}
        </p>
      </div>
    </div>
  );
}
