import { Lock, Shield, Bell, Globe, Smartphone } from 'lucide-react';

interface DashboardSettingsProps {
  language: 'fa' | 'en';
}

export function DashboardSettings({ language }: DashboardSettingsProps) {
  const content = {
    fa: {
      title: 'تنظیمات',
      subtitle: 'امنیت، دسترسی و تنظیمات سیستم',
      sections: {
        security: {
          title: 'امنیت حساب',
          items: [
            { label: 'تغییر رمز عبور', description: 'آخرین تغییر: ۲ ماه پیش', action: 'تغییر' },
            { label: 'احراز هویت دو مرحله‌ای', description: 'امنیت بیشتر با 2FA', action: 'فعال‌سازی' },
            { label: 'تایید ایمیل', description: 'ali.ahmadi@example.com', action: 'تایید شده' }
          ]
        },
        notifications: {
          title: 'اعلان‌ها',
          items: [
            { label: 'اعلان‌های ایمیل', enabled: true },
            { label: 'اعلان‌های موبایل', enabled: false },
            { label: 'اعلان آزمون‌های جدید', enabled: true },
            { label: 'اعلان نتایج', enabled: true }
          ]
        },
        sessions: {
          title: 'نشست‌های فعال',
          items: [
            { device: 'Chrome - Windows', location: 'تهران، ایران', time: 'فعال', current: true },
            { device: 'Safari - iPhone', location: 'تهران، ایران', time: '۲ ساعت پیش', current: false },
            { device: 'Firefox - MacOS', location: 'اصفهان، ایران', time: '۱ روز پیش', current: false }
          ]
        }
      },
      save: 'ذخیره تغییرات',
      revokeAll: 'لغو همه نشست‌ها'
    },
    en: {
      title: 'Settings',
      subtitle: 'Security, access and system settings',
      sections: {
        security: {
          title: 'Account Security',
          items: [
            { label: 'Change Password', description: 'Last changed: 2 months ago', action: 'Change' },
            { label: 'Two-Factor Authentication', description: 'Enhanced security with 2FA', action: 'Enable' },
            { label: 'Email Verification', description: 'ali.ahmadi@example.com', action: 'Verified' }
          ]
        },
        notifications: {
          title: 'Notifications',
          items: [
            { label: 'Email Notifications', enabled: true },
            { label: 'Mobile Notifications', enabled: false },
            { label: 'New Exam Alerts', enabled: true },
            { label: 'Results Alerts', enabled: true }
          ]
        },
        sessions: {
          title: 'Active Sessions',
          items: [
            { device: 'Chrome - Windows', location: 'Tehran, Iran', time: 'Active now', current: true },
            { device: 'Safari - iPhone', location: 'Tehran, Iran', time: '2 hours ago', current: false },
            { device: 'Firefox - MacOS', location: 'Isfahan, Iran', time: '1 day ago', current: false }
          ]
        }
      },
      save: 'Save Changes',
      revokeAll: 'Revoke All Sessions'
    }
  };

  const data = content[language];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-bold text-gray-900 mb-1">{data.title}</h1>
        <p className="text-[15px] text-gray-600">{data.subtitle}</p>
      </div>

      {/* Security Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
            <Lock className="w-5 h-5 text-purple-600" />
          </div>
          <h2 className="text-[20px] font-bold text-gray-900">{data.sections.security.title}</h2>
        </div>
        <div className="space-y-4">
          {data.sections.security.items.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-all">
              <div>
                <div className="text-[15px] font-medium text-gray-900 mb-1">{item.label}</div>
                <div className="text-[13px] text-gray-600">{item.description}</div>
              </div>
              <button className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-all ${
                item.action === 'تایید شده' || item.action === 'Verified'
                  ? 'bg-green-100 text-green-700'
                  : 'border border-purple-600 text-purple-600 hover:bg-purple-50'
              }`}>
                {item.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
            <Bell className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-[20px] font-bold text-gray-900">{data.sections.notifications.title}</h2>
        </div>
        <div className="space-y-4">
          {data.sections.notifications.items.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <span className="text-[15px] text-gray-900">{item.label}</span>
              <button
                className={`relative w-12 h-6 rounded-full transition-all ${
                  item.enabled ? 'bg-gradient-to-r from-purple-600 to-blue-600' : 'bg-gray-300'
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                  item.enabled ? (language === 'fa' ? 'left-1' : 'right-1') : (language === 'fa' ? 'right-1' : 'left-1')
                }`}></div>
              </button>
            </div>
          ))}
        </div>
        <button className="mt-6 w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-[14px] font-medium">
          {data.save}
        </button>
      </div>

      {/* Sessions Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-[20px] font-bold text-gray-900">{data.sections.sessions.title}</h2>
        </div>
        <div className="space-y-4 mb-6">
          {data.sections.sessions.items.map((session, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 ${
              session.current ? 'border-purple-300 bg-purple-50' : 'border-gray-200'
            }`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[15px] font-medium text-gray-900">{session.device}</span>
                    {session.current && (
                      <span className="px-2 py-0.5 bg-purple-600 text-white text-[10px] font-medium rounded">
                        {language === 'fa' ? 'فعلی' : 'Current'}
                      </span>
                    )}
                  </div>
                  <div className="text-[13px] text-gray-600">{session.location}</div>
                  <div className="text-[12px] text-gray-500 mt-1">{session.time}</div>
                </div>
                {!session.current && (
                  <button className="text-[13px] text-red-600 hover:text-red-700 font-medium">
                    {language === 'fa' ? 'لغو' : 'Revoke'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <button className="w-full px-4 py-3 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-all text-[14px] font-medium">
          {data.revokeAll}
        </button>
      </div>
    </div>
  );
}
