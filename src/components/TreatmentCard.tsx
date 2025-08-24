import React from 'react';
import { Clock, Euro, ChevronDown, ChevronUp, Target, Users } from 'lucide-react';
import { Treatment } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface TreatmentCardProps {
  treatment: Treatment;
}

export const TreatmentCard: React.FC<TreatmentCardProps> = ({ treatment }) => {
  const { currentLanguage, t } = useLanguage();
  const bookNowText = t('treatments.bookNow') as Record<string, string>;
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={treatment.image}
          alt={treatment.name[currentLanguage]}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-2">
            {treatment.name[currentLanguage]}
          </h3>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-gray-600 leading-relaxed">
          {treatment.description[currentLanguage]}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-gray-700">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{treatment.duration} min</span>
            </div>
            <div className="flex items-center gap-1 text-pink-600 font-semibold">
              <Euro className="w-4 h-4" />
              <span>{treatment.price}</span>
            </div>
          </div>
        </div>

        {/* Process details */}
        <div className="border-t border-gray-100 pt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium text-gray-900 flex items-center gap-2">
              <Target className="w-4 h-4" />
              {t('treatments.objective')}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          {isExpanded && (
            <div className="mt-3 space-y-3">
              <p className="text-sm text-gray-600 leading-relaxed">
                {treatment.objective[currentLanguage]}
              </p>
              
              <div className="flex items-start gap-2">
                <Users className="w-4 h-4 text-pink-500 mt-0.5 flex-shrink-0" />
                <div>
              <span className="text-sm font-medium text-gray-900">{t('treatments.suitableFor')}: </span>
                  <span className="text-sm text-gray-600">{treatment.suitableFor[currentLanguage]}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Process details */}
        <div className="border-t border-gray-100 pt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium text-gray-900">{t('treatments.process')}</span>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          {isExpanded && (
            <div className="mt-3 space-y-2">
              {treatment.process[currentLanguage].map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-600">{step}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-200 transform hover:scale-105">
          {bookNowText[currentLanguage]}
        </button>
      </div>
    </div>
  );
};