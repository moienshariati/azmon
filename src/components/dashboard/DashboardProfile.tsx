import { User, Mail, Phone, MapPin, Calendar, Award, TrendingUp, Edit } from 'lucide-react';

interface DashboardProfileProps {
  language: 'fa' | 'en';
}

export function DashboardProfile({ language }: DashboardProfileProps) {
  const content = {
    fa: {
      title: 'پروفایل من',
      subtitle: 'مشاهده و ویرایش اطلاعات شخصی',
      edit: 'ویرایش پروفایل',
      personalInfo: {
        title: 'اطلاعات شخصی',
        name: 'علی احمدی',
        email: 'ali.ahmadi@example.com',
        phone: '۰۹۱۲۳۴۵۶۷۸۹',
        location: 'تهران، ایران',
        joined: 'عضویت از: مهر ۱۴۰۳'
      },
      stats: {
        title: 'آمار عملکرد',
        items: [
          { icon: Award, label: 'مجموع آزمون‌ها', value: '۲۴' },
          { icon: TrendingUp, label: 'میانگین نمره', value: '۸۵%' },
          { icon: Award, label: 'بهترین رتبه', value: '۳' }
        ]
      },
      examHistory: {
        title: 'تاریخچه آزمون‌ها',
        headers: ['عنوان آزمون', 'تاریخ', 'نمره', 'رتبه'],
        exams: [
          { title: 'زبان انگلیسی', date: '۱۰ دی', score: '۹۲%', rank: '۵' },
          { title: 'علوم کامپیوتر', date: '۸ دی', score: '۸۸%', rank: '۱۲' },
          { title: 'ادبیات فارسی', date: '۵ دی', score: '۷۶%', rank: '۲۸' },
          { title: 'ریاضیات پایه', date: '۱ دی', score: '۸۵%', rank: '۱۵' }
        ]
      },
      achievements: {
        title: 'نشان‌های کسب شده',
        badges: [
          { name: 'اولین آزمون', icon: '🎯' },
          { name: 'نمره ۹۰+', icon: '🏆' },
          { name: 'شرکت مداوم', icon: '⭐' },
          { name: 'رتبه برتر', icon: '👑' }
        ]
      }
    },
    en: {
      title: 'My Profile',
      subtitle: 'View and edit personal information',
      edit: 'Edit Profile',
      personalInfo: {
        title: 'Personal Information',
        name: 'Ali Ahmadi',
        email: 'ali.ahmadi@example.com',
        phone: '+98 912 345 6789',
        location: 'Tehran, Iran',
        joined: 'Joined: October 2024'
      },
      stats: {
        title: 'Performance Stats',
        items: [
          { icon: Award, label: 'Total Exams', value: '24' },
          { icon: TrendingUp, label: 'Average Score', value: '85%' },
          { icon: Award, label: 'Best Rank', value: '3' }
        ]
      },
      examHistory: {
        title: 'Exam History',
        headers: ['Exam Title', 'Date', 'Score', 'Rank'],
        exams: [
          { title: 'English Language', date: 'Jan 10', score: '92%', rank: '5' },
          { title: 'Computer Science', date: 'Jan 8', score: '88%', rank: '12' },
          { title: 'Persian Literature', date: 'Jan 5', score: '76%', rank: '28' },
          { title: 'Basic Mathematics', date: 'Jan 1', score: '85%', rank: '15' }
        ]
      },
      achievements: {
        title: 'Achievements',
        badges: [
          { name: 'First Exam', icon: '🎯' },
          { name: 'Score 90+', icon: '🏆' },
          { name: 'Consistent', icon: '⭐' },
          { name: 'Top Rank', icon: '👑' }
        ]
      }
    }
  };

  const data = content[language];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-gray-900 mb-1">{data.title}</h1>
          <p className="text-[15px] text-gray-600">{data.subtitle}</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-[14px] font-medium">
          <Edit className="w-4 h-4" />
          {data.edit}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-[20px] font-bold text-gray-900 mb-1">{data.personalInfo.name}</h2>
              <p className="text-[13px] text-gray-600 mb-4">{data.personalInfo.joined}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[14px] text-gray-700">
                <Mail className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span className="break-all">{data.personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-gray-700">
                <Phone className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span>{data.personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-gray-700">
                <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span>{data.personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
            <h3 className="text-[16px] font-bold text-gray-900 mb-4">{data.stats.title}</h3>
            <div className="space-y-4">
              {data.stats.items.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-purple-600" />
                      <span className="text-[13px] text-gray-700">{stat.label}</span>
                    </div>
                    <span className="text-[16px] font-bold text-gray-900">{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Exam History */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-[18px] font-bold text-gray-900 mb-4">{data.examHistory.title}</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    {data.examHistory.headers.map((header, index) => (
                      <th key={index} className="text-right px-4 py-3 text-[13px] font-medium text-gray-600">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.examHistory.exams.map((exam, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-4 text-[14px] text-gray-900">{exam.title}</td>
                      <td className="px-4 py-4 text-[14px] text-gray-600">{exam.date}</td>
                      <td className="px-4 py-4">
                        <span className="text-[14px] font-bold text-purple-600">{exam.score}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-[12px] font-medium rounded">
                          #{exam.rank}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-[18px] font-bold text-gray-900 mb-4">{data.achievements.title}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.achievements.badges.map((badge, index) => (
                <div key={index} className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200 text-center hover:shadow-lg transition-all">
                  <div className="text-[32px] mb-2">{badge.icon}</div>
                  <div className="text-[13px] font-medium text-gray-900">{badge.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
