import { Product } from '@/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    sku: 'KIM-CAUCASUS-001',
    title: {
      ru: 'Черный Орел',
      en: 'Black Eagle',
      ar: 'النسر الأسود',
      tr: 'Kara Kartal'
    },
    description: {
      ru: 'Премиальное кимоно из коллекции Кавказ. Вдохновлено свободой и силой горных орлов. Плотное плетение Pearl Weave.',
      en: 'Premium kimono from the Caucasus collection. Inspired by the freedom and strength of mountain eagles. Heavy Pearl Weave.',
      ar: 'كيمونو فاخر من مجموعة القوقاز. مستوحى من حرية وقوة نسور الجبال.',
      tr: 'Kafkas koleksiyonundan premium kimono. Dağ kartallarının özgürlüğünden ve gücünden ilham alındı.'
    },
    basePriceUsd: 189.00,
    collection: 'caucasus',
    color: 'Black',
    gsm: 450,
    sizes: [
      { size: 'A0', stock: 5 },
      { size: 'A1', stock: 12 },
      { size: 'A2', stock: 0 }, // Нет в наличии
      { size: 'A3', stock: 3 },
      { size: 'A4', stock: 1 }
    ],
    images: ['/images/products/eagle-black-1.jpg'],
    isPreOrder: false
  },
  {
    id: '2',
    sku: 'KIM-TURKEY-001',
    title: {
      ru: 'Серый Волк',
      en: 'Grey Wolf',
      ar: 'الذئب الرمادي',
      tr: 'Bozkurt'
    },
    description: {
      ru: 'Лимитированное издание. Тюркская мифология в каждом стежке. Вышивка волка на плече.',
      en: 'Limited edition. Turkic mythology in every stitch. Wolf embroidery on the shoulder.',
      ar: 'إصدار محدود. الأساطير التركية في كل غرزة. تطريز ذئب على الكتف.',
      tr: 'Sınırlı üretim. Her dikişte Türk mitolojisi. Omuzda kurt nakışı.'
    },
    basePriceUsd: 210.00,
    collection: 'turkey',
    color: 'Graphite',
    gsm: 500,
    sizes: [
      { size: 'A0', stock: 0 },
      { size: 'A1', stock: 0 },
      { size: 'A2', stock: 0 },
      { size: 'A3', stock: 0 },
      { size: 'A4', stock: 0 }
    ],
    images: ['/images/products/wolf-grey-1.jpg'],
    estimatedDeliveryDate: '2026-06-15',
    isPreOrder: true // Предзаказ
  },
  {
    id: '3',
    sku: 'KIM-GULF-001',
    title: {
      ru: 'Пески Эмиратов',
      en: 'Emirates Sands',
      ar: 'رمال الإمارات',
      tr: 'Emirlik Kumları'
    },
    description: {
      ru: 'Абсолютный минимализм для респектабельных бойцов. Золотая строчка и премиальный хлопок.',
      en: 'Absolute minimalism for respectable fighters. Gold stitching and premium cotton.',
      ar: 'بساطة مطلقة للمقاتلين المحترمين. خياطة ذهبية وقطن فاخر.',
      tr: 'Saygın dövüşçüler için mutlak minimalizm. Altın dikiş ve birinci sınıf pamuk.'
    },
    basePriceUsd: 195.00,
    collection: 'gulf',
    color: 'White',
    gsm: 350, // Легче для жаркого климата
    sizes: [
      { size: 'A0', stock: 2 },
      { size: 'A1', stock: 8 },
      { size: 'A2', stock: 15 },
      { size: 'A3', stock: 5 },
      { size: 'A4', stock: 2 }
    ],
    images: ['/images/products/gulf-white-1.jpg'],
    isPreOrder: false
  }
];
