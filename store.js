const STORAGE_KEY = 'ALREWAQ_STORE_V2';

const initialCategories = [
  { id: 'cat-boxes', name: 'البوكسات', sortOrder: 1 },
  { id: 'cat-leaves-rolls', name: 'ورق عنب وملفوف', sortOrder: 2 },
  { id: 'cat-sambosa', name: 'السمبوسة', sortOrder: 3 },
  { id: 'cat-extras', name: 'أصناف إضافية', sortOrder: 4 }
];

const initialMenuItems = [
  // البوكسات
  {
    id: 'box-alrewaq',
    categoryId: 'cat-boxes',
    name: 'بوكس الرواق',
    description: '30 ورق عنب - 10 ملفوف - 8 كبة - 6 منتو',
    price: 58,
    calories: 2080,
    available: true
  },
  {
    id: 'box-family',
    categoryId: 'cat-boxes',
    name: 'بوكس العائلة',
    description: '14 ورق عنب - 14 ملفوف - 8 كبة - 5 منتو - 20 سمبوسة',
    price: 59,
    calories: 2760,
    available: true
  },
  {
    id: 'box-lamma',
    categoryId: 'cat-boxes',
    name: 'بوكس اللمة',
    description: '30 ورق عنب - 10 ملفوف - 30 سمبوسة',
    price: 67,
    calories: 2800,
    available: true
  },
  {
    id: 'box-gatherings',
    categoryId: 'cat-boxes',
    name: 'بوكس الجمعات',
    description: '30 ورق عنب - 10 ملفوف - 8 كبة - 15 سمبوسة',
    price: 64,
    calories: 2500,
    available: true
  },
  {
    id: 'box-alennaby',
    categoryId: 'cat-boxes',
    name: 'بوكس العنابي',
    description: '10 ورق عنب - 10 ملفوف - 8 كبة - 8 سمبوسة - 6 منتو',
    price: 45,
    calories: 1820,
    available: true
  },

  // ورق عنب وملفوف
  {
    id: 'leaves-rolls-80',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف (80 قطعة)',
    description: 'تشكيلة ورق عنب وملفوف 80 قطعة',
    price: 83,
    calories: 2800,
    available: true
  },
  {
    id: 'leaves-rolls-70',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف (70 قطعة)',
    description: 'تشكيلة ورق عنب وملفوف 70 قطعة',
    price: 73,
    calories: 2450,
    available: true
  },
  {
    id: 'leaves-rolls-60',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف (60 قطعة)',
    description: 'تشكيلة ورق عنب وملفوف 60 قطعة',
    price: 63,
    calories: 2100,
    available: true
  },
  {
    id: 'leaves-rolls-50',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف (50 قطعة)',
    description: 'تشكيلة ورق عنب وملفوف 50 قطعة',
    price: 53,
    calories: 1750,
    available: true
  },
  {
    id: 'leaves-rolls-30',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف 30 قطعة',
    description: 'تشكيلة ورق عنب وملفوف 30 قطعة',
    price: 33,
    calories: 800,
    available: true
  },
  {
    id: 'leaves-rolls-25',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف 25 قطعة',
    description: 'تشكيلة ورق عنب وملفوف 25 قطعة',
    price: 28,
    calories: 650,
    available: true
  },
  {
    id: 'leaves-rolls-10',
    categoryId: 'cat-leaves-rolls',
    name: 'بوكس ورق عنب وملفوف 10 قطعة',
    description: 'تشكيلة ورق عنب وملفوف 10 قطع',
    price: 12,
    calories: 260,
    available: true
  },

  // السمبوسة
  {
    id: 'samb-meat-6',
    categoryId: 'cat-sambosa',
    name: 'سمبوسة لحم (6 حبات)',
    description: '6 حبات سمبوسة لحم',
    price: 5,
    calories: 252,
    available: true
  },
  {
    id: 'samb-chicken-6',
    categoryId: 'cat-sambosa',
    name: 'سمبوسة دجاج (6 حبات)',
    description: '6 حبات سمبوسة دجاج',
    price: 5,
    calories: 261,
    available: true
  },
  {
    id: 'samb-white-cheese-6',
    categoryId: 'cat-sambosa',
    name: 'سمبوسة جبنة بيضاء (6 حبات)',
    description: '6 حبات سمبوسة جبنة بيضاء',
    price: 5,
    calories: 250,
    available: true
  },
  {
    id: 'samb-cheddar-6',
    categoryId: 'cat-sambosa',
    name: 'سمبوسة جبنة شدر (6 حبات)',
    description: '6 حبات سمبوسة جبنة شدر',
    price: 5,
    calories: 231,
    available: true
  },
  {
    id: 'samb-liquid-cheese-6',
    categoryId: 'cat-sambosa',
    name: 'سمبوسة جبنة سائل (6 حبات)',
    description: '6 حبات سمبوسة جبنة سائل',
    price: 5,
    calories: 172,
    available: true
  },
  {
    id: 'samb-12',
    categoryId: 'cat-sambosa',
    name: 'سمبوسة (12 حبة)',
    description: '12 حبة سمبوسة مشكلة',
    price: 10,
    calories: 513,
    available: true
  },

  // أصناف إضافية
  {
    id: 'extra-fattah-grape-leaves',
    categoryId: 'cat-extras',
    name: 'فتة ورق عنب',
    description: 'فتة ورق عنب',
    price: 15,
    calories: 230,
    available: true
  },
  {
    id: 'extra-kibbeh-4',
    categoryId: 'cat-extras',
    name: 'كبة 4 حبات (لحم أو دجاج)',
    description: '4 حبات كبة (لحم أو دجاج)',
    price: 5,
    calories: 200,
    available: true
  },
  {
    id: 'extra-mantu-10',
    categoryId: 'cat-extras',
    name: 'منتو 10 قطع',
    description: '10 قطع منتو',
    price: 10,
    calories: 480,
    available: true
  }
];
