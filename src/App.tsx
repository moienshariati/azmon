import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { DashboardPreview } from './components/DashboardPreview';
import { FeatureWidgets } from './components/FeatureWidgets';
import { HowItWorks } from './components/HowItWorks';
import { PanelPreviews } from './components/PanelPreviews';
import { CoreFeatures } from './components/CoreFeatures';
import { Footer } from './components/Footer';
import { Divider } from './components/Divider';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { DashboardExams } from './components/dashboard/DashboardExams';
import { DashboardResults } from './components/dashboard/DashboardResults';
import { DashboardProfile } from './components/dashboard/DashboardProfile';
import { DashboardSettings } from './components/dashboard/DashboardSettings';

export default function App() {
  const [language, setLanguage] = useState<'fa' | 'en'>('fa');
  const [view, setView] = useState<'homepage' | 'dashboard'>('homepage'); // Changed back to 'homepage' by default
  const [currentPage, setCurrentPage] = useState('overview');

  const renderDashboardPage = () => {
    switch (currentPage) {
      case 'overview':
        return <DashboardOverview language={language} />;
      case 'exams':
        return <DashboardExams language={language} />;
      case 'results':
      case 'analytics':
        return <DashboardResults language={language} />;
      case 'profile':
        return <DashboardProfile language={language} />;
      case 'settings':
        return <DashboardSettings language={language} />;
      case 'support':
        return (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <h2 className="text-[24px] font-bold text-gray-900 mb-4">
              {language === 'fa' ? 'پشتیبانی' : 'Support'}
            </h2>
            <p className="text-[15px] text-gray-600 mb-6">
              {language === 'fa' 
                ? 'برای دریافت پشتیبانی با ما تماس بگیرید' 
                : 'Contact us for support'}
            </p>
            <button 
              onClick={() => setView('homepage')}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-[14px] font-medium"
            >
              {language === 'fa' ? 'بازگشت به صفحه اصلی' : 'Back to Homepage'}
            </button>
          </div>
        );
      default:
        return <DashboardOverview language={language} />;
    }
  };

  // Toggle button (floating) to switch between views
  const ViewToggle = () => (
    <button
      onClick={() => setView(view === 'homepage' ? 'dashboard' : 'homepage')}
      className="fixed bottom-6 left-6 z-50 px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all text-[14px] font-medium"
    >
      {view === 'homepage' 
        ? (language === 'fa' ? '🎯 داشبورد' : '🎯 Dashboard')
        : (language === 'fa' ? '🏠 صفحه اصلی' : '🏠 Homepage')
      }
    </button>
  );

  if (view === 'dashboard') {
    return (
      <>
        <DashboardLayout
          language={language}
          onLanguageToggle={() => setLanguage(language === 'fa' ? 'en' : 'fa')}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        >
          {renderDashboardPage()}
        </DashboardLayout>
        <ViewToggle />
      </>
    );
  }

  return (
    <>
      <div className={`min-h-screen bg-white ${language === 'fa' ? 'rtl' : 'ltr'}`} dir={language === 'fa' ? 'rtl' : 'ltr'}>
        <Header language={language} onLanguageToggle={() => setLanguage(language === 'fa' ? 'en' : 'fa')} />
        <Hero language={language} onNavigateToDashboard={() => setView('dashboard')} />
        <Divider />
        <Stats language={language} />
        <Divider />
        <FeatureWidgets language={language} />
        <Divider />
        <HowItWorks language={language} />
        <Divider />
        <DashboardPreview language={language} />
        <Divider />
        <PanelPreviews language={language} />
        <Divider />
        <CoreFeatures language={language} />
        <Divider />
        <Footer language={language} />
      </div>
      <ViewToggle />
    </>
  );
}