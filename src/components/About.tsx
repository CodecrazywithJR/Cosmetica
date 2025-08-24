import React from 'react';
import { Award, Heart, Users, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-stretch">
          {/* Image */}
          <div className="relative flex-1 flex items-center">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl flex items-center justify-center">
              <img
                src="/img/Doctora.jpeg"
                alt={t('about.name')}
                className="w-full h-full"
                style={{ objectFit: 'contain', objectPosition: 'top', maxHeight: '100%', height: '100%', width: '100%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
            {/* Certification badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-yellow-500" />
                <div className="text-sm font-semibold text-gray-900">{t('about.certified')}</div>
              </div>
              <div className="text-xs text-gray-600">{t('about.cosmetologist')}</div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 flex-1">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t('about.title')}
              </h2>
              <h3 className="text-xl text-pink-600 font-semibold">
                {t('about.name')}
              </h3>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed" style={{ whiteSpace: 'pre-line' }}>
              {t('about.bio')}
            </p>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">{t('about.specialties')}</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-700">{t('about.specialty1')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-pink-500" />
                  <span className="text-gray-700">{t('about.specialty2')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-700">{t('about.specialty3')}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-pink-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-8 h-8 text-pink-600" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{t('about.clientsNumber')}</div>
                    <div className="text-sm text-gray-600">{t('about.happyClients')}</div>
                  </div>
                </div>
              </div>
              <div className="bg-rose-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-8 h-8 text-rose-600" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{t('about.yearsNumber')}</div>
                    <div className="text-sm text-gray-600">{t('about.yearsExperience')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};