import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Award,
  Clock,
  HeartHandshake,
  Users,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  Star,
  GraduationCap,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const features = [
    {
      icon: Award,
      title: t('অভিজ্ঞ ও যোগ্য শিক্ষক', 'Experienced & Qualified Teachers'),
      desc: t(
        'হাফেজ, ক্বারী ও অভিজ্ঞ আলেমদের মাধ্যমে সরাসরি তাজবীদসহ কুরআন শিক্ষা।',
        'Learn Quran with Tajweed directly from certified Hafiz, Qari, and experienced scholars.'
      ),
    },
    {
      icon: BookOpen,
      title: t('সহিহ কুরআন শিক্ষার প্রতি গুরুত্ব', 'Focus on Authentic Recitation'),
      desc: t(
        'মাখরাজ ও তাজবীদের প্রতিটি নিয়ম নিখুঁতভাবে অনুশীলনের মাধ্যমে শুদ্ধ তিলাওয়াত।',
        'Accurate recitation through thorough practice of Makhraj and Tajweed rules.'
      ),
    },
    {
      icon: Sparkles,
      title: t('সহজ ও সুন্দর পাঠদান পদ্ধতি', 'Simple & Effective Teaching'),
      desc: t(
        'শিশু ও বড়দের জন্য উপযোগী সহজবোধ্য ও আনন্দদায়ক অনলাইন পাঠদান পদ্ধতি।',
        'Easy-to-follow and engaging online teaching methods tailored for kids and adults.'
      ),
    },
    {
      icon: HeartHandshake,
      title: t('শিক্ষার্থীর প্রতি ব্যক্তিগত যত্ন', 'Personal Care for Every Student'),
      desc: t(
        'ওয়ান-টু-ওয়ান ও ছোট ব্যাচে প্রতিটি শিক্ষার্থীর অগ্রগতি নিবিড়ভাবে পর্যবেক্ষণ।',
        'Close monitoring of every student’s progress in 1-on-1 and small group sessions.'
      ),
    },
    {
      icon: Clock,
      title: t('সুবিধাজনক ক্লাসের সময়', 'Flexible Class Schedules'),
      desc: t(
        'দেশ ও প্রবাসের শিক্ষার্থীদের সময় অনুযায়ী সকাল, বিকেল ও রাতের শিফটে ক্লাস।',
        'Morning, afternoon, and evening shifts suited for local and overseas students.'
      ),
    },
    {
      icon: Users,
      title: t('মানসম্মত ইসলামিক শিক্ষা', 'Quality Islamic Education'),
      desc: t(
        'কুরআন শিক্ষার পাশাপাশি প্রয়োজনীয় মাসনুন দোয়া, নামাজ ও আদব-আখলাক শিক্ষা।',
        'Essential Masnoon Duas, Salah, and Islamic manners alongside Quran learning.'
      ),
    },
  ];

  const courses = [
    {
      title: t('নূরানী কায়দা শিক্ষা', 'Noorani Qaida Course'),
      desc: t(
        'আরবি হরফ চেনা, মাখরাজ ও প্রাথমিক তাজবীদসহ কুরআন পড়ার শক্ত ভিত্তি তৈরি।',
        'Build a strong foundation in Arabic letters, Makhraj, and basic Tajweed.'
      ),
      level: t('প্রাথমিক স্তর (ডেমো)', 'Beginner (Demo)'),
    },
    {
      title: t('সহিহ কুরআন তিলাওয়াত', 'Sahih Quran Recitation'),
      desc: t(
        'শুদ্ধ উচ্চারণ ও সাবলীলভাবে সম্পূর্ণ পবিত্র কুরআনুল কারীম তিলাওয়াত শিক্ষা।',
        'Learn to recite the Holy Quran fluently with accurate pronunciation.'
      ),
      level: t('সকল বয়সের জন্য (ডেমো)', 'All Ages (Demo)'),
    },
    {
      title: t('কুরআন তাজবীদ', 'Quran Tajweed Course'),
      desc: t(
        'তাজবীদের যাবতীয় নিয়ম-কানুন হাতে-কলমে অনুশীলন ও সুন্দর তিলাওয়াত চর্চা।',
        'Practical mastery of Tajweed rules and melodious Quranic recitation.'
      ),
      level: t('মধ্যম স্তর (ডেমো)', 'Intermediate (Demo)'),
    },
    {
      title: t('হিফজুল কুরআন', 'Hifzul Quran'),
      desc: t(
        'অভিজ্ঞ হাফেজ শিক্ষকদের তত্ত্বাবধানে নিয়মিত সবক ও রিভিশনসহ কুরআন হিফজ।',
        'Structured Quran memorization with daily lessons and revision under Hafiz teachers.'
      ),
      level: t('বিশেষ প্রোগ্রাম (ডেমো)', 'Special Program (Demo)'),
    },
    {
      title: t('প্রয়োজনীয় মাসনুন দোয়া', 'Essential Masnoon Duas'),
      desc: t(
        'দৈনন্দিন জীবনের প্রয়োজনীয় দোয়া, নামাজের নিয়ম ও ইসলামী শিষ্টাচার শিক্ষা।',
        'Daily life Masnoon Duas, Salah guidance, and Islamic etiquette.'
      ),
      level: t('শিশু ও কিশোর (ডেমো)', 'Kids & Teens (Demo)'),
    },
    {
      title: t('আরবি ভাষা শিক্ষা', 'Arabic Language Course'),
      desc: t(
        'কুরআনের ভাষা বোঝার জন্য সহজ পদ্ধতিতে আরবি শব্দভান্ডার ও ব্যাকরণ শিক্ষা।',
        'Learn Arabic vocabulary and grammar easily to understand the Quran.'
      ),
      level: t('সকল স্তর (ডেমো)', 'All Levels (Demo)'),
    },
  ];

  const teachers = [
    {
      name: t('মাওলানা আব্দুল্লাহ আল মামুন (ডেমো)', 'Mawlana Abdullah Al Mamun (Demo)'),
      qualification: t('কামিল (তাফসীর), হাফেজ ও ক্বারী — ডেমো প্রোফাইল', 'Kamil (Tafsir), Hafiz & Qari — Demo Profile'),
      subject: t('তাজবীদ ও সহিহ কুরআন তিলাওয়াত', 'Tajweed & Sahih Quran Recitation'),
    },
    {
      name: t('হাফেজ ক্বারী মুহাম্মদ ইব্রাহিম (ডেমো)', 'Hafiz Qari Muhammad Ibrahim (Demo)'),
      qualification: t('আন্তর্জাতিক মানের ক্বিরাত প্রশিক্ষণপ্রাপ্ত — ডেমো প্রোফাইল', 'Certified Qirat Instructor — Demo Profile'),
      subject: t('হিফজুল কুরআন ও নূরানী কায়দা', 'Hifzul Quran & Noorani Qaida'),
    },
    {
      name: t('উস্তাদ আবু বকর সিদ্দিক (ডেমো)', 'Ustad Abu Bakr Siddiq (Demo)'),
      qualification: t('দাওরায়ে হাদিস, আরবি সাহিত্য — ডেমো প্রোফাইল', 'Dawra-e-Hadith, Arabic Literature — Demo Profile'),
      subject: t('আরবি ভাষা ও মাসনুন দোয়া', 'Arabic Language & Masnoon Duas'),
    },
  ];

  const admissionSteps = [
    {
      step: '০১',
      title: t('অনলাইন ভর্তি ফরম পূরণ', 'Fill Online Admission Form'),
      desc: t('শিক্ষার্থীর তথ্য ও পছন্দের কোর্স নির্বাচন করে ডেমো ফরম পূরণ করুন।', 'Select your preferred course and complete the demo admission form.'),
    },
    {
      step: '০২',
      title: t('একাডেমির সঙ্গে যোগাযোগ', 'Connect with Academy'),
      desc: t('আমাদের প্রতিনিধি আপনার সাথে যোগাযোগ করে বিস্তারিত পরামর্শ দেবেন।', 'Our coordinator will contact you for consultation.'),
    },
    {
      step: '০৩',
      title: t('ক্লাসের সময় নির্ধারণ', 'Schedule Your Classes'),
      desc: t('আপনার সুবিধাজনক সময় অনুযায়ী ক্লাসের রুটিন চূড়ান্ত করা হবে।', 'Finalize a class schedule that fits your availability.'),
    },
    {
      step: '০৪',
      title: t('ক্লাস শুরু', 'Start Learning'),
      desc: t('নির্ধারিত সময়ে অভিজ্ঞ শিক্ষকের সাথে অনলাইন ক্লাস শুরু করুন।', 'Begin your online classes with experienced teachers.'),
    },
  ];

  const testimonials = [
    {
      name: t('মোঃ রফিকুল ইসলাম (নমুনা অভিভাবক)', 'Md. Rafiqul Islam (Sample Parent)'),
      role: t('অভিভাবক — ডেমো রিভিউ', 'Parent — Demo Review'),
      quote: t(
        '“আমার সন্তান ঘরে বসেই খুব সুন্দরভাবে নূরানী কায়দা ও সহিহ তিলাওয়াত শিখছে। শিক্ষকদের আন্তরিকতা প্রশংসনীয়।”',
        '“My child is learning Noorani Qaida and proper recitation comfortably from home. The teachers are very caring.”'
      ),
    },
    {
      name: t('ফাতেমা খাতুন (নমুনা শিক্ষার্থী)', 'Fatema Khatun (Sample Student)'),
      role: t('প্রবাসী শিক্ষার্থী — ডেমো রিভিউ', 'Overseas Student — Demo Review'),
      quote: t(
        '“সময়ের সাথে মিলিয়ে ক্লাস করতে পারায় ব্যস্ততার মাঝেও নিয়মিত তাজবীদ শেখা সম্ভব হয়েছে।”',
        '“Flexible class timings made it possible for me to learn Tajweed regularly despite a busy schedule.”'
      ),
    },
    {
      name: t('আহমদ উল্লাহ (নমুনা অভিভাবক)', 'Ahmad Ullah (Sample Parent)'),
      role: t('অভিভাবক — ডেমো রিভিউ', 'Parent — Demo Review'),
      quote: t(
        '“সহজ পাঠদান পদ্ধতি এবং ব্যক্তিগত যত্নের কারণে বাচ্চারা আনন্দের সাথে কুরআন শিখতে পারছে।”',
        '“Because of the simple teaching method and personal attention, children enjoy learning the Quran.”'
      ),
    },
  ];

  const galleryImages = [
    { src: ASSETS.hero, caption: t('অনলাইন কুরআন শিক্ষা সেশন', 'Online Quran Learning Session') },
    { src: ASSETS.workspace, caption: t('ডিজিটাল লার্নিং ওয়ার্কস্পেস', 'Digital Learning Workspace') },
    { src: ASSETS.teacher, caption: t('অভিজ্ঞ শিক্ষকের পাঠদান', 'Experienced Teacher Instruction') },
    { src: ASSETS.student, caption: t('শিক্ষার্থীর মনোযোগী অধ্যয়ন', 'Focused Student Learning') },
    { src: ASSETS.galleryExtra1, caption: t('ইসলামিক শিক্ষা পরিবেশ', 'Islamic Learning Environment') },
    { src: ASSETS.galleryExtra2, caption: t('কুরআনুল কারীম অনুশীলন', 'Holy Quran Practice') },
  ];

  const faqs = [
    {
      q: t('কীভাবে ভর্তি হব?', 'How do I enroll?'),
      a: t(
        'আমাদের ওয়েবসাইটের “অনলাইন ভর্তি” বাটনে ক্লিক করে ভর্তি ফরম পূরণ করতে পারবেন। (বর্তমানে এটি একটি ডেমো ফরম)।',
        'Click on the "Online Admission" button to fill out the admission form. (Currently a demo form).'
      ),
    },
    {
      q: t('ক্লাস কীভাবে পরিচালিত হয়?', 'How are classes conducted?'),
      a: t(
        'জুম (Zoom) বা গুগল মিটের মাধ্যমে সরাসরি লাইভ ওয়ান-টু-ওয়ান এবং ছোট ব্যাচে ক্লাস পরিচালিত হয়।',
        'Classes are conducted live via Zoom or Google Meet in 1-on-1 and small group formats.'
      ),
    },
    {
      q: t('কোন কোন কোর্স রয়েছে?', 'What courses are available?'),
      a: t(
        'নূরানী কায়দা, সহিহ কুরআন তিলাওয়াত, তাজবীদ, হিফজুল কুরআন, মাসনুন দোয়া এবং আরবি ভাষা শিক্ষা কোর্স রয়েছে।',
        'We offer Noorani Qaida, Sahih Quran Recitation, Tajweed, Hifzul Quran, Masnoon Duas, and Arabic Language.'
      ),
    },
    {
      q: t('ক্লাসের সময় কীভাবে নির্ধারণ করা হয়?', 'How are class timings scheduled?'),
      a: t(
        'শিক্ষার্থী ও অভিভাবকের সুবিধাজনক সময় অনুযায়ী সকাল, বিকেল বা রাতের যেকোনো শিফটে ক্লাস নির্ধারণ করা হয়।',
        'Schedules are arranged in morning, afternoon, or evening shifts based on student/parent convenience.'
      ),
    },
    {
      q: t('পেমেন্ট কীভাবে করতে হবে?', 'How do I make payments?'),
      a: t(
        'চূড়ান্ত ওয়েবসাইটে বিকাশ, নগদ ও ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট সুবিধা থাকবে। বর্তমানে ভর্তি পেজে একটি ডেমো পেমেন্ট ব্যবস্থা প্রদর্শিত হচ্ছে।',
        'The final website will support bKash, Nagad, and bank transfer. Currently, a demo payment UI is shown on the admission page.'
      ),
    },
  ];

  const handleDemoContact = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => setContactSubmitted(false), 5000);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative islamic-pattern-bg text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D6AD50]/15 border border-[#D6AD50]/40 text-[#E8D49A] text-xs sm:text-sm font-medium">
                <span className="font-arabic text-base">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
                <span className="text-[#D6AD50]">•</span>
                <span>{t('অনলাইন ইসলামিক শিক্ষা প্রতিষ্ঠান', 'Online Islamic Academy')}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
                {t('নুরুল কুরআন অনলাইন একাডেমি', 'Nurul Quran Online Academy')}
                <span className="block text-[#D6AD50] text-xl sm:text-2xl lg:text-3xl mt-2 font-semibold">
                  {t('ঘরে বসেই সহিহ ও শুদ্ধভাবে কুরআন শিখুন', 'Learn the Holy Quran Authentically from Home')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#F8F5E9]/85 max-w-2xl leading-relaxed">
                {t(
                  'অভিজ্ঞ হাফেজ ও ক্বারী শিক্ষকদের তত্ত্বাবধানে শিশু, কিশোর ও প্রাপ্তবয়স্কদের জন্য সহজ, আধুনিক ও মানসম্মত অনলাইন কুরআন ও দ্বীনি শিক্ষার বিশ্বস্ত প্ল্যাটফর্ম।',
                  'A trusted platform for children, teens, and adults to learn the Holy Quran and Islamic studies with experienced Hafiz and Qari teachers.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D6AD50] hover:bg-[#E8D49A] text-[#023B2B] font-bold text-base shadow-lg transition-all"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>{t('ভর্তি হতে আবেদন করুন', 'Apply for Admission')}</span>
                </Link>
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-transparent border-2 border-[#D6AD50]/60 hover:border-[#D6AD50] hover:bg-[#D6AD50]/10 text-[#E8D49A] font-semibold text-base transition-all"
                >
                  <span>{t('বিনামূল্যে ট্রায়াল ক্লাস', 'Free Trial Class')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#D6AD50]/50 shadow-2xl bg-[#023B2B]">
                <img
                  src={ASSETS.hero}
                  alt="অনলাইন কুরআন শিক্ষা"
                  className="w-full h-72 sm:h-96 object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#023B2B] via-[#023B2B]/80 to-transparent p-5">
                  <p className="text-sm font-medium text-[#E8D49A]">
                    {t('সরাসরি লাইভ ওয়ান-টু-ওয়ান এবং ছোট ব্যাচে কুরআন শিক্ষা', 'Live 1-on-1 & Small Group Quran Learning')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ACADEMY */}
      <section id="about" className="py-16 lg:py-20 bg-[#F8F5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('প্রতিষ্ঠানের পরিচিতি', 'About Us')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('নুরুল কুরআন অনলাইন একাডেমি সম্পর্কে', 'About Nurul Quran Online Academy')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#D6AD50]/40 shadow-lg bg-white p-2">
                <img
                  src={ASSETS.teacher}
                  alt="পরিচালক ও শিক্ষক পরিচিতি (ডেমো)"
                  className="w-full h-80 object-cover rounded-xl"
                />
                <div className="p-4 text-center">
                  <h4 className="font-bold text-[#023B2B]">
                    {t('পরিচালকের পরিচিতি (ডেমো)', 'Director Profile (Demo)')}
                  </h4>
                  <p className="text-xs text-[#064B35]/80 mt-1">
                    {t('প্রতিষ্ঠাতা ও প্রধান পরিচালক — নুরুল কুরআন অনলাইন একাডেমি', 'Founder & Principal — Nurul Quran Online Academy')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white p-6 rounded-2xl border border-[#064B35]/10 shadow-sm">
                <h3 className="text-lg font-bold text-[#064B35] mb-2">
                  {t('সংক্ষিপ্ত পরিচয়', 'Brief Introduction')}
                </h3>
                <p className="text-sm sm:text-base text-[#023B2B]/85 leading-relaxed">
                  {t(
                    'নুরুল কুরআন অনলাইন একাডেমি একটি আধুনিক অনলাইন ইসলামিক শিক্ষা প্রতিষ্ঠান, যেখানে দেশ-বিদেশের শিক্ষার্থীরা ঘরে বসেই অভিজ্ঞ শিক্ষকদের মাধ্যমে সহিহ কুরআন ও দ্বীনি শিক্ষা অর্জন করতে পারেন।',
                    'Nurul Quran Online Academy is a modern online Islamic institution enabling students worldwide to learn authentic Quranic recitation and Islamic studies from home.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-white p-6 rounded-2xl border border-[#064B35]/10 shadow-sm">
                  <h3 className="text-lg font-bold text-[#064B35] mb-2">
                    {t('আমাদের লক্ষ্য', 'Our Mission')}
                  </h3>
                  <p className="text-sm text-[#023B2B]/85 leading-relaxed">
                    {t(
                      'প্রযুক্তির সঠিক ব্যবহারের মাধ্যমে প্রতিটি মুসলিম ঘরে সহিহ কুরআন শিক্ষার আলো পৌঁছে দেওয়া।',
                      'To bring the light of authentic Quranic education to every Muslim home through technology.'
                    )}
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#064B35]/10 shadow-sm">
                  <h3 className="text-lg font-bold text-[#064B35] mb-2">
                    {t('আমাদের ভবিষ্যৎ পরিকল্পনা', 'Future Vision')}
                  </h3>
                  <p className="text-sm text-[#023B2B]/85 leading-relaxed">
                    {t(
                      'একটি পূর্ণাঙ্গ ডিজিটাল ইসলামিক লার্নিং পোর্টাল ও বিশ্বমানের হিফজ ও আলেম কোর্স চালু করা।',
                      'To launch a comprehensive digital Islamic learning portal with world-class Hifz and Alim programs.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section id="why-us" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('আমাদের বৈশিষ্ট্য', 'Why Choose Us')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('কেন নুরুল কুরআন অনলাইন একাডেমি বেছে নেবেন?', 'Why Choose Nurul Quran Online Academy?')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#F8F5E9]/70 border border-[#D6AD50]/30 hover:border-[#D6AD50] hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#064B35] text-[#D6AD50] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#023B2B] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#023B2B]/80 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COURSES SECTION */}
      <section id="courses" className="py-16 lg:py-20 islamic-pattern-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('আমাদের কোর্সসমূহ', 'Our Courses')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('জনপ্রিয় ইসলামিক ও কুরআন কোর্সসমূহ', 'Popular Quran & Islamic Courses')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((course, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-[#064B35]/10 shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-[#023B2B]">
                  <img
                    src={ASSETS.workspace}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#023B2B]/90 text-[#E8D49A] text-xs font-medium border border-[#D6AD50]/40">
                    {course.level}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#023B2B] mb-2">{course.title}</h3>
                    <p className="text-sm text-[#023B2B]/80 leading-relaxed">{course.desc}</p>
                  </div>
                  <Link
                    to="/admission"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#064B35] hover:bg-[#023B2B] text-[#E8D49A] font-semibold text-sm transition-colors"
                  >
                    <span>{t('ভর্তি হওয়ার আবেদন', 'Enroll Now')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEACHERS SECTION */}
      <section id="teachers" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('শিক্ষকবৃন্দ (ডেমো)', 'Teachers (Demo)')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('আমাদের অভিজ্ঞ শিক্ষকমণ্ডলী', 'Our Experienced Teachers')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {teachers.map((teacher, idx) => (
              <div
                key={idx}
                className="bg-[#F8F5E9] rounded-2xl overflow-hidden border border-[#D6AD50]/35 shadow-sm text-center p-6 space-y-4"
              >
                <img
                  src={ASSETS.teacher}
                  alt={teacher.name}
                  className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-[#D6AD50] shadow-md"
                />
                <div>
                  <h3 className="text-lg font-bold text-[#023B2B]">{teacher.name}</h3>
                  <p className="text-xs text-[#064B35] font-medium mt-1">{teacher.qualification}</p>
                </div>
                <div className="pt-2 border-t border-[#D6AD50]/25">
                  <span className="text-xs font-semibold text-[#023B2B]/80">
                    {t('বিষয়:', 'Subject:')} {teacher.subject}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ADMISSION PROCESS */}
      <section className="py-16 lg:py-20 islamic-pattern-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#023B2B] bg-[#D6AD50] px-3 py-1 rounded-full">
              {t('ভর্তি প্রক্রিয়া', 'Admission Process')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
              {t('সহজ ৪ ধাপে ভর্তি সম্পন্ন করুন', 'Complete Admission in 4 Simple Steps')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#023B2B]/85 border border-[#D6AD50]/35 rounded-2xl p-6 space-y-3"
              >
                <div className="text-3xl font-bold text-[#D6AD50]">{item.step}</div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-[#F8F5E9]/80 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D6AD50] hover:bg-[#E8D49A] text-[#023B2B] font-bold text-base shadow-lg transition-all"
            >
              <span>{t('এখনই আবেদন করুন (ডেমো)', 'Apply Now (Demo)')}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-16 lg:py-20 bg-[#F8F5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('নমুনা মতামত (ডেমো)', 'Sample Testimonials (Demo)')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('অভিভাবক ও শিক্ষার্থীদের মতামত', 'What Parents & Students Say')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#D6AD50]/30 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="flex gap-1 text-[#D6AD50]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#023B2B]/85 leading-relaxed">{item.quote}</p>
                <div className="pt-3 border-t border-[#064B35]/10">
                  <div className="font-bold text-sm text-[#023B2B]">{item.name}</div>
                  <div className="text-xs text-[#064B35]/75">{item.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GALLERY */}
      <section id="gallery" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('গ্যালারি', 'Gallery')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('একাডেমির কার্যক্রম ও পরিবেশ', 'Academy Activities & Environment')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden border border-[#D6AD50]/30 shadow-sm bg-[#023B2B]"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#023B2B]/90 to-transparent p-4">
                  <p className="text-sm font-medium text-[#E8D49A]">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-16 lg:py-20 bg-[#F8F5E9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('সাধারণ জিজ্ঞাসা', 'FAQ')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী', 'Frequently Asked Questions')}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-[#064B35]/15 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-[#023B2B] hover:bg-[#F8F5E9]/50 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#064B35] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#023B2B]/80 leading-relaxed border-t border-[#064B35]/10 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section id="contact" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064B35] bg-[#D6AD50]/25 px-3 py-1 rounded-full">
              {t('যোগাযোগ', 'Contact')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#023B2B] mt-3">
              {t('আমাদের সাথে যোগাযোগ করুন (ডেমো)', 'Contact Us (Demo)')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5 bg-[#064B35] text-white p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-[#D6AD50]">
                {t('যোগাযোগের ঠিকানা (ডেমো)', 'Contact Information (Demo)')}
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">{t('মোবাইল নম্বর', 'Mobile')}</div>
                    <div className="text-[#F8F5E9]/80">+880 1XXX-XXXXXX (Demo)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-[#F8F5E9]/80">+880 1XXX-XXXXXX (Demo)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">{t('ইমেইল', 'Email')}</div>
                    <div className="font-en text-[#F8F5E9]/80">demo@nurulquranacademy.example</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D6AD50] shrink-0" />
                  <div>
                    <div className="font-semibold">{t('ঠিকানা', 'Address')}</div>
                    <div className="text-[#F8F5E9]/80">
                      {t('ঢাকা, বাংলাদেশ (অনলাইন একাডেমি)', 'Dhaka, Bangladesh (Online Academy)')}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  alert(t('এটি একটি ডেমো WhatsApp বাটন। চূড়ান্ত সাইটে সরাসরি চ্যাট লিংক যুক্ত হবে।', 'This is a demo WhatsApp button.'));
                }}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#D6AD50] hover:bg-[#E8D49A] text-[#023B2B] font-bold text-sm transition-colors mt-4"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t('WhatsApp-এ যোগাযোগ করুন (ডেমো)', 'Chat on WhatsApp (Demo)')}</span>
              </a>
            </div>

            <div className="lg:col-span-7 bg-[#F8F5E9] p-8 rounded-2xl border border-[#D6AD50]/35">
              {contactSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#064B35]" />
                  <h4 className="text-lg font-bold text-[#023B2B]">
                    {t('ডেমো বার্তা প্রদর্শিত হয়েছে!', 'Demo Message Displayed!')}
                  </h4>
                  <p className="text-sm text-[#023B2B]/80 max-w-md">
                    {t(
                      'এটি একটি প্রিভিউ ডেমো ফরম। কোনো বাস্তব বার্তা পাঠানো বা সংরক্ষণ করা হয়নি।',
                      'This is a preview demo form. No real message was sent or stored.'
                    )}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleDemoContact} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                        {t('আপনার নাম', 'Your Name')} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t('নাম লিখুন', 'Enter your name')}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 bg-white focus:outline-none focus:border-[#064B35]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                        {t('মোবাইল / WhatsApp', 'Mobile / WhatsApp')} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 bg-white focus:outline-none focus:border-[#064B35]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#023B2B] mb-1">
                      {t('বার্তা', 'Message')} *
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder={t('আপনার প্রশ্ন বা মতামত লিখুন...', 'Write your message...')}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#064B35]/20 bg-white focus:outline-none focus:border-[#064B35]"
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
      </section>
    </div>
  );
}
