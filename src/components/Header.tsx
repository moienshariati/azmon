import { Menu, X, LogIn, User } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  language: 'fa' | 'en';
  onLanguageToggle: () => void;
}

export function Header({ language, onLanguageToggle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const content = {
    fa: {
      brand: 'سامانه آزمون آنلاین',
      nav: [
        { label: 'خانه', href: '#home' },
        { label: 'ویژگی‌ها', href: '#features' },
        { label: 'پنل‌ها', href: '#panels' },
        { label: 'تماس', href: '#contact' }
      ],
      login: 'ورود',
      register: 'ثبت‌نام'
    },
    en: {
      brand: 'Online Exam Platform',
      nav: [
        { label: 'Home', href: '#home' },
        { label: 'Features', href: '#features' },
        { label: 'Panels', href: '#panels' },
        { label: 'Contact', href: '#contact' }
      ],
      login: 'Login',
      register: 'Register'
    }
  };

  const text = content[language];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-[18px] font-bold text-gray-900">{text.brand}</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {text.nav.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-[14px] text-gray-700 hover:text-purple-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={onLanguageToggle}
              className="px-3 py-1.5 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all text-[14px] font-medium text-gray-700"
            >
              {language === 'fa' ? 'EN' : 'فا'}
            </button>

            {/* Login/Register */}
            <div className="hidden md:flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:text-purple-600 transition-colors">
                <LogIn className="w-4 h-4" />
                {text.login}
              </button>
              <button className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[14px] font-medium hover:shadow-lg transition-all">
                <User className="w-4 h-4" />
                {text.register}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4 mb-4">
              {text.nav.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-[14px] text-gray-700 hover:text-purple-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
              <button className="flex items-center justify-center gap-2 px-4 py-2 text-[14px] text-gray-700 border border-gray-200 rounded-lg">
                <LogIn className="w-4 h-4" />
                {text.login}
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[14px] font-medium">
                <User className="w-4 h-4" />
                {text.register}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
