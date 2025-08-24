import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  const { currentLanguage } = useLanguage();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`w-5 h-5 ${
              index < testimonial.rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      
      <blockquote className="text-gray-700 mb-4 leading-relaxed">
        "{testimonial.comment[currentLanguage]}"
      </blockquote>
      
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold text-gray-900">{testimonial.name}</div>
          <div className="text-sm text-gray-600">{testimonial.treatment}</div>
        </div>
      </div>
    </div>
  );
};