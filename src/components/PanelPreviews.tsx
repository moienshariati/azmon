import { GraduationCap, BookOpen, Building2, ShieldCheck } from 'lucide-react';

interface PanelPreviewsProps {
  language: 'fa' | 'en';
}

export function PanelPreviews({ language }: PanelPreviewsProps) {
  const content = {
    fa: {
      title: 'پنل‌های تخصصی',
      subtitle: 'هر کاربر با رابط کاربری اختصاصی خود',
      panels: [
        {
          icon: GraduationCap,
          title: 'پنل دانشجویان',
          description: 'شرکت در آزمون و مشاهده نتایج',
          features: ['آزمون‌ها', 'نتایج', 'تاریخچه'],
          color: 'from-purple-500 to-purple-700',
          preview: 'student'
        },
        {
          icon: BookOpen,
          title: 'پنل اساتید',
          description: 'ساخت آزمون و گزارش‌گیری',
          features: ['ساخت آزمون', 'بانک سوال', 'تحلیل'],
          color: 'from-blue-500 to-blue-700',
          preview: 'teacher'
        },
        {
          icon: Building2,
          title: 'پنل سازمان‌ها',
          description: 'مدیریت گروه‌ها و آمار',
          features: ['گروه‌ها', 'گزارش کلی', 'آمار'],
          color: 'from-green-500 to-green-700',
          preview: 'organization'
        },
        {
          icon: ShieldCheck,
          title: 'پنل مدیران',
          description: 'کنترل کامل سیستم',
          features: ['کاربران', 'دسترسی', 'تنظیمات'],
          color: 'from-indigo-500 to-indigo-700',
          preview: 'admin'
        }
      ]
    },
    en: {
      title: 'Specialized Panels',
      subtitle: 'Each user with their dedicated interface',
      panels: [
        {
          icon: GraduationCap,
          title: 'Students Panel',
          description: 'Take exams and view results',
          features: ['Exams', 'Results', 'History'],
          color: 'from-purple-500 to-purple-700',
          preview: 'student'
        },
        {
          icon: BookOpen,
          title: 'Teachers Panel',
          description: 'Create exams and reporting',
          features: ['Create Exam', 'Question Bank', 'Analysis'],
          color: 'from-blue-500 to-blue-700',
          preview: 'teacher'
        },
        {
          icon: Building2,
          title: 'Organizations Panel',
          description: 'Manage groups and statistics',
          features: ['Groups', 'Overview', 'Stats'],
          color: 'from-green-500 to-green-700',
          preview: 'organization'
        },
        {
          icon: ShieldCheck,
          title: 'Admin Panel',
          description: 'Full system control',
          features: ['Users', 'Access', 'Settings'],
          color: 'from-indigo-500 to-indigo-700',
          preview: 'admin'
        }
      ]
    }
  };

  const data = content[language];

  return (
    <section className="relative py-[50px] bg-[#F7F8FB] px-[0px]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[32px] leading-[1.3] font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
          <p className="text-[16px] leading-[1.6] text-gray-600 max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.panels.map((panel, index) => {
            const Icon = panel.icon;
            return (
              <div 
                key={index} 
                className="group bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-transparent hover:shadow-2xl transition-all duration-300"
              >
                {/* Preview Thumbnail */}
                <div className={`relative h-32 bg-gradient-to-br ${panel.color} p-4`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  {/* Mini UI Preview */}
                  <div className="relative space-y-2">
                    <div className="flex gap-2">
                      <div className="w-8 h-8 bg-white/30 backdrop-blur-sm rounded-lg"></div>
                      <div className="flex-1 h-8 bg-white/20 backdrop-blur-sm rounded-lg"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-12 bg-white/30 backdrop-blur-sm rounded-lg"></div>
                      <div className="h-12 bg-white/30 backdrop-blur-sm rounded-lg"></div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${panel.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-[18px] font-bold text-gray-900 mb-2">
                    {panel.title}
                  </h3>
                  <p className="text-[14px] text-gray-600 mb-4">
                    {panel.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {panel.features.map((feature, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-[12px] rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
