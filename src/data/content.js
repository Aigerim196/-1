export const school = {
  shortName: 'Токтогул №1 ЖОББМ',
  fullName: 'Токтогул атындагы №1 жалпы орто билим берүү мектеби',
  tagline: 'Билим — келечектин негизи',
  address: 'улица Масирова 1, Токтогул шаары',
  phone: '+996 (___) ___-___',
  email: 'info@toktogul1school.kg',
  instagram: 'https://www.instagram.com/toktogul_1jobbm/',
  instagramHandle: 'toktogul_1jobbm',
  whatsapp: 'https://wa.me/996700000000',
  foundedYear: 1965,
  mapLink:
    'https://www.google.com/maps/place/Токтогул+Сатылганов+№1+гимназия/@41.6295145,72.6719042,18z',
  mapEmbed:
    'https://www.google.com/maps?q=41.6295145,72.6719042&z=18&hl=ru&output=embed',
};

export const navLinks = [
  { href: '#hero', label: 'Башкы бет' },
  { href: '#about', label: 'Мектеп жөнүндө' },
  { href: '#history', label: 'Тарых' },
  { href: '#director', label: 'Директор' },
  { href: '#teachers', label: 'Мугалимдер' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#news', label: 'Жаңылыктар' },
  { href: '#contact', label: 'Байланыш' },
];

const yearsOfExperience = new Date().getFullYear() - school.foundedYear;

export const achievements = [
  { value: yearsOfExperience, suffix: '+', label: 'Жыл тажрыйба' },
  { value: 850, suffix: '+', label: 'Окуучу' },
  { value: 45, suffix: '+', label: 'Мугалим' },
  { value: 120, suffix: '+', label: 'Жетишкендик' },
];

export const teachers = [
  {
    name: 'Кыдырова Айгүл',
    subject: 'Кыргыз тили жана адабияты',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
  },
  {
    name: 'Исаков Бекзат',
    subject: 'Математика',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  },
  {
    name: 'Садыкова Гүлнара',
    subject: 'Англис тили',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
  },
  {
    name: 'Орозов Нурбек',
    subject: 'Физика',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'Абдыкалыкова Жылдыз',
    subject: 'Биология',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop',
  },
  {
    name: 'Токтогулов Эрмек',
    subject: 'Тарых',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
  },
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1580582932707-658ea837b216?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=400&fit=crop',
];

export const newsItems = [
  {
    title: 'Жаңы окуу жылы башталды',
    excerpt: 'Мектептин ачылыш аземи жана 1-класс окуучулары үчүн саламдашуу иш-чарасы өттү.',
    date: '01.09.2025',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
  },
  {
    title: 'Олимпиадада республикалык жеңиш',
    excerpt: 'Биздин окуучулар математика жана кыргыз тили боюнча республикалык этапта медалга ээ болушту.',
    date: '15.04.2025',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
  },
  {
    title: 'Спорттук мелдеш — 1-орун',
    excerpt: 'Мектеп командасы райондук спорттук оюндарда биринчи орунга чыкты.',
    date: '22.03.2025',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop',
  },
];

export const testimonials = [
  {
    name: 'Айдана Кыдырова',
    grade: '11-класс окуучусу',
    text: 'Бул мектеп мени өзүмө ишенүүгө үйрэтти. Мугалимдер ар дайым колдоо көрсөтүшөт.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
  },
  {
    name: 'Нурлан Беков',
    grade: 'Ата-эне',
    text: 'Балам 5 жылдан бери бул жерде окуйт. Тартип, билим сапаты жана мамиле — баары жогору деңгээлде.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
  },
  {
    name: 'Алина Токтогулова',
    grade: '9-класс окуучусу',
    text: 'Галереядагы иш-чаралар, клубдар жана спорт секциялары мектеп өмүрүн кызыктуу кылат.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop',
  },
];

export const faqItems = [
  {
    q: 'Мектепке кантип катталса болот?',
    a: 'Онлайн кабыл алуу формасын толтуруңуз же мектепке телефон аркылуу чалыңыз. Ата-энелерден паспорт жана билим берүү документтери талап кылынат.',
  },
  {
    q: 'Мектептин иш убактысы кандай?',
    a: 'Дүйшөмбү — жума: 08:00 — 17:00. Иш-чаралар жана секциялар үчүн убакыт кеңейтилүүсү мүмкүн.',
  },
  {
    q: 'Кийинки класска которуу шарттары кандай?',
    a: 'Жылдык баалар жана аттестат боюнча мектеп комиссиясы чечим кабыл алат. Кененирээк маалымат директордун кабинетинен алса болот.',
  },
  {
    q: 'Экскурсия же мектепти көрүүгө болобу?',
    a: 'Ооба, алдын ала телефон же WhatsApp аркылуу жазуу менен келишимге келүүгө болот.',
  },
];
