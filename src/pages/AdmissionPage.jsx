import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, QrCode, Upload, ShieldCheck, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AdmissionPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    guardianName: '',
    mobile: '',
    whatsapp: '',
    email: '',
    country: 'বাংলাদেশ',
    course: 'নূরানী কায়দা শিক্ষা',
    preferredTime: 'বিকাল (৪:০০ - ৬:০০)',
    priorExperience: 'একদম নতুন',
    comments: '',
    paymentMethod: 'bKash',
    transactionId: '',
    screenshotName: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, screenshotName: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.studentName.trim() || !formData.age.trim() || !formData.guardianName.trim() || !formData.mobile.trim() || !formData.whatsapp.trim()) {
      setError(t('অনুগ্রহ করে সকল আবশ্যকীয় (*) ঘর পূরণ করুন।', 'Please fill in all required (*) fields.'));
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16 islamic-pattern-light min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 space-y-2">
          <span className="inline-block font-en text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#064B35] text-[#D6AD50]">
            Demo version by Tech Solution
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#023B2B]">
            {t('অনলাইন ভর্তি আবেদন ফরম (ডেমো)', 'Online Admission Form (Demo)')}
          </h1>
          <p className="text-sm text-[#023B2B]/80 max-w-2xl mx-auto">
            {t(
              'এই ফরমটি শুধুমাত্র ক্লায়েন্ট প্রেজেন্টেশন ডেমোর জন্য। এখানে কোনো বাস্তব তথ্য সংরক্ষণ বা আবেদন জমা নেওয়া হয় না।',
              'This form is strictly for client presentation demo purposes. No real data is stored or submitted.'
            )}
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-2xl border-2 border-[#D6AD50] p-8 sm:p-10 text-center shadow-lg space-y-4">
            <CheckCircle2 className="w-16 h-16 text-[#064B35] mx-auto" />
            <h2 className="text-2xl font-bold text-[#023B2B]">
              {t('ডেমো আবেদন প্রিভিউ সফল হয়েছে!', 'Demo Application Preview Successful!')}
            </h2>
            <p className="text-sm sm:text-base text-[#023B2B]/80 max-w-xl mx-auto">
              {t(
                'ধন্যবাদ! এটি একটি ফ্রন্টএন্ড ডেমো ইন্টারঅ্যাকশন। চূড়ান্ত ওয়েবসাইটে এখান থেকে সরাসরি একাডেমির ডাটাবেজ ও নোটিফিকেশন সিস্টেমে তথ্য যুক্ত হবে।',
                'Thank you! This is a frontend-only demo interaction. On the live website, this will connect to the academy database.'
              )}
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-xl bg-[#064B35] text-[#E8D49A] font-semibold text-sm hover:bg-[#023B2B] transition-colors cursor-pointer"
            >
              {t('নতুন ডেমো প্রিভিউ দেখুন', 'Preview Form Again')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Student Info Card */}
            <div className="bg-white rounded-2xl border border-[#064B35]/15 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex items-center gap-2 border-b border-[#064B35]/10 pb-3">
                <GraduationCap className="w-5 h-5 text-[#064B35]" />
                <h2 className="text-lg font-bold text-[#023B2B]">
                  {t('শিক্ষার্থীর তথ্য', 'Student Information')}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('শিক্ষার্থীর নাম', 'Student Name')} <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    required
                    placeholder={t('পূর্ণ নাম লিখুন', 'Enter full name')}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('বয়স', 'Age')} <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    name="age"
                    min="3"
                    max="99"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    placeholder={t('যেমন: ৮', 'e.g. 8')}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('অভিভাবকের নাম', 'Guardian Name')} <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleChange}
                    required
                    placeholder={t('পিতা/মাতা বা অভিভাবকের নাম', 'Parent or guardian name')}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('মোবাইল নম্বর', 'Mobile Number')} <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('WhatsApp নম্বর', 'WhatsApp Number')} <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('ইমেইল (ঐচ্ছিক)', 'Email (Optional)')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('দেশ', 'Country')} <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('কোর্স নির্বাচন', 'Select Course')} <span className="text-red-600">*</span>
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 bg-white focus:outline-none focus:border-[#064B35]"
                  >
                    <option value="নূরানী কায়দা শিক্ষা">{t('নূরানী কায়দা শিক্ষা', 'Noorani Qaida')}</option>
                    <option value="সহিহ কুরআন তিলাওয়াত">{t('সহিহ কুরআন তিলাওয়াত', 'Sahih Quran Recitation')}</option>
                    <option value="কুরআন তাজবীদ">{t('কুরআন তাজবীদ', 'Quran Tajweed')}</option>
                    <option value="হিফজুল কুরআন">{t('হিফজুল কুরআন', 'Hifzul Quran')}</option>
                    <option value="প্রয়োজনীয় মাসনুন দোয়া">{t('প্রয়োজনীয় মাসনুন দোয়া', 'Masnoon Duas')}</option>
                    <option value="আরবি ভাষা শিক্ষা">{t('আরবি ভাষা শিক্ষা', 'Arabic Language')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('পছন্দের ক্লাসের সময়', 'Preferred Class Time')}
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 bg-white focus:outline-none focus:border-[#064B35]"
                  >
                    <option value="সকাল (৮:০০ - ১১:০০)">{t('সকাল (৮:০০ - ১১:০০)', 'Morning (8:00 AM - 11:00 AM)')}</option>
                    <option value="বিকাল (৪:০০ - ৬:০০)">{t('বিকাল (৪:০০ - ৬:০০)', 'Afternoon (4:00 PM - 6:00 PM)')}</option>
                    <option value="সন্ধ্যা / রাত (৭:০০ - ১০:০০)">{t('সন্ধ্যা / রাত (৭:০০ - ১০:০০)', 'Evening / Night (7:00 PM - 10:00 PM)')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                    {t('পূর্ববর্তী কুরআন শিক্ষার অভিজ্ঞতা', 'Previous Quran Experience')}
                  </label>
                  <select
                    name="priorExperience"
                    value={formData.priorExperience}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 bg-white focus:outline-none focus:border-[#064B35]"
                  >
                    <option value="একদম নতুন">{t('একদম নতুন (শুরু থেকে)', 'Complete Beginner')}</option>
                    <option value="কায়দা পড়েছি">{t('কায়দা পড়েছি', 'Completed Qaida')}</option>
                    <option value="নাযেরা পড়তে পারি">{t('নাযেরা পড়তে পারি', 'Can Read Nazera')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                  {t('অতিরিক্ত মন্তব্য', 'Additional Comments')}
                </label>
                <textarea
                  name="comments"
                  rows="3"
                  value={formData.comments}
                  onChange={handleChange}
                  placeholder={t('কোনো বিশেষ তথ্য থাকলে লিখুন...', 'Any additional notes...')}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                />
              </div>
            </div>

            {/* DEMO PAYMENT SECTION */}
            <div className="bg-white rounded-2xl border-2 border-[#D6AD50]/60 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#064B35]/10 pb-3">
                <h2 className="text-lg font-bold text-[#023B2B]">
                  {t('পেমেন্ট তথ্য (ডেমো ব্যবস্থা)', 'Payment Information (Demo Only)')}
                </h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 border border-amber-300">
                  DEMO PAYMENT UI
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#064B35]/5 border border-[#064B35]/20 text-sm text-[#023B2B] flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#064B35] shrink-0 mt-0.5" />
                <p className="font-medium">
                  {t(
                    'এটি একটি ডেমো পেমেন্ট ব্যবস্থা। প্রকৃত পেমেন্ট সুবিধা চূড়ান্ত ওয়েবসাইটে যুক্ত করা হবে।',
                    'This is a demo payment system. Real payment functionality will be integrated in the final website.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['bKash', 'Nagad'].map((method) => (
                  <button
                    type="button"
                    key={method}
                    onClick={() => setFormData((prev) => ({ ...prev, paymentMethod: method }))}
                    className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      formData.paymentMethod === method
                        ? 'border-[#064B35] bg-[#064B35]/5'
                        : 'border-gray-200 hover:border-[#D6AD50]'
                    }`}
                  >
                    <div className="font-bold text-[#023B2B]">{method} (Demo)</div>
                    <div className="text-xs text-[#023B2B]/70 mt-1">
                      {t('মার্চেন্ট নম্বর চূড়ান্ত সাইটে যুক্ত হবে', 'Merchant number will be added in live site')}
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                {/* Demo QR Placeholder */}
                <div className="p-5 rounded-xl border-2 border-dashed border-[#D6AD50] bg-[#F8F5E9] flex flex-col items-center justify-center text-center space-y-2">
                  <QrCode className="w-20 h-20 text-[#064B35]/60" />
                  <span className="text-xs font-bold text-[#023B2B]">
                    {t('ডেমো মার্চেন্ট QR প্লেসহোল্ডার', 'DEMO MERCHANT QR PLACEHOLDER')}
                  </span>
                  <span className="text-[11px] text-[#023B2B]/70">
                    {t('স্ক্যানযোগ্য নয় — শুধুমাত্র ডিজাইন প্রিভিউ', 'Not scannable — Design preview only')}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                      {t('ট্রানজেকশন আইডি (ডেমো)', 'Transaction ID (Demo)')}
                    </label>
                    <input
                      type="text"
                      name="transactionId"
                      value={formData.transactionId}
                      onChange={handleChange}
                      placeholder="e.g. DEMO-TRX-12345"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 focus:outline-none focus:border-[#064B35]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                      {t('পেমেন্ট স্ক্রিনশট আপলোড (ঐচ্ছিক - ডেমো)', 'Upload Payment Screenshot (Optional - Demo)')}
                    </label>
                    <label className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-dashed border-[#064B35]/40 bg-[#F8F5E9]/60 text-sm text-[#064B35] cursor-pointer hover:bg-[#F8F5E9]">
                      <Upload className="w-4 h-4" />
                      <span>{formData.screenshotName || t('ফাইল নির্বাচন করুন', 'Choose file')}</span>
                      <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#064B35] hover:bg-[#023B2B] text-[#E8D49A] font-bold text-base shadow-lg transition-colors cursor-pointer"
            >
              {t('ডেমো আবেদন জমা দিন', 'Submit Demo Application')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
