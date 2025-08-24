import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Calendar, Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { InlineWidget } from 'react-calendly';

export const Contact: React.FC = () => {
  const { t, currentLanguage } = useLanguage();
  const [showCalendly, setShowCalendly] = useState(false);

  return (
    <>

      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Appointment Booking Section */}
          <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-2xl mb-16 relative flex flex-col md:flex-row">
            <div className="flex-1 flex flex-col justify-start">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('contact.reservationTitle')}
              </h2>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ whiteSpace: 'pre-line' }}>
                <Calendar className="w-5 h-5 text-pink-600" />
                {t('contact.bookAppointment')}
              </h3>
                <div className="flex justify-start mt-4">
                  <button
                    type="button"
                    className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 px-8 rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 text-lg shadow-lg"
                    onClick={() => setShowCalendly(true)}
                  >
                    <Calendar className="w-6 h-6" />
                    {t('contact.bookNowDescription')}
                  </button>
                </div>
                {showCalendly && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
                    <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-3xl w-full relative">
                      <button
                        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
                        onClick={() => setShowCalendly(false)}
                        aria-label="Close"
                      >
                        &times;
                      </button>
                      <InlineWidget 
                        url="https://calendly.com/ricardoparlon/30min"
                        styles={{ width: '100%', height: '630px' }}
                      />
                    </div>
                  </div>
                )}
            </div>
            <div className="flex-1 flex items-start justify-end relative">
              <img
                src="/img/Consulta.jpeg"
                alt="Consulta"
                className="w-full max-w-xs md:max-w-sm lg:max-w-md h-auto object-cover rounded-2xl shadow-xl absolute md:static top-0 right-0 z-10"
                style={{ objectPosition: 'top' }}
              />
            </div>
          </div>

          {/* Contact Information - Full Width */}
          <div className="w-full">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-12 rounded-2xl flex flex-col gap-8 items-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-left w-full">Get in Touch</h3>
              {/* First row: Address and Hours, centered */}
              <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full">
                <div className="flex items-center gap-4">
                  <MapPin className="w-6 h-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">{t('contact.address')}</div>
                    <div className="text-gray-600">123 Beauty Street<br />Strasbourg, France 67000</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">{t('contact.hours')}</div>
                    <div className="text-gray-600">
                      Mon-Fri: 9:00 - 13:00, 14:00 - 18:00<br />
                      Sat: 9:00 - 13:00<br />
                      Sun: Closed
                    </div>
                  </div>
                </div>
              </div>
              {/* Second row: Phone, Email, Instagram, centered */}
              <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full">
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">{t('contact.phone')}</div>
                    <div className="text-gray-600">+33 1 23 45 67 89</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">{t('contact.email')}</div>
                    <div className="text-gray-600">asmik@skincarestrasbourg.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Instagram className="w-6 h-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">{t('contact.instagram')}</div>
                    <a 
                      href="https://instagram.com/Asmik_Skin_Strasbourg" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:text-pink-700 transition-colors duration-200"
                    >
                      @Asmik_Skin_Strasbourg
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};