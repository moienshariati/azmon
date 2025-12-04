import { BarChart3, FileText, User, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface DashboardPreviewProps {
  language: 'fa' | 'en';
}

export function DashboardPreview({ language }: DashboardPreviewProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const content = {
    fa: {
      title: 'پیش‌نمای پنل کاربری',
      subtitle: 'تجربه کاربری مدرن و حرفه‌ای برای مدیریت آزمون‌ها',
      slides: [
        {
          id: 'results',
          title: 'نمودار نتایج',
          icon: BarChart3,
          description: 'تحلیل دقیق عملکرد با نمودارهای تعاملی'
        },
        {
          id: 'exams',
          title: 'کارت آزمون',
          icon: FileText,
          description: 'مدیریت آزمون‌ها با رابط کاربری ساده'
        },
        {
          id: 'profile',
          title: 'پروفایل',
          icon: User,
          description: 'مشاهده اطلاعات و تاریخچه شخصی'
        },
        {
          id: 'analytics',
          title: 'گزارش تحلیلی',
          icon: Award,
          description: 'گزارش‌های جامع و قابل دانلود'
        }
      ]
    },
    en: {
      title: 'Dashboard Preview',
      subtitle: 'Modern and professional user experience for exam management',
      slides: [
        {
          id: 'results',
          title: 'Results Chart',
          icon: BarChart3,
          description: 'Accurate performance analysis with interactive charts'
        },
        {
          id: 'exams',
          title: 'Exam Card',
          icon: FileText,
          description: 'Manage exams with simple user interface'
        },
        {
          id: 'profile',
          title: 'Profile',
          icon: User,
          description: 'View personal information and history'
        },
        {
          id: 'analytics',
          title: 'Analytics Report',
          icon: Award,
          description: 'Comprehensive and downloadable reports'
        }
      ]
    }
  };

  const data = content[language];
  const Arrow = language === 'fa' ? ChevronLeft : ChevronRight;
  const BackArrow = language === 'fa' ? ChevronRight : ChevronLeft;

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % data.slides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + data.slides.length) % data.slides.length);

  return (
    <section className="relative py-[50px] bg-white overflow-hidden px-[0px]">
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

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Preview Card */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left: Description */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  {data.slides.map((slide, index) => {
                    const Icon = slide.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => setActiveSlide(index)}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                          activeSlide === index
                            ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg scale-110'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </button>
                    );
                  })}
                </div>
                <h3 className="text-[28px] font-bold text-gray-900 mb-3">
                  {data.slides[activeSlide].title}
                </h3>
                <p className="text-[16px] text-gray-600 mb-6">
                  {data.slides[activeSlide].description}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-lg border-2 border-gray-200 flex items-center justify-center hover:border-purple-300 hover:bg-purple-50 transition-all"
                  >
                    <BackArrow className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-lg border-2 border-gray-200 flex items-center justify-center hover:border-purple-300 hover:bg-purple-50 transition-all"
                  >
                    <Arrow className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
              </div>

              {/* Right: Preview */}
              <div className="relative">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-6 min-h-[320px] shadow-inner">
                  {data.slides[activeSlide].id === 'results' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[14px] font-bold text-gray-900">
                          {language === 'fa' ? 'نمودار عملکرد' : 'Performance Chart'}
                        </span>
                      </div>
                      <div className="h-48 flex items-end justify-between gap-2">
                        {Array.from({ length: 10 }).map((_, i) => {
                          const height = Math.random() * 60 + 30;
                          return (
                            <div 
                              key={i}
                              className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t opacity-80 hover:opacity-100 transition-all"
                              style={{ height: `${height}%` }}
                            ></div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {data.slides[activeSlide].id === 'exams' && (
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <div key={i} className="p-4 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-bold text-gray-900">
                              {language === 'fa' ? `آزمون ${i}` : `Exam ${i}`}
                            </span>
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-[11px] rounded">
                              {language === 'fa' ? 'فعال' : 'Active'}
                            </span>
                          </div>
                          <div className="text-[12px] text-gray-600">
                            {language === 'fa' ? '۹۰ دقیقه • ۳۰ سوال' : '90 min • 30 questions'}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {data.slides[activeSlide].id === 'profile' && (
                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
                        <User className="w-10 h-10 text-white" />
                      </div>
                      <div className="text-[18px] font-bold text-gray-900 mb-1">
                        {language === 'fa' ? 'علی احمدی' : 'Ali Ahmadi'}
                      </div>
                      <div className="text-[13px] text-gray-600 mb-4">
                        {language === 'fa' ? 'دانشجو' : 'Student'}
                      </div>
                      <div className="grid grid-cols-2 gap-4 w-full">
                        {[
                          { label: language === 'fa' ? 'آزمون‌ها' : 'Exams', value: '24' },
                          { label: language === 'fa' ? 'میانگین' : 'Average', value: '85%' }
                        ].map((stat, index) => (
                          <div key={index} className="p-3 bg-white rounded-lg border border-gray-200">
                            <div className="text-[18px] font-bold text-purple-600">{stat.value}</div>
                            <div className="text-[11px] text-gray-600">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {data.slides[activeSlide].id === 'analytics' && (
                    <div className="space-y-4">
                      <div className="text-[14px] font-bold text-gray-900 mb-4">
                        {language === 'fa' ? 'آخرین نتایج' : 'Recent Results'}
                      </div>
                      {[92, 88, 76].map((score, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                          <span className="text-[13px] text-gray-700">
                            {language === 'fa' ? `آزمون ${index + 1}` : `Exam ${index + 1}`}
                          </span>
                          <span className="text-[16px] font-bold text-purple-600">{score}%</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full blur-3xl opacity-20"></div>
        </div>
      </div>
    </section>
  );
}
