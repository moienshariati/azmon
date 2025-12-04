import { Zap, Shield, TrendingUp } from 'lucide-react';

interface CoreFeaturesProps {
  language: 'fa' | 'en';
}

export function CoreFeatures({ language }: CoreFeaturesProps) {
  const content = {
    fa: {
      title: 'چرا ما را انتخاب کنید',
      features: [
        {
          icon: Zap,
          title: 'سرعت بالا',
          description: 'پردازش فوری و بدون تاخیر',
          color: 'from-yellow-500 to-orange-500'
        },
        {
          icon: Shield,
          title: 'امنیت تضمین شده',
          description: 'رمزنگاری و حفاظت کامل داده',
          color: 'from-green-500 to-emerald-500'
        },
        {
          icon: TrendingUp,
          title: 'مقیاس‌پذیری',
          description: 'پشتیبانی از هزاران کاربر همزمان',
          color: 'from-blue-500 to-indigo-500'
        }
      ]
    },
    en: {
      title: 'Why Choose Us',
      features: [
        {
          icon: Zap,
          title: 'High Speed',
          description: 'Instant processing without delay',
          color: 'from-yellow-500 to-orange-500'
        },
        {
          icon: Shield,
          title: 'Guaranteed Security',
          description: 'Encryption and complete data protection',
          color: 'from-green-500 to-emerald-500'
        },
        {
          icon: TrendingUp,
          title: 'Scalability',
          description: 'Support for thousands of concurrent users',
          color: 'from-blue-500 to-indigo-500'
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
        </div>

        {/* Features Grid */}
        <div className="grid-12">
          {data.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="col-span-12 lg:col-span-4">
                <div className="h-full p-10 rounded-2xl bg-white border border-gray-100 hover:shadow-xl transition-all duration-300 text-center">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 mx-auto`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-[20px] leading-[1.4] font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
