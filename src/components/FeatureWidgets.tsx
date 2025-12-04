import { FileText, Award, Users, Activity } from 'lucide-react';

interface FeatureWidgetsProps {
  language: 'fa' | 'en';
}

export function FeatureWidgets({ language }: FeatureWidgetsProps) {
  const content = {
    fa: {
      title: 'آمار پلتفرم',
      widgets: [
        { icon: FileText, label: 'آزمون‌های فعال', value: '۵۰۰K+', trend: '+۱۲%', color: 'from-purple-500 to-purple-600' },
        { icon: Award, label: 'گزارش‌های ارائه شده', value: '۲.۵M+', trend: '+۱۸%', color: 'from-blue-500 to-blue-600' },
        { icon: Users, label: 'کاربران فعال', value: '۲۵K+', trend: '+۸%', color: 'from-green-500 to-green-600' },
        { icon: Activity, label: 'پایداری سیستم', value: '۹۹.۹%', trend: '۱۰۰%', color: 'from-indigo-500 to-indigo-600' }
      ]
    },
    en: {
      title: 'Platform Stats',
      widgets: [
        { icon: FileText, label: 'Active Exams', value: '500K+', trend: '+12%', color: 'from-purple-500 to-purple-600' },
        { icon: Award, label: 'Reports Delivered', value: '2.5M+', trend: '+18%', color: 'from-blue-500 to-blue-600' },
        { icon: Users, label: 'Active Users', value: '25K+', trend: '+8%', color: 'from-green-500 to-green-600' },
        { icon: Activity, label: 'System Uptime', value: '99.9%', trend: '100%', color: 'from-indigo-500 to-indigo-600' }
      ]
    }
  };

  const data = content[language];

  return (
    <section className="relative py-[50px] bg-[#F7F8FB] px-[0px]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[32px] leading-[1.3] font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
        </div>

        {/* Widgets Grid - Dashboard Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.widgets.map((widget, index) => {
            const Icon = widget.icon;
            return (
              <div 
                key={index} 
                className="p-6 bg-white rounded-xl border border-gray-200 hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${widget.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <div className="text-[28px] font-bold text-gray-900">{widget.value}</div>
                  <span className="text-[12px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                    {widget.trend}
                  </span>
                </div>
                <div className="text-[14px] text-gray-600">{widget.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
