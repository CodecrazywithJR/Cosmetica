import { Testimonial } from '../types';

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sophie M.',
    rating: 5,
    treatment: 'Advanced Facial Rejuvenation',
    comment: {
      en: 'Elena truly understands what each skin needs. The personalized treatment gave me results I never thought possible. My skin looks 10 years younger!',
      fr: 'Elena comprend vraiment ce dont chaque peau a besoin. Le traitement personnalisé m\'a donné des résultats que je n\'aurais jamais crus possibles.',
      ru: 'Елена действительно понимает, что нужно каждой коже. Персонализированное лечение дало мне результаты, которые я никогда не считала возможными.',
      uk: 'Олена справді розуміє, що потрібно кожній шкірі. Персоналізоване лікування дало мені результати, які я ніколи не вважала можливими.',
      hy: 'Էլենան իսկապես հասկանում է, թե ինչ է պետք յուրաքանչյուր մաշկին: Անհատական բուժումը ինձ տվեց այնպիսի արդյունքներ, որ երբեք հնարավор չէի համարում:'
    }
  },
  {
    id: '2',
    name: 'Maria K.',
    rating: 5,
    treatment: 'HydraGlow Intensive',
    comment: {
      en: 'After years of struggling with dry skin, Elena\'s hydration treatment was a game-changer. My skin feels soft and looks radiant every day.',
      fr: 'Après des années de lutte contre la peau sèche, le traitement d\'hydratation d\'Elena a tout changé. Ma peau est douce et rayonnante.',
      ru: 'После лет борьбы с сухой кожей, гидратационное лечение Елены кардинально изменило ситуацию. Моя кожа мягкая и сияющая.',
      uk: 'Після років боротьби з сухою шкірою, гідратаційне лікування Олени кардинально змінило ситуацію. Моя шкіра м\'яка та сяюча.',
      hy: 'Տարիների չոր մաշկի հետ պայքարից հետո՝ Էլենայի խոնավացման բուժումը ամեն ինչ փոխեց: Իմ մաշկը փափուկ է և փայլուն:'
    }
  },
  {
    id: '3',
    name: 'Anna D.',
    rating: 5,
    treatment: 'Vitamin C Brightening Facial',
    comment: {
      en: 'The dark spots that bothered me for years are finally fading! Elena\'s vitamin C treatment is incredibly effective and gentle.',
      fr: 'Les taches brunes qui me dérangeaient depuis des années s\'estompent enfin ! Le traitement vitamine C d\'Elena est incroyablement efficace.',
      ru: 'Темные пятна, которые беспокоили меня годами, наконец исчезают! Лечение витамином С Елены невероятно эффективно.',
      uk: 'Темні плями, які турбували мене роками, нарешті зникають! Лікування вітаміном С Олени неймовірно ефективне.',
      hy: 'Այն մուգ բծերը, որոնք տարիներ շարունակ ինձ անհանգստացնում էին, վերջապես անհետանում են: Էլենայի C վիտամինի բուժումը անհավատալիորեն արդյունավետ է:'
    }
  }
];