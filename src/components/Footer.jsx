import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Share2, Video, Globe } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#023B2B] text-[#F8F5E9] border-t-4 border-[#D6AD50]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.logo}
                alt="নুরুল কুরআন অনলাইন একাডেমি"
                className="w-12 h-12 rounded-full object-cover border-2 border-[#D6AD50]"
              />
              <div>
                <h3 className="font-bold text-lg text-white">নুরুল কুরআন অনলাইন একাডেমি</h3>
                <p className="font-en text-[11px] text-[#D6AD50] tracking-wider uppercase">
                  NURUL QURAN ONLINE ACADEMY
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F8F5E9]/80 leading-relaxed">
              {t(
                'সহিহ ও শুদ্ধভাবে পবিত্র কুরআনুল কারীম এবং প্রয়োজনীয় দ্বীনি শিক্ষা ঘরে বসেই শেখার একটি বিশ্বস্ত অনলাইন ইসলামিক শিক্ষা প্রতিষ্ঠান (ডেমো)।',
                'A trusted online Islamic educational institution for learning the Holy Quran and essential Islamic studies from home (Demo).'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#D6AD50] font-semibold text-base mb-4">
              {t('প্রয়োজনীয় লিংক', 'Quick Links')}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8F5E9]/85">
              <li>
                <Link to="/" className="hover:text-[#D6AD50] transition-colors">
                  {t('হোম', 'Home')}
                </Link>
              </li>
              <li>
                <Link to="/admission" className="hover:text-[#D6AD50] transition-colors">
                  {t('অনলাইন ভর্তি', 'Online Admission')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D6AD50] transition-colors">
                  {t('যোগাযোগ', 'Contact Us')}
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#D6AD50] transition-colors">
                  {t('গোপনীয়তা নীতি (Privacy Policy)', 'Privacy Policy')}
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#D6AD50] transition-colors">
                  {t('শর্তাবলী (Terms & Conditions)', 'Terms & Conditions')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#D6AD50] font-semibold text-base mb-4">
              {t('যোগাযোগের তথ্য (ডেমো)', 'Contact Info (Demo)')}
            </h4>
            <ul className="space-y-3 text-sm text-[#F8F5E9]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D6AD50] shrink-0 mt-0.5" />
                <span>+880 1XXX-XXXXXX {t('(ডেমো নম্বর)', '(Demo)')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#D6AD50] shrink-0 mt-0.5" />
                <span>WhatsApp: +880 1XXX-XXXXXX {t('(ডেমো)', '(Demo)')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D6AD50] shrink-0 mt-0.5" />
                <span className="font-en">demo@nurulquranacademy.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6AD50] shrink-0 mt-0.5" />
                <span>{t('ঢাকা, বাংলাদেশ (অনলাইন ভিত্তিক একাডেমি)', 'Dhaka, Bangladesh (Online Academy)')}</span>
              </li>
            </ul>
          </div>

          {/* Social & Tech Solution Attribution */}
          <div className="space-y-4">
            <h4 className="text-[#D6AD50] font-semibold text-base">
              {t('সোশ্যাল মিডিয়া (প্লেসহোল্ডার)', 'Social Media (Placeholder)')}
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Facebook Placeholder"
                className="w-9 h-9 rounded-lg bg-[#064B35] border border-[#D6AD50]/30 flex items-center justify-center text-[#E8D49A] hover:bg-[#D6AD50] hover:text-[#023B2B] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="YouTube Placeholder"
                className="w-9 h-9 rounded-lg bg-[#064B35] border border-[#D6AD50]/30 flex items-center justify-center text-[#E8D49A] hover:bg-[#D6AD50] hover:text-[#023B2B] transition-colors"
              >
                <Video className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Website Placeholder"
                className="w-9 h-9 rounded-lg bg-[#064B35] border border-[#D6AD50]/30 flex items-center justify-center text-[#E8D49A] hover:bg-[#D6AD50] hover:text-[#023B2B] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>

            <div className="p-3.5 rounded-xl bg-[#064B35]/80 border border-[#D6AD50]/35 space-y-1">
              <div className="font-en text-xs font-bold text-[#D6AD50] tracking-wide uppercase">
                Developed & Presented by Tech Solution
              </div>
              <p className="text-xs text-[#F8F5E9]/80">
                Tech Solution — Your Technology Partner
              </p>
              <p className="text-[11px] text-[#E8D49A]/80">
                {t('ক্লায়েন্ট প্রেজেন্টেশন ডেমো সংস্করণ', 'Client Presentation Demo Version')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-[#D6AD50]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5E9]/70">
          <p>
            © {new Date().getFullYear()} নুরুল কুরআন অনলাইন একাডেমি (NURUL QURAN ONLINE ACADEMY) — {t('সর্বস্বত্ব সংরক্ষিত (ডেমো)।', 'All Rights Reserved (Demo).')}
          </p>
          <p className="font-en text-[#D6AD50] font-medium">
            DEMO WEBSITE — POWERED BY TECH SOLUTION
          </p>
        </div>
      </div>
    </footer>
  );
}
