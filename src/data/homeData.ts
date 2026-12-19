// Özel anahtarlar: 'deals' = en yüksek indirimli ürünler,
// 'categories' = Kategoriler sekmesi. Diğerleri DummyJSON kategori adlarıdır.

export type QuickCategory = {
  id: string;
  title: string;
  icon: string;
  slug?: string;
};

export type HeroBanner = {
  id: string;
  subtitle: string;
  title: string;
  badge: string;
  date: string;
  promoTag: string;
  bgColor: string;
  footnote: string;
  slug: string;
};

export type CircleCategory = {
  id: string;
  title: string;
  slug: string;
};

export type DealCard = {
  id: string;
  title: string;
  slug: string;
};

export const QUICK_CATEGORIES: QuickCategory[] = [
  { id: 'all', title: 'Tüm Kategoriler', icon: '⊞', slug: 'categories' },
  { id: 'deals', title: 'Fırsatlar', icon: '🏷️', slug: 'deals' },
  { id: 'phones', title: 'Telefon', icon: '📱', slug: 'smartphones' },
  { id: 'computers', title: 'Bilgisayar', icon: '💻', slug: 'laptops' },
  { id: 'kitchen', title: 'Mutfak', icon: '🍳', slug: 'kitchen-accessories' },
  { id: 'home', title: 'Ev & Yaşam', icon: '🛋️', slug: 'home-decoration' },
  { id: 'beauty', title: 'Güzellik', icon: '💄', slug: 'beauty' },
  { id: 'market', title: 'Market', icon: '🛒', slug: 'groceries' },
];

export const HERO_BANNERS: HeroBanner[] = [
  {
    id: '1',
    subtitle: 'Her gün yeni fırsatlar',
    title: 'Gerçek\nindirimlerle\nlisteni tamamla!',
    badge: 'Yılın Son Fırsatları',
    date: '14-25 Aralık',
    promoTag: 'Peşin fiyatına\n9 taksit fırsatı*',
    bgColor: '#E85D04',
    footnote: 'İndirim seçili ürünlerdedir.',
    slug: 'deals',
  },
  {
    id: '2',
    subtitle: 'Yılın Son Fırsatları',
    title: 'Öne çıkan\nparfüm\nfırsatları',
    badge: 'Çok Satanlar',
    date: '14-25 Aralık',
    promoTag: 'Ek indirimler',
    bgColor: '#E63946',
    footnote: 'İndirim ve ek avantajlar stoklarla sınırlıdır.',
    slug: 'fragrances',
  },
];

export const CIRCLE_CATEGORIES: CircleCategory[] = [
  { id: 'c1', title: 'Tüm Fırsatlar', slug: 'deals' },
  { id: 'c2', title: 'Cep Telefonları', slug: 'smartphones' },
  { id: 'c3', title: 'Bilgisayar', slug: 'laptops' },
  { id: 'c4', title: 'Mutfak', slug: 'kitchen-accessories' },
  { id: 'c5', title: 'Ev ve Yaşam', slug: 'home-decoration' },
  { id: 'c6', title: 'Güzellik', slug: 'beauty' },
  { id: 'c7', title: 'Mobilya', slug: 'furniture' },
];

export const TOP_100_DEALS: DealCard[] = [
  { id: 't1', title: 'Bilgisayar', slug: 'laptops' },
  { id: 't2', title: 'Mutfak', slug: 'kitchen-accessories' },
  { id: 't3', title: 'Ev ve Yaşam', slug: 'home-decoration' },
  { id: 't4', title: 'Güzellik', slug: 'beauty' },
];