import { ReactNode, useState } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  User, 
  Settings, 
  HelpCircle,
  Bell,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Award
} from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  language: 'fa' | 'en';
  onLanguageToggle: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function DashboardLayout({ children, language, onLanguageToggle, currentPage, onNavigate }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const content = {
    fa: {
      brand: 'سامانه آزمون',
      menu: [
        { id: 'overview', label: 'داشبورد', icon: LayoutDashboard },
        { id: 'exams', label: 'آزمون‌ها', icon: FileText },
        { id: 'results', label: 'نتایج و کارنامه', icon: Award },
        { id: 'analytics', label: 'گزارش تحلیلی', icon: BarChart3 },
        { id: 'profile', label: 'پروفایل من', icon: User },
        { id: 'settings', label: 'تنظیمات', icon: Settings },
        { id: 'support', label: 'پشتیبانی', icon: HelpCircle }
      ],
      user: {
        name: 'علی احمدی',
        role: 'دانشجو',
        profile: 'پروفایل',
        logout: 'خروج'
      }
    },
    en: {
      brand: 'Exam Platform',
      menu: [
        { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'exams', label: 'My Exams', icon: FileText },
        { id: 'results', label: 'Results & Reports', icon: Award },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'support', label: 'Support', icon: HelpCircle }
      ],
      user: {
        name: 'Ali Ahmadi',
        role: 'Student',
        profile: 'Profile',
        logout: 'Logout'
      }
    }
  };

  const text = content[language];

  return (
    <div className={`min-h-screen bg-[#F7F8FB] ${language === 'fa' ? 'rtl' : 'ltr'}`} dir={language === 'fa' ? 'rtl' : 'ltr'}>
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-white border-b border-gray-200 shadow-sm">
        <div className="h-full px-6 flex items-center justify-between">
          {/* Left: Menu Toggle + Brand */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-[16px] font-bold text-gray-900 hidden sm:block">{text.brand}</span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={onLanguageToggle}
              className="px-3 py-1.5 text-[13px] font-medium text-gray-700 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all"
            >
              {language === 'fa' ? 'EN' : 'فا'}
            </button>

            {/* Notifications */}
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <span className="text-[13px] font-bold text-white">
                    {language === 'fa' ? 'ع' : 'A'}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-600 hidden sm:block" />
              </button>

              {/* User Dropdown */}
              {userMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="text-[14px] font-bold text-gray-900">{text.user.name}</div>
                    <div className="text-[12px] text-gray-600">{text.user.role}</div>
                  </div>
                  <button
                    onClick={() => { onNavigate('profile'); setUserMenuOpen(false); }}
                    className="w-full px-4 py-2 text-[13px] text-gray-700 hover:bg-gray-50 flex items-center gap-2 text-right"
                  >
                    <User className="w-4 h-4" />
                    {text.user.profile}
                  </button>
                  <button className="w-full px-4 py-2 text-[13px] text-red-600 hover:bg-red-50 flex items-center gap-2 text-right">
                    <LogOut className="w-4 h-4" />
                    {text.user.logout}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`fixed top-16 ${language === 'fa' ? 'right-0' : 'left-0'} bottom-0 w-64 bg-white border-${language === 'fa' ? 'l' : 'r'} border-gray-200 transition-transform duration-300 z-30 ${sidebarOpen ? 'translate-x-0' : language === 'fa' ? 'translate-x-full' : '-translate-x-full'} lg:translate-x-0`}>
        <nav className="p-4 space-y-1">
          {text.menu.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[14px] transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`pt-16 ${language === 'fa' ? 'lg:pr-64' : 'lg:pl-64'} transition-all duration-300`}>
        <div className="p-6">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/20 z-20 lg:hidden"
        ></div>
      )}
    </div>
  );
}
