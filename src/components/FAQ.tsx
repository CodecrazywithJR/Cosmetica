import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const FAQ: React.FC = () => {
  const { t } = useLanguage();

  // Ejemplo de preguntas frecuentes
  const faqs = [
    {
      question: t('faq.q1') || '¿Cómo puedo reservar una cita?',
      answer: t('faq.a1') || 'Puedes reservar una cita desde la sección de contacto o llamando al número indicado.'
    },
    {
      question: t('faq.q2') || '¿Qué tratamientos ofrecen?',
      answer: t('faq.a2') || 'Ofrecemos tratamientos personalizados para el cuidado de la piel, rejuvenecimiento y más.'
    },
    {
      question: t('faq.q3') || '¿Dónde están ubicados?',
      answer: t('faq.a3') || 'Estamos en Estrasburgo, Francia. Consulta la sección de contacto para la dirección exacta.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
          {t('faq.title') || 'Preguntas Frecuentes'}
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold text-pink-600 mb-2">{faq.question}</h3>
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
