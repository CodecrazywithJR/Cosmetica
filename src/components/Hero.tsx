import React from 'react';
import { Calendar, Star, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-16 min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-pink-600">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <span className="text-sm font-medium ml-2">{t('hero.trusted')}</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                {t('hero.title')}
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl" style={{ whiteSpace: 'pre-line' }}>
                {t('hero.subtitle')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Calendar className="w-5 h-5" />
                {t('hero.cta')}
              </button>
              
              <button 
                onClick={() => document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border-2 border-pink-500 text-pink-600 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition-all duration-200"
              >
                {t('treatments.title')}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-pink-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{t('hero.yearsNumber')}</div>
                <div className="text-sm text-gray-600">{t('hero.yearsExperience')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{t('hero.clientsNumber')}</div>
                <div className="text-sm text-gray-600">{t('hero.happyClients')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{t('hero.personalizedNumber')}</div>
                <div className="text-sm text-gray-600">{t('hero.personalized')}</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/img/hero.jpg"
                  alt="Professional cosmetic treatment"
                  className="w-full h-[600px] object-cover"
                />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full opacity-70 animate-pulse flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full opacity-50 animate-pulse delay-1000 flex items-center justify-center">
              <Sparkles className="w-14 h-14 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};