import { TrendingUp, Users, CheckCircle2, Clock } from 'lucide-react';

interface StatsProps {
  language: 'fa' | 'en';
}

export function Stats({ language }: StatsProps) {
  const content = {
    fa: {
      stats: [
        { icon: Users, value: '۲۵,۰۰۰+', label: 'کاربر فعال' },
        { icon: CheckCircle2, value: '۵۰۰K+', label: 'آزمون برگزار شده' },
        { icon: TrendingUp, value: '۹۹.۵%', label: 'نرخ موفقیت' },
        { icon: Clock, value: '< ۲ ثانیه', label: 'زمان پردازش' }
      ]
    },
    en: {
      stats: [
        { icon: Users, value: '25,000+', label: 'Active Users' },
        { icon: CheckCircle2, value: '500K+', label: 'Exams Conducted' },
        { icon: TrendingUp, value: '99.5%', label: 'Success Rate' },
        { icon: Clock, value: '< 2 sec', label: 'Processing Time' }
      ]
    }
  };

  const data = content[language];

  return (
    <section className="relative py-[50px] bg-white px-[0px]">
      <div className="container-custom">
        <div className="grid-12">
          {data.stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="col-span-12 sm:col-span-6 lg:col-span-3">
                <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-[28px] font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-[14px] text-gray-600 text-center">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}