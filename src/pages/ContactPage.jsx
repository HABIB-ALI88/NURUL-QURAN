import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-12 lg:py-16 islamic-pattern-light min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <span className="inline-block font-en text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#064B35] text-[#D6AD50]">
            Website demo by Tech Solution
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#023B2B]">
            {t('যোগাযোগ করুন (ডেমো)', 'Contact Us (Demo)')}
          </h1>
          <p className="text-sm text-[#023B2B]/80">
            {t('এটি একটি প্রিভিউ ডেমো পেজ। কোনো বাস্তব বার্তা পাঠানো হয় না।', 'This is a preview demo page. No real messages are sent.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#064B35] text-white p-8 rounded-2xl space-y-5 shadow-md">
              <h2 className="text-xl font-bold text-[#D6AD50]">
                {t('একাডেমির যোগাযোগ তথ্য', 'Academy Contact Details')}
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">{t('মোবাইল', 'Mobile')}</div>
                    <div className="text-[#F8F5E9]/85">+880 1XXX-XXXXXX (Demo)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-[#F8F5E9]/85">+880 1XXX-XXXXXX (Demo)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">{t('ইমেইল', 'Email')}</div>
                    <div className="font-en text-[#F8F5E9]/85">demo@nurulquranacademy.example</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">{t('ঠিকানা', 'Address')}</div>
                    <div className="text-[#F8F5E9]/85">{t('ঢাকা, বাংলাদেশ (অনলাইন একাডেমি)', 'Dhaka, Bangladesh (Online Academy)')}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white border border-[#D6AD50]/40 rounded-2xl p-6 text-center space-y-2 shadow-sm">
              <MapPin className="w-8 h-8 text-[#064B35] mx-auto" />
              <div className="font-bold text-sm text-[#023B2B]">
                {t('লোকেশন ম্যাপ প্লেসহোল্ডার', 'Location Map Placeholder')}
              </div>
              <p className="text-xs text-[#023B2B]/70">
                {t('চূড়ান্ত ওয়েবসাইটে যাচাইকৃত ঠিকানার গুগল ম্যাপ যুক্ত করা হবে।', 'Verified Google Map will be embedded in the final website.')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#064B35]/15 shadow-sm">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-[#064B35]" />
                <h3 className="text-xl font-bold text-[#023B2B]">
                  {t('ডেমো বার্তা প্রদর্শিত হয়েছে', 'Demo Message Displayed')}
                </h3>
                <p className="text-sm text-[#023B2B]/80 max-w-md">
                  {t('এটি শুধুমাত্র ডেমো প্রিভিউ। কোনো বাস্তব তথ্য সংরক্ষণ বা পাঠানো হয়নি।', 'This is a demo preview only. No real data was saved or sent.')}
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-5 py-2 rounded-xl bg-[#064B35] text-[#E8D49A] text-sm font-semibold cursor-pointer"
                >
                  {t('আবার চেষ্টা করুন', 'Try Again')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-bold text-[#023B2B] mb-2">
                  {t('সরাসরি বার্তা পাঠান (ডেমো)', 'Send a Direct Message (Demo)')}
                </h2>
                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('আপনার নাম', 'Your Name')} *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('মোবাইল / ইমেইল', 'Mobile / Email')} *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('বার্তা', 'Message')} *
                  </label>
                  <textarea
                    rows="5"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#064B35] hover:bg-[#023B2B] text-[#E8D49A] font-bold text-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t('বার্তা পাঠান (ডেমো)', 'Send Message (Demo)')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
