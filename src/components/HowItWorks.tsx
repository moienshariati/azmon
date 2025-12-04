import { UserPlus, FileEdit, Users, BarChart3 } from 'lucide-react';

interface HowItWorksProps {
  language: 'fa' | 'en';
}

export function HowItWorks({ language }: HowItWorksProps) {
  const content = {
    fa: {
      title: 'چگونه کار می‌کند',
      subtitle: 'مسیر ساده و سریع از ثبت‌نام تا دریافت گزارش',
      steps: [
        {
          number: '۱',
          icon: UserPlus,
          title: 'ثبت‌نام و ورود',
          description: 'ایجاد حساب کاربری',
          color: 'from-purple-500 to-purple-600'
        },
        {
          number: '۲',
          icon: FileEdit,
          title: 'ایجاد آزمون',
          description: 'طراحی آزمون با ابزارهای هوشمند',
          color: 'from-blue-500 to-blue-600'
        },
        {
          number: '۳',
          icon: Users,
          title: 'شرکت کاربران',
          description: 'دعوت و شرکت دانشجویان در آزمون',
          color: 'from-green-500 to-green-600'
        },
        {
          number: '۴',
          icon: BarChart3,
          title: 'دریافت گزارش لحظه‌ای',
          description: 'تحلیل نتایج و گزارش‌های جامع',
          color: 'from-indigo-500 to-indigo-600'
        }
      ]
    },
    en: {
      title: 'How It Works',
      subtitle: 'Simple and fast path from registration to receiving reports',
      steps: [
        {
          number: '1',
          icon: UserPlus,
          title: 'Sign Up & Login',
          description: 'Create User Account',
          color: 'from-purple-500 to-purple-600'
        },
        {
          number: '2',
          icon: FileEdit,
          title: 'Create Exam',
          description: 'Design exam with smart tools',
          color: 'from-blue-500 to-blue-600'
        },
        {
          number: '3',
          icon: Users,
          title: 'User Participation',
          description: 'Invite and students take the exam',
          color: 'from-green-500 to-green-600'
        },
        {
          number: '4',
          icon: BarChart3,
          title: 'Get Instant Report',
          description: 'Analyze results and reports',
          color: 'from-indigo-500 to-indigo-600'
        }
      ]
    }
  };

  const data = content[language];

  return (
    <section className="relative py-[50px] bg-white px-[0px]">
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

        {/* Timeline Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-200 via-blue-200 to-indigo-200"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Card */}
                  <div className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-purple-300 hover:shadow-xl transition-all duration-300">
                    {/* Step Number Badge */}
                    <div className="absolute -top-4 right-1/2 translate-x-1/2">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                        <span className="text-[18px] font-bold text-white">{step.number}</span>
                      </div>
                    </div>

                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 mt-6 shadow-md`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-[18px] font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[14px] text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow (Desktop) */}
                  {index < data.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-20 -right-4 z-10">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-md`}>
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={language === 'fa' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}