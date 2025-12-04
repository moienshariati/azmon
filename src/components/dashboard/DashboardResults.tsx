import { Download, TrendingUp, Award } from 'lucide-react';

interface DashboardResultsProps {
  language: 'fa' | 'en';
}

export function DashboardResults({ language }: DashboardResultsProps) {
  const content = {
    fa: {
      title: 'نتایج و کارنامه‌ها',
      subtitle: 'تحلیل عملکرد و مشاهده کارنامه‌های آزمون',
      downloadPDF: 'دانلود PDF',
      performanceChart: 'نمودار عملکرد',
      recentExams: 'آخرین آزمون‌ها',
      results: [
        {
          id: 1,
          title: 'زبان انگلیسی - گرامر پیشرفته',
          date: 'یکشنبه، ۱۰ دی ۱۴۰۳',
          score: 92,
          totalScore: 100,
          rank: 5,
          totalParticipants: 120,
          metrics: [
            { label: 'دقت پاسخ‌ها', value: 94 },
            { label: 'سرعت', value: 88 },
            { label: 'درک مطلب', value: 95 }
          ]
        },
        {
          id: 2,
          title: 'علوم کامپیوتر - الگوریتم‌ها',
          date: 'چهارشنبه، ۸ دی ۱۴۰۳',
          score: 88,
          totalScore: 100,
          rank: 12,
          totalParticipants: 95,
          metrics: [
            { label: 'دقت پاسخ‌ها', value: 90 },
            { label: 'سرعت', value: 85 },
            { label: 'درک مطلب', value: 89 }
          ]
        },
        {
          id: 3,
          title: 'ادبیات فارسی - شعر معاصر',
          date: 'شنبه، ۵ دی ۱۴۰۳',
          score: 76,
          totalScore: 100,
          rank: 28,
          totalParticipants: 110,
          metrics: [
            { label: 'دقت پاسخ‌ها', value: 78 },
            { label: 'سرعت', value: 72 },
            { label: 'درک مطلب', value: 80 }
          ]
        }
      ]
    },
    en: {
      title: 'Results & Reports',
      subtitle: 'Performance analysis and exam score reports',
      downloadPDF: 'Download PDF',
      performanceChart: 'Performance Chart',
      recentExams: 'Recent Exams',
      results: [
        {
          id: 1,
          title: 'English Language - Advanced Grammar',
          date: 'Sunday, January 10, 2024',
          score: 92,
          totalScore: 100,
          rank: 5,
          totalParticipants: 120,
          metrics: [
            { label: 'Answer Accuracy', value: 94 },
            { label: 'Speed', value: 88 },
            { label: 'Comprehension', value: 95 }
          ]
        },
        {
          id: 2,
          title: 'Computer Science - Algorithms',
          date: 'Wednesday, January 8, 2024',
          score: 88,
          totalScore: 100,
          rank: 12,
          totalParticipants: 95,
          metrics: [
            { label: 'Answer Accuracy', value: 90 },
            { label: 'Speed', value: 85 },
            { label: 'Comprehension', value: 89 }
          ]
        },
        {
          id: 3,
          title: 'Persian Literature - Modern Poetry',
          date: 'Saturday, January 5, 2024',
          score: 76,
          totalScore: 100,
          rank: 28,
          totalParticipants: 110,
          metrics: [
            { label: 'Answer Accuracy', value: 78 },
            { label: 'Speed', value: 72 },
            { label: 'Comprehension', value: 80 }
          ]
        }
      ]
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

      {/* Performance Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-bold text-gray-900">{data.performanceChart}</h2>
          <TrendingUp className="w-6 h-6 text-purple-600" />
        </div>
        <div className="h-64 flex items-end justify-between gap-2">
          {Array.from({ length: 12 }).map((_, i) => {
            const height = Math.random() * 60 + 30;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-[10px] text-gray-500">
                  {language === 'fa' ? `${i + 1}` : `M${i + 1}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Results */}
      <div>
        <h2 className="text-[20px] font-bold text-gray-900 mb-4">{data.recentExams}</h2>
        <div className="space-y-4">
          {data.results.map((result) => (
            <div key={result.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-[18px] font-bold text-gray-900 mb-1">{result.title}</h3>
                  <p className="text-[13px] text-gray-600">{result.date}</p>
                </div>
                <div className="flex gap-3">
                  <div className="text-center px-6 py-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                    <div className="text-[24px] font-bold text-purple-900">{result.score}</div>
                    <div className="text-[11px] text-purple-700">{language === 'fa' ? 'نمره' : 'Score'}</div>
                  </div>
                  <div className="text-center px-6 py-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="text-[24px] font-bold text-green-900">{result.rank}</div>
                    <div className="text-[11px] text-green-700">{language === 'fa' ? 'رتبه' : 'Rank'}</div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-4 mb-6">
                {result.metrics.map((metric, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[14px] font-medium text-gray-700">{metric.label}</span>
                      <span className="text-[14px] font-bold text-gray-900">{metric.value}%</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-500"
                        style={{ width: `${metric.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-[13px] text-gray-600">
                  {language === 'fa' ? `${result.totalParticipants} شرکت‌کننده` : `${result.totalParticipants} participants`}
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-[13px] font-medium text-gray-700">
                  <Download className="w-4 h-4" />
                  {data.downloadPDF}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
