import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, GraduationCap } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: t('হোম', 'Home'), href: '#hero' },
    { label: t('আমাদের সম্পর্কে', 'About'), href: '#about' },
    { label: t('কোর্সসমূহ', 'Courses'), href: '#courses' },
    { label: t('শিক্ষকবৃন্দ', 'Teachers'), href: '#teachers' },
    { label: t('কেন আমাদের বেছে নেবেন', 'Why Us'), href: '#why-us' },
    { label: t('গ্যালারি', 'Gallery'), href: '#gallery' },
    { label: t('যোগাযোগ', 'Contact'), href: '#contact' },
  ];

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#064B35]/95 backdrop-blur-md text-white shadow-md border-b border-[#D6AD50]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-2">
          {/* Logo & Academy Name */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src={ASSETS.logo}
              alt="নুরুল কুরআন অনলাইন একাডেমি লোগো"
              className="w-11 h-11 rounded-full object-cover border-2 border-[#D6AD50] shadow-sm bg-[#023B2B]"
            />
            <div className="leading-tight">
              <div className="text-base sm:text-lg font-bold text-white group-hover:text-[#E8D49A] transition-colors">
                নুরুল কুরআন অনলাইন একাডেমি
              </div>
              <div className="font-en text-[10px] sm:text-[11px] tracking-widest text-[#D6AD50] uppercase font-medium">
                NURUL QURAN ONLINE ACADEMY
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-medium text-[#F8F5E9]/90 hover:text-[#D6AD50] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden xl:flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6AD50]/40 text-xs font-medium text-[#E8D49A] hover:bg-[#D6AD50]/15 transition-colors cursor-pointer"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#D6AD50]" />
              <span>{lang === 'bn' ? 'বাংলা | EN' : 'EN | বাংলা'}</span>
            </button>

            <Link
              to="/admission"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6AD50] hover:bg-[#E8D49A] text-[#023B2B] font-semibold text-sm shadow-sm transition-all"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t('অনলাইন ভর্তি', 'Online Admission')}</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              className="px-2.5 py-1.5 rounded-md border border-[#D6AD50]/40 text-xs font-medium text-[#E8D49A]"
            >
              {lang === 'bn' ? 'EN' : 'বাংলা'}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-[#E8D49A] hover:bg-[#023B2B] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#023B2B] border-t border-[#D6AD50]/20 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#F8F5E9] hover:bg-[#064B35] hover:text-[#D6AD50] transition-colors"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#D6AD50]/20">
            <Link
              to="/admission"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#D6AD50] text-[#023B2B] font-semibold text-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t('অনলাইন ভর্তি আবেদন', 'Online Admission')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
