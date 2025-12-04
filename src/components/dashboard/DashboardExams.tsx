import { Calendar, Clock, Filter, Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface DashboardExamsProps {
  language: 'fa' | 'en';
}

export function DashboardExams({ language }: DashboardExamsProps) {
  const [filter, setFilter] = useState('all');

  const content = {
    fa: {
      title: 'آزمون‌های من',
      subtitle: 'مدیریت و شرکت در آزمون‌ها',
      search: 'جستجوی آزمون...',
      filters: [
        { id: 'all', label: 'همه' },
        { id: 'active', label: 'فعال' },
        { id: 'upcoming', label: 'آینده' },
        { id: 'completed', label: 'تکمیل شده' }
      ],
      exams: [
        {
          id: 1,
          title: 'ریاضیات پایه - فصل ۱ تا ۳',
          date: 'دوشنبه، ۱۵ دی ۱۴۰۳',
          time: '۱۰:۰۰ صبح',
          duration: '۹۰ دقیقه',
          questions: '۳۰ سوال',
          status: 'active',
          timeLeft: '۲ ساعت و ۱۵ دقیقه'
        },
        {
          id: 2,
          title: 'فیزیک عمومی - مکانیک',
          date: 'چهارشنبه، ۱۷ دی ۱۴۰۳',
          time: '۲:۰۰ بعدازظهر',
          duration: '۱۲۰ دقیقه',
          questions: '۴۰ سوال',
          status: 'upcoming',
          timeLeft: null
        },
        {
          id: 3,
          title: 'شیمی آلی - ترکیبات کربنی',
          date: 'جمعه، ۱۹ دی ۱۴۰۳',
          time: '۹:۰۰ صبح',
          duration: '۶۰ دقیقه',
          questions: '۲۵ سوال',
          status: 'upcoming',
          timeLeft: null
        },
        {
          id: 4,
          title: 'زبان انگلیسی - گرامر پیشرفته',
          date: 'یکشنبه، ۱۰ دی ۱۴۰۳',
          time: '۱۱:۰۰ صبح',
          duration: '۹۰ دقیقه',
          questions: '۳۵ سوال',
          status: 'completed',
          score: 92
        }
      ],
      cta: 'شروع آزمون',
      viewResult: 'مشاهده نتیجه',
      timeRemaining: 'زمان باقیمانده'
    },
    en: {
      title: 'My Exams',
      subtitle: 'Manage and participate in exams',
      search: 'Search exams...',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'upcoming', label: 'Upcoming' },
        { id: 'completed', label: 'Completed' }
      ],
      exams: [
        {
          id: 1,
          title: 'Basic Mathematics - Chapters 1-3',
          date: 'Monday, January 15, 2024',
          time: '10:00 AM',
          duration: '90 minutes',
          questions: '30 questions',
          status: 'active',
          timeLeft: '2 hours 15 minutes'
        },
        {
          id: 2,
          title: 'General Physics - Mechanics',
          date: 'Wednesday, January 17, 2024',
          time: '2:00 PM',
          duration: '120 minutes',
          questions: '40 questions',
          status: 'upcoming',
          timeLeft: null
        },
        {
          id: 3,
          title: 'Organic Chemistry - Carbon Compounds',
          date: 'Friday, January 19, 2024',
          time: '9:00 AM',
          duration: '60 minutes',
          questions: '25 questions',
          status: 'upcoming',
          timeLeft: null
        },
        {
          id: 4,
          title: 'English Language - Advanced Grammar',
          date: 'Sunday, January 10, 2024',
          time: '11:00 AM',
          duration: '90 minutes',
          questions: '35 questions',
          status: 'completed',
          score: 92
        }
      ],
      cta: 'Start Exam',
      viewResult: 'View Result',
      timeRemaining: 'Time Remaining'
    }
  };

  const data = content[language];
  const Arrow = language === 'fa' ? ArrowLeft : ArrowRight;

  const filteredExams = filter === 'all' 
    ? data.exams 
    : data.exams.filter(exam => exam.status === filter);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-bold text-gray-900 mb-1">{data.title}</h1>
        <p className="text-[15px] text-gray-600">{data.subtitle}</p>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute top-1/2 -translate-y-1/2 right-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={data.search}
              className="w-full pr-10 pl-4 py-2.5 border border-gray-200 rounded-lg text-[14px] focus:outline-none focus:border-purple-300"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 overflow-x-auto">
            {data.filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all ${
                  filter === f.id
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredExams.map((exam) => (
          <div key={exam.id} className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-purple-300 hover:shadow-lg transition-all">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-[18px] font-bold text-gray-900 flex-1">{exam.title}</h3>
              <span className={`px-3 py-1 rounded-full text-[11px] font-medium ${
                exam.status === 'active' ? 'bg-green-100 text-green-700' :
                exam.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {data.filters.find(f => f.id === exam.status)?.label}
              </span>
            </div>

            {/* Details */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-[14px] text-gray-600">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span>{exam.date}</span>
              </div>
              <div className="flex items-center gap-2 text-[14px] text-gray-600">
                <Clock className="w-4 h-4 text-purple-600" />
                <span>{exam.time} • {exam.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-[14px] text-gray-600">
                <Filter className="w-4 h-4 text-purple-600" />
                <span>{exam.questions}</span>
              </div>
            </div>

            {/* Time Remaining for Active */}
            {exam.status === 'active' && exam.timeLeft && (
              <div className="mb-4 p-3 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg">
                <div className="text-[12px] text-orange-700 font-medium mb-1">{data.timeRemaining}</div>
                <div className="text-[16px] font-bold text-orange-900">{exam.timeLeft}</div>
              </div>
            )}

            {/* Score for Completed */}
            {exam.status === 'completed' && exam.score && (
              <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                <div className="text-[12px] text-green-700 font-medium mb-1">{language === 'fa' ? 'نمره' : 'Score'}</div>
                <div className="text-[24px] font-bold text-green-900">{exam.score}%</div>
              </div>
            )}

            {/* CTA */}
            {exam.status === 'active' && (
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-[14px] font-medium">
                {data.cta}
                <Arrow className="w-4 h-4" />
              </button>
            )}
            {exam.status === 'completed' && (
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-[14px] font-medium">
                {data.viewResult}
                <Arrow className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
