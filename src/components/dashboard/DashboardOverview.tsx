import { FileText, CheckCircle2, TrendingUp, Award, Clock, ArrowLeft, ArrowRight } from 'lucide-react';

interface DashboardOverviewProps {
  language: 'fa' | 'en';
}

export function DashboardOverview({ language }: DashboardOverviewProps) {
  const content = {
    fa: {
      title: 'داشبورد',
      subtitle: 'خوش آمدید، علی احمدی',
      stats: [
        { icon: FileText, label: 'آزمون‌های در انتظار', value: '۳', color: 'from-purple-500 to-purple-600' },
        { icon: CheckCircle2, label: 'آزمون‌های تکمیل شده', value: '۱۸', color: 'from-blue-500 to-blue-600' },
        { icon: TrendingUp, label: 'میانگین عملکرد', value: '۸۵%', color: 'from-green-500 to-green-600' },
        { icon: Award, label: 'آخرین نتیجه', value: '۹۲%', color: 'from-indigo-500 to-indigo-600' }
      ],
      upcomingExams: {
        title: 'آزمون‌های پیش‌رو',
        exams: [
          { id: 1, title: 'ریاضیات پایه', date: 'دوشنبه، ۱۵ دی', time: '۱۰:۰۰', duration: '۹۰ دقیقه', status: 'active' },
          { id: 2, title: 'فیزیک عمومی', date: 'چهارشنبه، ۱۷ دی', time: '۱۴:۰۰', duration: '۱۲۰ دقیقه', status: 'upcoming' },
          { id: 3, title: 'شیمی آلی', date: 'جمعه، ۱۹ دی', time: '۹:۰۰', duration: '۶۰ دقیقه', status: 'upcoming' }
        ],
        cta: 'شروع آزمون',
        viewAll: 'مشاهده همه'
      },
      recentResults: {
        title: 'آخرین نتایج',
        results: [
          { exam: 'زبان انگلیسی', score: 92, date: '۱۰ دی', status: 'excellent' },
          { exam: 'علوم کامپیوتر', score: 88, date: '۸ دی', status: 'good' },
          { exam: 'ادبیات فارسی', score: 76, date: '۵ دی', status: 'pass' }
        ]
      },
      quickActions: {
        title: 'دسترسی سریع',
        actions: [
          { label: 'آزمون جدید', icon: FileText },
          { label: 'کارنامه‌ها', icon: Award },
          { label: 'تحلیل عملکرد', icon: TrendingUp }
        ]
      }
    },
    en: {
      title: 'Dashboard',
      subtitle: 'Welcome, Ali Ahmadi',
      stats: [
        { icon: FileText, label: 'Pending Exams', value: '3', color: 'from-purple-500 to-purple-600' },
        { icon: CheckCircle2, label: 'Completed Exams', value: '18', color: 'from-blue-500 to-blue-600' },
        { icon: TrendingUp, label: 'Average Performance', value: '85%', color: 'from-green-500 to-green-600' },
        { icon: Award, label: 'Latest Result', value: '92%', color: 'from-indigo-500 to-indigo-600' }
      ],
      upcomingExams: {
        title: 'Upcoming Exams',
        exams: [
          { id: 1, title: 'Basic Mathematics', date: 'Monday, Jan 15', time: '10:00', duration: '90 min', status: 'active' },
          { id: 2, title: 'General Physics', date: 'Wednesday, Jan 17', time: '14:00', duration: '120 min', status: 'upcoming' },
          { id: 3, title: 'Organic Chemistry', date: 'Friday, Jan 19', time: '09:00', duration: '60 min', status: 'upcoming' }
        ],
        cta: 'Start Exam',
        viewAll: 'View All'
      },
      recentResults: {
        title: 'Recent Results',
        results: [
          { exam: 'English Language', score: 92, date: 'Jan 10', status: 'excellent' },
          { exam: 'Computer Science', score: 88, date: 'Jan 8', status: 'good' },
          { exam: 'Persian Literature', score: 76, date: 'Jan 5', status: 'pass' }
        ]
      },
      quickActions: {
        title: 'Quick Actions',
        actions: [
          { label: 'New Exam', icon: FileText },
          { label: 'Score Reports', icon: Award },
          { label: 'Performance', icon: TrendingUp }
        ]
      }
    }
  };

  const data = content[language];
  const Arrow = language === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-bold text-gray-900 mb-1">{data.title}</h1>
        <p className="text-[15px] text-gray-600">{data.subtitle}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="p-6 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-[24px] font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-[13px] text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Exams */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-bold text-gray-900">{data.upcomingExams.title}</h2>
              <button className="text-[13px] text-purple-600 hover:text-purple-700 font-medium">
                {data.upcomingExams.viewAll}
              </button>
            </div>
            <div className="space-y-4">
              {data.upcomingExams.exams.map((exam) => (
                <div key={exam.id} className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[16px] font-bold text-gray-900">{exam.title}</h3>
                    {exam.status === 'active' && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-[11px] font-medium rounded-full">
                        {language === 'fa' ? 'فعال' : 'Active'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-[13px] text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {exam.time}
                    </span>
                    <span>{exam.date}</span>
                    <span>• {exam.duration}</span>
                  </div>
                  {exam.status === 'active' && (
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-[14px] font-medium">
                      {data.upcomingExams.cta}
                      <Arrow className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Results & Quick Actions */}
        <div className="space-y-6">
          {/* Recent Results */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-[18px] font-bold text-gray-900 mb-4">{data.recentResults.title}</h2>
            <div className="space-y-3">
              {data.recentResults.results.map((result, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-gray-900">{result.exam}</span>
                    <span className="text-[16px] font-bold text-purple-600">{result.score}%</span>
                  </div>
                  <span className="text-[11px] text-gray-500">{result.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-[18px] font-bold text-gray-900 mb-4">{data.quickActions.title}</h2>
            <div className="space-y-3">
              {data.quickActions.actions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <button key={index} className="w-full flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-[14px] text-gray-700">
                    <Icon className="w-5 h-5 text-purple-600" />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
