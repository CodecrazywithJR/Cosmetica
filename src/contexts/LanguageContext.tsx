import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      treatments: 'Treatments',
      gallery: 'Gallery',
      testimonials: 'Testimonials',
      contact: 'Contact'
    },
    hero: {
      title: 'Personalized Beauty Treatments',
      subtitle: 'Discover your unique beauty with our bespoke cosmetic treatments tailored specifically for you',
      cta: 'Book Consultation'
        ,trusted: 'Trusted by 500+ women across 6 countries'
        ,yearsNumber: '12+'
        ,yearsExperience: 'Years Experience'
        ,clientsNumber: '500+'
        ,happyClients: 'Happy Clients'
        ,personalizedNumber: '100%'
        ,personalized: 'Personalized'
    },
    about: { 
      title: 'Meet Your Cosmetologist',
      name: '   ',
      bio: `My name is Asmik. I am a doctor with more than 12 years of experience.\n
            I am specialized in dermatology and cosmetology. My approach is based on a holistic global vision. I combine:\n
                • Medical expertise.\n
                • Individualized treatment selection.\n
                • Personalized home care.\n
                • Collaboration with trusted health professionals.\n
            My goal? To offer you objective recommendations, far from fleeting trends, to reveal your beauty in a natural and lasting way.`,
      specialties: 'Specialties',
      specialty1: 'Anti-aging treatments',
      specialty2: 'Skin rejuvenation',
      specialty3: 'Personalized skincare'
        ,certified: 'Asmik Moroz'
        ,cosmetologist: 'Dermatologist and Cosmetologist'
        ,clientsNumber: '500+'
        ,happyClients: 'Happy Clients'
        ,yearsNumber: '15+'
        ,yearsExperience: 'Years Experience'
    },
      header: {
        brand: 'SkinCare Strasbourg'
      },
    treatments: {
      title: 'Our Treatments',
      subtitle: 'Each treatment is carefully tailored to your unique needs and goals',
      duration: 'Duration',
      price: 'Price',
      process: 'Treatment Process',
      objective: 'Treatment Objective',
      suitableFor: 'Suitable For',
      bookNow: {
        en: 'Reserve Now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать сейчас',
        uk: 'Забронювати зараз',
        hy: 'Ամրագրել հիմա'
      },
      bookNowDescription: {
        en: 'Book now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать сейчас',
        uk: 'Забронювати հիմա',
        hy: 'Ամրագրել հիմա',
        es: 'Reserva ahora'
      }
    },
    gallery: {
      title: 'Transformation Gallery',
      subtitle: 'Real results from our personalized treatments',
      before: 'Before',
      after: 'After'
    },
    testimonials: {
      title: 'What Our Clients Say',
      subtitle: 'Real experiences from women who trusted us with their beauty journey'
    },
    contact: {
      title: 'Book Your 1:1 Consultation',
      subtitle: 'Ready to start your personalized beauty journey?',
      bookAppointment: `  Choose a time that works best for you.\n\n   I will conduct a detailed analysis of your case. You will understand your skin's needs.\n\n   I will create a personalized functional routine that you can follow at home.\n\n   I look forward to meeting you!`,
      reservationTitle: 'Book Your 1:1 Consultation',
      bookNowDescription: 'Book now',
      selectDate: 'Select Date',
      selectTime: 'Select Time Slot',
      availableSlots: 'Available Time Slots',
      morning: 'Morning (9:00 - 13:00)',
      afternoon: 'Afternoon (14:00 - 18:00)',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Hours',
      instagram: 'Follow us on Instagram',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        phone: 'Phone Number',
        treatment: 'Interested Treatment',
        message: 'Message',
        submit: 'Send Message'
      }
    },
    calendlyTitle: {
      en: 'Book Instantly with Calendly',
      fr: 'Réservez instantanément avec Calendly',
      ru: 'Мгновенное бронирование через Calendly',
      uk: 'Миттєве бронювання через Calendly',
      hy: 'Ակնթարթային ամրագրում Calendly-ով'
    }
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      treatments: 'Traitements',
      gallery: 'Galerie',
      testimonials: 'Témoignages',
      contact: 'Contact'
    },
    hero: {
      title: 'Traitements de Beauté Personnalisés',
      subtitle: 'Découvrez votre beauté unique avec nos traitements cosmétiques sur mesure conçus spécialement pour vous',
      cta: 'Réserver une Consultation'
        ,trusted: 'Recommandé par plus de 500 femmes dans 6 pays'
        ,yearsNumber: '15+'
        ,yearsExperience: 'Années d’expérience'
        ,clientsNumber: '500+'
        ,happyClients: 'Clientes satisfaites'
        ,personalizedNumber: '100%'
        ,personalized: 'Personnalisé'
    },
    about: {
      title: 'Rencontrez Votre Cosmétologue',
      name: ' ',
      bio: `Je m'appelle Asmik. Je suis médecin avec plus de 12 ans d'expérience.\n
            Je suis spécialisée en dermatologie et en cosmétologie.Mon approche repose sur une vision globale holistique. Je combine :\n
              • Expertise médicale.\n
              • Sélection individualisée de traitement.\n
              • Soins à domicile personnalisés.\n
              • Collaboration avec des professionnels de santé de confiance.\n
            Mon objectif ? Vous offrir des recommandations objectives, loin des tendances éphémères, pour révéler votre beauté de manière naturelle et durable.`,
      specialties: 'Spécialités',
      specialty1: 'Traitements anti-âge',
      specialty2: 'Rajeunissement cutané',
      specialty3: 'Soins personnalisés'
        ,certified: 'Asmik Moroz'
        ,cosmetologist: 'Dermatologue et Cosmétologue'
        ,clientsNumber: '500+'
        ,happyClients: 'Clientes satisfaites'
        ,yearsNumber: '15+'
        ,yearsExperience: 'Années d’expérience'
    },
      header: {
        brand: 'SkinCare Strasbourg'
      },
    treatments: {
      title: 'Nos Traitements',
      subtitle: 'Chaque traitement est soigneusement adapté à vos besoins uniques',
      duration: 'Durée',
      price: 'Prix',
      process: 'Processus de Traitement',
      objective: 'Objectif du Traitement',
      suitableFor: 'Indiqué Pour',
      bookNow: {
        en: 'Reserve Now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать сейчас',
        uk: 'Забронювати зараз',
        hy: 'Ամրագրել հիմա'
      },
      bookNowDescription: {
        en: 'Book now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать сейчас',
        uk: 'Забронювати հիմա',
        hy: 'Ամրագրել հիմա',
        es: 'Reserva ahora'
      }
    },
    gallery: {
      title: 'Galerie de Transformations',
      subtitle: 'Résultats réels de nos traitements personnalisés',
      before: 'Avant',
      after: 'Après'
    },
    testimonials: {
      title: 'Ce Que Disent Nos Clientes',
      subtitle: 'Expériences réelles de femmes qui nous ont fait confiance'
    },
    contact: {
      title: 'Réservez Votre Consultation',
      subtitle: 'Prête à commencer votre parcours beauté personnalisé?',
      bookAppointment: `Choisissez le créneau qui vous convient le mieux.\n\nJe réaliserai une analyse détaillée de votre cas. Vous comprendrez les besoins de votre peau.\n\nJe créerai une routine fonctionnelle personnalisée à suivre chez vous.\n\nAu plaisir de vous rencontrer !`,
      reservationTitle: 'Réservez Votre Consultation',
      bookNowDescription: 'Réservez maintenant',
      selectDate: 'Sélectionner la Date',
      selectTime: 'Sélectionner l\'Heure',
      availableSlots: 'Créneaux Disponibles',
      morning: 'Matin (9:00 - 13:00)',
      afternoon: 'Après-midi (14:00 - 18:00)',
      phone: 'Téléphone',
      email: 'Email',
      address: 'Adresse',
      hours: 'Horaires',
      instagram: 'Suivez-nous sur Instagram',
      form: {
        name: 'Nom Complet',
        email: 'Adresse Email',
        phone: 'Numéro de Téléphone',
        treatment: 'Traitement Souhaité',
        message: 'Message',
        submit: 'Envoyer le Message'
      }
    },
    calendlyTitle: {
      en: 'Book Instantly with Calendly',
      fr: 'Réservez instantanément avec Calendly',
      ru: 'Мгновенное бронирование через Calendly',
      uk: 'Миттєве бронювання через Calendly',
      hy: 'Ակնթարթային ամրագրում Calendly-ով'
    }
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'О нас',
      treatments: 'Процедуры',
      gallery: 'Галерея',
      testimonials: 'Отзывы',
      contact: 'Контакты'
    },
    hero: {
      title: 'Персонализированные Процедуры Красоты',
      subtitle: 'Откройте свою уникальную красоту с нашими индивидуальными косметическими процедурами',
      cta: 'Записаться на Консультацию'
    },
    about: {
      title: 'Познакомьтесь с Вашим Косметологом',
      name: 'Асмик Мороз',
      bio: `Меня зовут Асмик.Я врач с более чем 12-летним опытом.\n
            Специализируюсь на дерматологии и косметологии. Мой подход основан на целостном и глобальном видении. Я сочетаю:\n
                 • Медицинскую экспертизу.\n
                 • Индивидуальный подбор процедур.\n
                 • Персонализированный домашний уход.\n
                 • Сотрудничество с проверенными специалистами.\n
            Моя цель? Предлагать объективные рекомендации, вдали от мимолетных тенденций, чтобы раскрыть вашу красоту естественно и надолго.`,
      specialties: 'Специализация',
      specialty1: 'Антивозрастные процедуры',
      specialty2: 'Омоложение кожи',
      specialty3: 'Персональный уход'
    },
    header: {
      brand: 'SkinCare Strasbourg'
    },
    treatments: {
      title: 'Наши Процедуры',
      subtitle: 'Каждая процедура тщательно адаптирована под ваши уникальные потребности',
      duration: 'Продолжительность',
      price: 'Цена',
      process: 'Процесс Лечения',
      objective: 'Цель Лечения',
      suitableFor: 'Подходит Для',
      bookNow: {
        en: 'Reserve Now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать сейчас',
        uk: 'Забронювати зараз',
        hy: 'Ամրագրել հիմա'
      },
      bookNowDescription: {
        en: 'Book now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать сейчас',
        uk: 'Забронювати հիմա',
        hy: 'Ամրագրել հիմա',
        es: 'Reserva ahora'
      }
    },
    gallery: {
      title: 'Галерея Преображений',
      subtitle: 'Реальные результаты наших персонализированных процедур',
      before: 'До',
      after: 'После'
    },
    testimonials: {
      title: 'Отзывы Наших Клиенток',
      subtitle: 'Реальный опыт женщин, доверивших нам свою красоту'
    },
    contact: {
      title: 'Записаться на Консультацию',
      subtitle: 'Готовы начать свой персональный путь красоты?',
      bookAppointment: `Выберите удобное время.\n\nЯ проведу детальный анализ вашего случая. Вы узнаете потребности вашей кожи.\n\nЯ создам персонализированную функциональную рутину для домашнего ухода.\n\nЖду встречи с вами!`,
      reservationTitle: 'Записаться на Консультацию',
      bookNowDescription: 'Забронировать сейчас',
      selectDate: 'Выберите Дату',
      selectTime: 'Выберите Время',
      availableSlots: 'Доступные Слоты',
      morning: 'Утро (9:00 - 13:00)',
      afternoon: 'День (14:00 - 18:00)',
      phone: 'Телефон',
      email: 'Email',
      address: 'Адрес',
      hours: 'Часы работы',
      instagram: 'Подписывайтесь в Instagram',
      form: {
        name: 'Полное Имя',
        email: 'Email Адрес',
        phone: 'Номер Телефона',
        treatment: 'Интересующая Процедура',
        message: 'Сообщение',
        submit: 'Отправить Сообщение'
      }
    },
    calendlyTitle: {
      en: 'Book Instantly with Calendly',
      fr: 'Réservez instantanément avec Calendly',
      ru: 'Мгновенное бронирование через Calendly',
      uk: 'Миттєве бронювання через Calendly',
      hy: 'Ակնթարթային ամրագրում Calendly-ով'
    }
  },
  uk: {
    nav: {
      home: 'Головна',
      about: 'Про нас',
      treatments: 'Процедури',
      gallery: 'Галерея',
      testimonials: 'Відгуки',
      contact: 'Контакти'
    },
    hero: {
      title: 'Персоналізовані Процедури Краси',
      subtitle: 'Відкрийте свою унікальну красу з нашими індивідуальними косметичними процедурами',
      cta: 'Записатися на Консультацію'
    },
    about: {
      title: 'Познайомтеся з Вашим Косметологом',
      name: '    ',
      bio: `Мене звати Асмік. Я лікар з понад 12-річним досвідом.\n
            Спеціалізуюся на дерматології та косметології. Мій підхід базується на цілісному глобальному бачені. Я поєдную:\n
                • Медичну експертизу.\n
                • Індивідуальний вибір процедур.\n
                • Персоналізований догляд вдома.\n
                • Сп співпрацունի հետ վստահելի մասնագետների։\n
            Մ моя метա? Прոպոնել օբյեկտիվ խորհուրդներ, հեռու անցողիկ միտումներից, որպեսզի բացահայտեմ ձեր գեղեցկությունը բնական և երկարատև ձևով։`,
      specialties: 'Մասնագիտություններ',
      specialty1: 'Ծերության դեմ ծառայություններ',
      specialty2: 'Մաշկի երիտասարդացում',
      specialty3: 'Անհատական խնամք'
    },
    header: {
      brand: 'SkinCare Strasbourg'
    },
    treatments: {
      title: 'Наші Процедури',
      subtitle: 'Кожна процедура ретельно адаптована під ваші унікальні потреби',
      duration: 'Тривалість',
      price: 'Ціна',
      process: 'Процес Лікування',
      objective: 'Мета Лікування',
      suitableFor: 'Підходить Для',
      bookNow: {
        en: 'Reserve Now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать зараз',
        uk: 'Забронювати зараз',
        hy: 'Ամրագրել հիմա'
      },
      bookNowDescription: {
        en: 'Book now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать հիմա',
        uk: 'Забронювати հիմա',
        hy: 'Ամրագրել հիմա',
        es: 'Reserva ahora'
      }
    },
    gallery: {
      title: 'Галерея Перетворень',
      subtitle: 'Реальні результати наших персоналізованих процедур',
      before: 'До',
      after: 'Після'
    },
    testimonials: {
      title: 'Відгуки Наших Клієнток',
      subtitle: 'Реальний досвід жінок, які довірили нам свою красу'
    },
    contact: {
      title: 'Записатися на Консультацію',
      subtitle: 'Готові почати свій персональний шлях краси?',
      bookAppointment: `Записатися на Зустріч 1:1\n\n  Виберіть зручний час.\n\n  Я проведу детальний аналіз вашого випадку. Ви дізнаєтесь про потреби вашої шкіри.\n\n  Я створюю персоналізовану функціональну рутину для домашнього догляду.\n\n  Чекаю на зустріч з вами!`,
      reservationTitle: 'Записатися на Зустріч',
      bookNowDescription: 'Забронювати հիմա',
      selectDate: 'Оберіть Դату',
      selectTime: 'Оберіть Час',
      availableSlots: 'Դоступные Слоты',
      morning: 'Ранок (9:00 - 13:00)',
      afternoon: 'День (14:00 - 18:00)',
      phone: 'Телефон',
      email: 'Email',
      address: 'Адреса',
      hours: 'Години роботи',
      instagram: 'Слідкуйте в Instagram',
      form: {
        name: 'Повне Ім\'я',
        email: 'Email Адреса',
        phone: 'Номер Телефону',
        treatment: 'Цікава Процедура',
        message: 'Повідомлення',
        submit: 'Надіслати Повідомлення'
      }
    },
    calendlyTitle: {
      en: 'Book Instantly with Calendly',
      fr: 'Réservez instantanément avec Calendly',
      ru: 'Мгновенное бронирование через Calendly',
      uk: 'Миттєве бронювання через Calendly',
      hy: 'Ակնթարթային ամրագրում Calendly-ով'
    }
  },
  hy: {
    nav: {
      home: 'Գլխավոր',
      about: 'Մեր մասին',
      treatments: 'Ծառայություններ',
      gallery: 'Պատկերասրահ',
      testimonials: 'Գնահատականներ',
      contact: 'Կապ'
    },
    hero: {
      title: 'Անհատական Գեղեցկության Ծառայություններ',
      subtitle: 'Բացահայտեք ձեր եզակի գեղեցկությունը մեր անհատական կոսմետիկ ծառայություններով',
      cta: 'Գրանցվել Խորհրդատվության'
    },
    about: {
      title: 'Ծանոթացեք Ձեր Կոսմետոլոգի Հետ',
      name: '  ',
      bio: `Իմ անունը Ասմիկ էԵս բժիշկ եմ՝ ավելի քան 12 տարվա փորձով։\n
            Մասնագիտացած եմ մաշկաբանության և կոսմետոլոգիայի մեջ։ Իմ մոտեցումը հիմնված է համապարփակ և գլոբալ տեսլականի վրա։ Համադրում եմ՝\n
                 • Բժշկական փորձագիտություն։\n
                 • Անհատականացված բուժման ընտրություն։\n
                 • Անհատական խնամք տանը։\n
                 • Համագործակցություն վստահելի մասնագետների հետ։\n
            Իմ նպատակն է՝ առաջարկել օբյեկտիվ խորհուրդներ՝ հեռու անցողիկ միտումներից, որպեսզի բացահայտեմ ձեր գեղեցկությունը բնական և երկարատև ձևով։`,
      specialties: 'Մասնագիտություններ',
      specialty1: 'Ծերության դեմ ծառայություններ',
      specialty2: 'Մաշկի երիտասարդացում',
      specialty3: 'Անհատական խնամք'
    },
    header: {
      brand: 'SkinCare Strasbourg'
    },
    treatments: {
      title: 'Մեր Ծառայությունները',
      subtitle: 'Յուրաքանչյուր ծառայություն հատկապես հարմարեցված է ձեր եզակի կարիքներին',
      duration: 'Տևողություն',
      price: 'Գին',
      process: 'Բուժման Գործընթաց',
      objective: 'Բուժման Նպատակ',
      suitableFor: 'Հարմար է',
      bookNow: {
        en: 'Reserve Now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать հիմա',
        uk: 'Зաբронювати հիմա',
        hy: 'Ամրագրել հիմա'
      },
      bookNowDescription: {
        en: 'Book now',
        fr: 'Réservez maintenant',
        ru: 'Забронировать հիմա',
        uk: 'Забронювати հիմա',
        hy: 'Ամրագրել հիմա',
        es: 'Reserva ahora'
      }
    },
    gallery: {
      title: 'Պատկերասրահ',
      subtitle: 'Մեր անհատականացված ծառայությունների իրական արդյունքներ',
      before: 'Մինչ',
      after: 'Հետո'
    },
    testimonials: {
      title: 'Ինչպես են գնահատում մեր ծառայությունները',
      subtitle: 'Իրական փորձառություններ կանանցից, ովքեր վստահել են իրենց գեղեցկությունը մեզ'
    },
    contact: {
      title: 'Գրանցվել 1:1 Խորհրդատվության',
      subtitle: 'Պատրաստ եք սկսել ձեր անհատականացված գեղեցկության ճանապարհը:',
      bookAppointment: `  Ընտրեք ժամանակ, որը ձեզ համար առավել հարմար է։\n\n   Ես կկատարեմ ձեր դեպքի մանրամասն վերլուծություն։ Դուք կ verstehen ձեր մաշկի կարիքները։\n\n   Ես կստեղծեմ անհատականացված գործառնական ռեժիմ, որը կարող եք հետևել տանը։\n\n   Սպասում եմ ձեզ հետ հանդիպելուն։`,
      reservationTitle: 'Գրանցվել 1:1 Խորհրդատվության',
      bookNowDescription: 'Գրանցվել հիմա',
      selectDate: 'Ընտրել ամսաթիվ',
      selectTime: 'Ընտրել ժամանակահատված',
      availableSlots: 'Available Time Slots',
      morning: 'Առավոտ (9:00 - 13:00)',
      afternoon: 'Հետո ظهر (14:00 - 18:00)',
      phone: 'Հեռախոս',
      email: 'Էլ. հասցե',
      address: 'Հասցե',
      hours: 'Աշխատանքային ժամեր',
      instagram: 'Հետևեք մեզ Instagram-ում',
      form: {
        name: 'Ամբողջ անուն',
        email: 'Էլ. հասցե',
        phone: 'Հեռախոսահամար',
        treatment: 'Հետաքրքրող բուժում',
        message: 'Հաղորդագրություն',
        submit: 'Ուղարկել հաղորդագրություն'
      }
    },
    calendlyTitle: {
      en: 'Book Instantly with Calendly',
      fr: 'Réservez instantanément avec Calendly',
      ru: 'Мгновенное бронирование через Calendly',
      uk: 'Миттєве бронювання через Calendly',
      hy: 'Ակնթարթային ամրագրում Calendly-ով'
    }
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
  };

  const t = (key: string) => {
    const keys = key.split('.');
    let result: any = translations[currentLanguage];

    for (const k of keys) {
      if (result == null || typeof result !== 'object' || !(k in result)) {
        return '';
      }
      result = result[k];
    }

    // Si el resultado es un objeto (por ejemplo, un grupo de traducciones), no lo mostramos
    if (typeof result === 'object') return '';
    return result ?? '';
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};