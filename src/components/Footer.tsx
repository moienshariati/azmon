import { Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

interface FooterProps {
  language: 'fa' | 'en';
}

export function Footer({ language }: FooterProps) {
  const content = {
    fa: {
      brand: {
        name: 'سامانه آزمون آنلاین',
        description: 'پلتفرم برگزاری آزمون با گزارش‌دهی لحظه‌ای'
      },
      links: {
        product: {
          title: 'محصول',
          items: ['ویژگی‌ها', 'پنل‌ها', 'قیمت‌گذاری', 'امنیت']
        },
        support: {
          title: 'پشتیبانی',
          items: ['راهنما', 'تماس', 'سوالات متداول', 'وضعیت سیستم']
        },
        company: {
          title: 'شرکت',
          items: ['درباره ما', 'بلاگ', 'فرصت‌های شغلی', 'شرایط استفاده']
        }
      },
      contact: {
        email: 'info@examplatform.ir',
        phone: '۰۲۱-۱۲۳۴۵۶۷۸',
        address: 'تهران، ایران'
      },
      bottom: {
        copyright: '© ۲۰۲۵ سامانه آزمون آنلاین. تمامی حقوق محفوظ است.'
      }
    },
    en: {
      brand: {
        name: 'Online Exam Platform',
        description: 'Exam execution platform with instant reporting'
      },
      links: {
        product: {
          title: 'Product',
          items: ['Features', 'Panels', 'Pricing', 'Security']
        },
        support: {
          title: 'Support',
          items: ['Guide', 'Contact', 'FAQ', 'System Status']
        },
        company: {
          title: 'Company',
          items: ['About', 'Blog', 'Careers', 'Terms']
        }
      },
      contact: {
        email: 'info@examplatform.com',
        phone: '+1 (555) 123-4567',
        address: 'San Francisco, USA'
      },
      bottom: {
        copyright: '© 2025 Online Exam Platform. All rights reserved.'
      }
    }
  };

  const data = content[language];

  return (
    <footer id="contact" className="relative bg-gray-900 text-white pt-20 pb-8">
      <div className="container-custom">
        <div className="grid-12 mb-12">
          {/* Brand */}
          <div className="col-span-12 lg:col-span-4 mb-8 lg:mb-0">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-[18px] font-bold">{data.brand.name}</span>
            </div>
            <p className="text-[14px] leading-[1.6] text-gray-400 mb-6 max-w-xs">
              {data.brand.description}
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gradient-to-br hover:from-purple-600 hover:to-blue-600 flex items-center justify-center transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.values(data.links).map((section, index) => (
            <div key={index} className="col-span-12 sm:col-span-4 lg:col-span-2 mb-8 lg:mb-0">
              <h4 className="text-[15px] font-bold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.items.map((item, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-[14px] text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="col-span-12 lg:col-span-4">
            <h4 className="text-[15px] font-bold mb-4">{language === 'fa' ? 'تماس' : 'Contact'}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-[14px] text-gray-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{data.contact.email}</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{data.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] text-gray-400">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{data.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-[14px] text-gray-400">{data.bottom.copyright}</p>
        </div>
      </div>
    </footer>
  );
}