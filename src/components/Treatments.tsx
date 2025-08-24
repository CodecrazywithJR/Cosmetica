import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { TreatmentCard } from './TreatmentCard';
import { treatments } from '../data/treatments';

export const Treatments: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="treatments" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('treatments.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto" style={{ whiteSpace: 'pre-line' }}>
            {t('treatments.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {treatments.map((treatment) => (
            <TreatmentCard key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </div>
    </section>
  );
};