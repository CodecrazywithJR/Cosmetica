import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Gallery: React.FC = () => {
  const { t } = useLanguage();

  const beforeAfterImages = [
    {
      id: 1,
      treatment: 'Facial Rejuvenation',
      before: 'https://images.pexels.com/photos/3985322/pexels-photo-3985322.jpeg',
      after: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg'
    },
    {
      id: 2,
      treatment: 'HydraGlow Treatment',
      before: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg',
      after: 'https://images.pexels.com/photos/3985347/pexels-photo-3985347.jpeg'
    },
    {
      id: 3,
      treatment: 'Vitamin C Brightening',
      before: 'https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg',
      after: 'https://images.pexels.com/photos/4153629/pexels-photo-4153629.jpeg'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto" style={{ whiteSpace: 'pre-line' }}>
            {t('gallery.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beforeAfterImages.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                  {item.treatment}
                </h3>
                
                <div className="space-y-4">
                  <div className="relative group">
                    <img
                      src={item.before}
                      alt="Before treatment"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {t('gallery.before')}
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <img
                      src={item.after}
                      alt="After treatment"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute bottom-2 left-2 bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {t('gallery.after')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};