import { ArrowLeft, ArrowRight, Sparkles, Zap, Shield, Globe } from 'lucide-react';

interface HeroProps {
  language: 'fa' | 'en';
  onNavigateToDashboard?: () => void;
}

export function Hero({ language, onNavigateToDashboard }: HeroProps) {
  const content = {
    fa: {
      badge: 'سامانه آزمون آنلاین',
      title: 'برگزاری آزمون آنلاین با گزارش‌دهی لحظه‌ای',
      subtitle: 'پلتفرم امن و سریع برای اجرای آزمون، تصحیح خودکار و ارائه نتایج فوری',
      features: [
        { icon: Zap, label: 'سرعت بالا' },
        { icon: Shield, label: 'امنیت تضمین شده' },
        { icon: Globe, label: 'دوزبانه' }
      ],
      cta1: 'ورود به پنل آزمون',
      cta2: 'ساخت اولین آزمون'
    },
    en: {
      badge: 'Online Exam Platform',
      title: 'Online Exam Execution with Instant Reporting',
      subtitle: 'Secure and fast platform for exam execution, auto-grading, and instant results',
      features: [
        { icon: Zap, label: 'High Speed' },
        { icon: Shield, label: 'Guaranteed Security' },
        { icon: Globe, label: 'Bilingual' }
      ],
      cta1: 'Access Exam Panel',
      cta2: 'Create First Exam'
    }
  };

  const text = content[language];
  const Arrow = language === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.15),transparent_50%)] animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.15),transparent_50%)] animate-pulse"></div>

      <div className="container-custom relative pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-right">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-purple-200 shadow-sm mb-8">
              <Globe className="w-4 h-4 text-purple-600" />
              <span className="text-[13px] text-purple-700 font-medium">{text.badge}</span>
            </div>

            {/* Hero Title */}
            <h1 className="text-[54px] leading-[1.1] font-bold text-gray-900 mb-6">
              {text.title}
            </h1>

            {/* Subtitle */}
            <p className="text-[18px] leading-[1.6] text-gray-600 mb-8">
              {text.subtitle}
            </p>

            {/* Features Pills */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-10">
              {text.features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                    <Icon className="w-4 h-4 text-purple-600" />
                    <span className="text-[13px] text-gray-700 font-medium">{feature.label}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={onNavigateToDashboard}
                className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <span className="text-[16px] font-medium">{text.cta1}</span>
                <Arrow className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300">
                <span className="text-[16px] font-medium">{text.cta2}</span>
              </button>
            </div>
          </div>

          {/* Right: Dashboard Mockup Preview */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Dashboard Card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 transform hover:scale-105 transition-all duration-500">
                {/* Mini Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600"></div>
                    <span className="text-[13px] font-bold text-gray-900">{language === 'fa' ? 'داشبورد' : 'Dashboard'}</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>
                </div>

                {/* Stats Mini Widgets */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: language === 'fa' ? 'آزمون‌ها' : 'Exams', value: '24', color: 'from-purple-500 to-purple-600' },
                    { label: language === 'fa' ? 'نمره میانگین' : 'Avg Score', value: '85%', color: 'from-blue-500 to-blue-600' }
                  ].map((stat, index) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} mb-2`}></div>
                      <div className="text-[20px] font-bold text-gray-900">{stat.value}</div>
                      <div className="text-[11px] text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Chart Preview */}
                <div className="h-32 flex items-end justify-between gap-1">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const height = Math.random() * 60 + 30;
                    return (
                      <div 
                        key={i}
                        className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t opacity-70 hover:opacity-100 transition-all"
                        style={{ height: `${height}%` }}
                      ></div>
                    );
                  })}
                </div>
              </div>

              {/* Floating Mini Cards */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-xl shadow-lg border border-gray-200 p-3 animate-bounce">
                <div className="w-full h-full bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center text-[24px]">
                  ✓
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-28 h-20 bg-white rounded-xl shadow-lg border border-gray-200 p-3">
                <div className="text-[10px] text-gray-600 mb-1">{language === 'fa' ? 'آخرین نتیجه' : 'Latest Result'}</div>
                <div className="text-[18px] font-bold text-purple-600">92%</div>
              </div>
            </div>

            {/* Glow Effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 blur-3xl opacity-20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}