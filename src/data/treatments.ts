import { Treatment } from '../types';

export const treatments: Treatment[] = [
  {
    id: 'facial-rejuvenation',
    name: {
      en: 'Advanced Facial Rejuvenation',
      fr: 'Rajeunissement Facial Avancé',
      ru: 'Продвинутое Омоложение Лица',
      uk: 'Просунуте Омолодження Обличчя',
      hy: 'Դեմքի Առաջադեմ Երիտասարդացում'
    },
    description: {
      en: 'A personalized anti-aging treatment combining microneedling, LED therapy, and custom serums to restore your skin\'s natural radiance.',
      fr: 'Un traitement anti-âge personnalisé combinant microneedling, thérapie LED et sérums sur mesure pour restaurer l\'éclat naturel de votre peau.',
      ru: 'Персонализированный антивозрастной уход, сочетающий микронидлинг, LED-терапию и индивидуальные сыворотки.',
      uk: 'Персоналізований антивіковий догляд, що поєднує мікроголкування, LED-терапію та індивідуальні сироватки.',
      hy: 'Անհատական ծերության դեմ բուժում, որը համատեղում է միկրոիглաբուժումը, LED թերապիան և հատուկ սերումները:'
    },
    objective: {
      en: 'Restore skin elasticity, reduce fine lines and wrinkles, improve overall skin texture and radiance',
      fr: 'Restaurer l\'élasticité de la peau, réduire les ridules et rides, améliorer la texture et l\'éclat général',
      ru: 'Восстановить эластичность кожи, уменьшить мелкие морщины, улучшить общую текстуру и сияние',
      uk: 'Відновити еластичність шкіри, зменшити дрібні зморшки, покращити загальну текстуру та сяйво',
      hy: 'Վերականգնել մաշկի առաձգականությունը, նվազեցնել մանր կնճիռները, բարելավել ընդհանուր հյուսվածքը'
    },
    suitableFor: {
      en: 'Women 30+ with signs of aging, dull skin, uneven texture, or loss of firmness',
      fr: 'Femmes de 30+ avec signes de vieillissement, peau terne, texture inégale ou perte de fermeté',
      ru: 'Женщины 30+ с признаками старения, тусклой кожей, неровной текстурой или потерей упругости',
      uk: 'Жінки 30+ з ознаками старіння, тьмяною шкірою, нерівною текстурою або втратою пружності',
      hy: 'Կանայք 30+ ծերության նշաններով, մգացած մաշկով, անհավասար հյուսվածքով կամ առաձգականության կորուստով'
    },
    process: {
      en: ['Deep cleansing and skin analysis', 'Customized microneedling treatment', 'LED light therapy session', 'Application of personalized serums', 'Moisturizing and sun protection'],
      fr: ['Nettoyage en profondeur et analyse de la peau', 'Traitement de microneedling personnalisé', 'Séance de thérapie LED', 'Application de sérums personnalisés', 'Hydratation et protection solaire'],
      ru: ['Глубокое очищение и анализ кожи', 'Индивидуальный микронидлинг', 'Сеанс LED-терапии', 'Нанесение персональных сывороток', 'Увлажнение и защита от солнца'],
      uk: ['Глибоке очищення та аналіз шкіри', 'Індивідуальне мікроголкування', 'Сеанс LED-терапії', 'Нанесення персональних сироваток', 'Зволоження та захист від сонця'],
      hy: ['Խորը մաքրում և մաշկի վերլուծություն', 'Անհատական միկրոիգլաբուժում', 'LED թերապիայի սեանս', 'Անհատական սերումների կիրառում', 'Խոնավացում և արևային պաշտպանություն']
    },
    duration: 90,
    price: 180,
    currency: '€',
    image: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg'
  },
  {
    id: 'hydra-glow',
    name: {
      en: 'HydraGlow Intensive',
      fr: 'HydraGlow Intensif',
      ru: 'ГидраГлоу Интенсив',
      uk: 'ГідраГлоу Інтенсив',
      hy: 'ՀիդրաԳլոու Ինտենսիվ'
    },
    description: {
      en: 'Deep hydration therapy with hyaluronic acid infusion, perfect for restoring moisture balance and achieving that coveted natural glow.',
      fr: 'Thérapie d\'hydratation profonde avec infusion d\'acide hyaluronique, parfaite pour restaurer l\'équilibre hydrique et obtenir cet éclat naturel tant convoité.',
      ru: 'Глубокая гидратационная терапия с инфузией гиалуроновой кислоты для восстановления водного баланса и естественного сияния.',
      uk: 'Глибока гідратаційна терапія з інфузією гіалуронової кислоти для відновлення водного балансу та природного сяйва.',
      hy: 'Խորը խոնավացման թերապիա հիալուրոնային թթվի ներարկումով՝ բնական փայլ ստանալու համար:'
    },
    objective: {
      en: 'Deeply hydrate skin, restore moisture balance, achieve natural glow and plumpness',
      fr: 'Hydrater profondément la peau, restaurer l\'équilibre hydrique, obtenir un éclat naturel',
      ru: 'Глубоко увлажнить кожу, восстановить водный баланс, достичь естественного сияния',
      uk: 'Глибоко зволожити шкіру, відновити водний баланс, досягти природного сяйва',
      hy: 'Խորը խոնավացնել մաշկը, վերականգնել ջրային հավասարակշռությունը, ստանալ բնական փայլ'
    },
    suitableFor: {
      en: 'All skin types, especially dry, dehydrated, or dull skin lacking radiance',
      fr: 'Tous types de peau, surtout peau sèche, déshydratée ou terne manquant d\'éclat',
      ru: 'Все типы кожи, особенно сухая, обезвоженная или тусклая кожа без сияния',
      uk: 'Всі типи шкіри, особливо суха, зневоднена або тьмяна шкіра без сяйва',
      hy: 'Բոլոր մաշկի տեսակների համար, հատկապես չոր, ջրազրկված կամ մգացած մաշկի համար'
    },
    process: {
      en: ['Skin assessment and cleansing', 'Gentle exfoliation', 'Hyaluronic acid infusion', 'Cooling mask application', 'Protective moisturizer application'],
      fr: ['Évaluation et nettoyage de la peau', 'Exfoliation douce', 'Infusion d\'acide hyaluronique', 'Application de masque rafraîchissant', 'Application de crème hydratante protectrice'],
      ru: ['Оценка и очищение кожи', 'Мягкое отшелушивание', 'Инфузия гиалуроновой кислоты', 'Нанесение охлаждающей маски', 'Нанесение защитного увлажняющего крема'],
      uk: ['Оцінка та очищення шкіри', 'М\'яке відлущування', 'Інфузія гіалуронової кислоти', 'Нанесення охолоджуючої маски', 'Нанесення захисного зволожуючого крему'],
      hy: ['Մաշկի գնահատում և մաքրում', 'Նրբագույն քերծում', 'Հիալուրոնային թթվի ներարկում', 'Սառեցնող դիմակի կիրառում', 'Պաշտպանիչ խոնավացուցիչի կիրառում']
    },
    duration: 75,
    price: 120,
    currency: '€',
    image: 'https://images.pexels.com/photos/3985322/pexels-photo-3985322.jpeg'
  },
  {
    id: 'vitamin-c-brightening',
    name: {
      en: 'Vitamin C Brightening Facial',
      fr: 'Soin Éclat Vitamine C',
      ru: 'Осветляющий Уход с Витамином С',
      uk: 'Освітлюючий Догляд з Вітаміном С',
      hy: 'C Վիտամինով Փայլեցնող Խնամք'
    },
    description: {
      en: 'Targeted treatment to reduce dark spots, even skin tone, and boost radiance using high-grade vitamin C and complementary actives.',
      fr: 'Traitement ciblé pour réduire les taches brunes, unifier le teint et booster l\'éclat avec de la vitamine C de haute qualité.',
      ru: 'Направленное лечение для уменьшения пигментных пятен, выравнивания тона кожи и придания сияния с помощью витамина С.',
      uk: 'Спрямоване лікування для зменшення пігментних плям, вирівнювання тону шкіри та надання сяйва за допомогою вітаміну С.',
      hy: 'Նպատակային բուժում մուգ բծերը նվազեցնելու, մաշկի գույնը հավասարակշռելու և փայլը բարձրացնելու համար:'
    },
    objective: {
      en: 'Reduce dark spots and hyperpigmentation, even skin tone, boost radiance and luminosity',
      fr: 'Réduire les taches brunes et l\'hyperpigmentation, unifier le teint, booster l\'éclat',
      ru: 'Уменьшить темные пятна и гиперпигментацию, выровнять тон кожи, повысить сияние',
      uk: 'Зменшити темні плями та гіперпігментацію, вирівняти тон шкіри, підвищити сяйво',
      hy: 'Նվազեցնել մուգ բծերը և գերմանրաբանությունը, հավասարակշռել մաշկի գույնը, բարձրացնել փայլը'
    },
    suitableFor: {
      en: 'Skin with dark spots, uneven tone, sun damage, or dullness needing brightening',
      fr: 'Peau avec taches brunes, teint inégal, dommages solaires ou ternissure nécessitant éclat',
      ru: 'Кожа с темными пятнами, неровным тоном, солнечными повреждениями или тусклостью',
      uk: 'Шкіра з темними плямами, нерівним тоном, сонячними пошкодженнями або тьмяністю',
      hy: 'Մուգ բծերով, անհավասար գույնով, արևային վնասվածքներով կամ մգացած մաշկ'
    },
    process: {
      en: ['Double cleansing', 'Enzyme exfoliation', 'Vitamin C serum application', 'Brightening mask treatment', 'SPF protection application'],
      fr: ['Double nettoyage', 'Exfoliation enzymatique', 'Application de sérum vitamine C', 'Traitement masque éclat', 'Application protection SPF'],
      ru: ['Двойное очищение', 'Энзимное отшелушивание', 'Нанесение сыворотки с витамином С', 'Осветляющая маска', 'Нанесение SPF защиты'],
      uk: ['Подвійне очищення', 'Ферментне відлущування', 'Нанесення сироватки з вітаміном С', 'Освітлююча маска', 'Нанесення SPF захисту'],
      hy: ['Կրկնակի մաքրում', 'Էնզիմային քերծում', 'C վիտամինի սերումի կիրառում', 'Փայլեցնող դիմակի բուժում', 'SPF պաշտպանության կիրառում']
    },
    duration: 60,
    price: 95,
    currency: '€',
    image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg'
  },
  {
    id: 'sensitive-skin-care',
    name: {
      en: 'Sensitive Skin Soothing Treatment',
      fr: 'Soin Apaisant Peau Sensible',
      ru: 'Успокаивающий Уход для Чувствительной Кожи',
      uk: 'Заспокійливий Догляд для Чутливої Шкіри',
      hy: 'Զգայուն Մաշկի Հանգստացնող Խնամք'
    },
    description: {
      en: 'Gentle, calming treatment specifically designed for sensitive and reactive skin types using natural, hypoallergenic ingredients.',
      fr: 'Traitement doux et apaisant spécialement conçu pour les peaux sensibles et réactives avec des ingrédients naturels hypoallergéniques.',
      ru: 'Мягкий, успокаивающий уход, специально разработанный для чувствительной и реактивной кожи с натуральными гипоаллергенными ингредиентами.',
      uk: 'М\'який, заспокійливий догляд, спеціально розроблений для чутливої та реактивної шкіри з натуральними гіпоалергенними інгредієнтами.',
      hy: 'Նրբագույն, հանգստացնող խնամք, հատուկ նախագծված զգայուն մաշկի համար՝ բնական հիպոալերգեն բաղադրիչներով:'
    },
    objective: {
      en: 'Calm irritation and redness, strengthen skin barrier, reduce sensitivity and reactivity',
      fr: 'Calmer l\'irritation et les rougeurs, renforcer la barrière cutanée, réduire la sensibilité',
      ru: 'Успокоить раздражение и покраснения, укрепить кожный барьер, снизить чувствительность',
      uk: 'Заспокоїти подразнення та почервоніння, зміцнити шкірний бар\'єр, зменшити чутливість',
      hy: 'Հանգստացնել գրգռվածությունը և կարմրությունը, ամրապնդել մաշկի պաշտպանիչ շերտը'
    },
    suitableFor: {
      en: 'Sensitive, reactive, or irritated skin prone to redness and inflammation',
      fr: 'Peau sensible, réactive ou irritée sujette aux rougeurs et inflammations',
      ru: 'Чувствительная, реактивная или раздраженная кожа, склонная к покраснениям',
      uk: 'Чутлива, реактивна або подразнена шкіра, схильна до почервонінь',
      hy: 'Զգայուն, ռեակտիվ կամ գրգռված մաշկ, որը հակված է կարմրությանը'
    },
    process: {
      en: ['Gentle milk cleanser', 'Soothing toner application', 'Calming serum treatment', 'Anti-inflammatory mask', 'Barrier repair moisturizer'],
      fr: ['Nettoyant lait doux', 'Application tonique apaisant', 'Traitement sérum calmant', 'Masque anti-inflammatoire', 'Crème réparatrice barrière cutanée'],
      ru: ['Мягкое молочко для умывания', 'Нанесение успокаивающего тоника', 'Лечение успокаивающей сывороткой', 'Противовоспалительная маска', 'Восстанавливающий барьерный крем'],
      uk: ['М\'яке молочко для вмивання', 'Нанесення заспокійливого тоніка', 'Лікування заспокійливою сироваткою', 'Протизапальна маска', 'Відновлюючий бар\'єрний крем'],
      hy: ['Նրբագույն կաթնային մաքրիչ', 'Հանգստացնող տոնիկի կիրառում', 'Հանգստացնող սերումի բուժում', 'Հակաբորբոքային դիմակ', 'Պաշտպանիչ խոնավացուցիչ']
    },
    duration: 60,
    price: 85,
    currency: '€',
    image: 'https://images.pexels.com/photos/3985347/pexels-photo-3985347.jpeg'
  }
];