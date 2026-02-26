export interface Destination {
  id: string;
  name: string;
  country: string;
  tagline: string;
  description: string;
  image: string;
  priceFrom: number;
  travelTime: string;
  category: 'dagtag' | 'nattag' | 'internationellt';
  featured?: boolean;
}

export const destinations: Destination[] = [
  {
    id: 'kopenhamn',
    name: 'Köpenhamn',
    country: 'Danmark',
    tagline: 'Skandinaviens pärla',
    description: 'Dagliga avgångar från Stockholm och Malmö tar dig direkt till Köpenhamn – staden med Nyhavn, Tivoli och fantastisk matkultur.',
    image: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=800&q=80',
    priceFrom: 199,
    travelTime: '5h från Stockholm',
    category: 'dagtag',
    featured: true,
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Tyskland',
    tagline: 'Kultur, historia & nattliv',
    description: 'Ta nattåget och vakna i en av Europas mest spännande städer. Konst, musik, mat och historia – Berlin har allt.',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80',
    priceFrom: 399,
    travelTime: 'Nattåg, ca 14h',
    category: 'internationellt',
    featured: true,
  },
  {
    id: 'are',
    name: 'Åre',
    country: 'Sverige',
    tagline: 'Sveriges fjällmecka',
    description: 'Res bekvämt över natten till Sveriges populäraste skidort. Sovkupé, restaurangvagn och du vaknar mitt i fjällen.',
    image: 'https://mnd-assets.mynewsdesk.com/image/upload/w_800,c_fill,ar_4:3,q_auto/ryp3tr9kdxigeafp2gd2j0',
    priceFrom: 299,
    travelTime: 'Nattåg, ca 10h',
    category: 'nattag',
    featured: true,
  },
  {
    id: 'oslo',
    name: 'Oslo',
    country: 'Norge',
    tagline: 'Fjordstad med puls',
    description: 'Nyhet! Res med Snälltåget från Malmö till Oslo via Göteborg – dagliga avgångar från 15 juni 2026.',
    image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80',
    priceFrom: 249,
    travelTime: '4h från Göteborg',
    category: 'dagtag',
    featured: true,
  },
  {
    id: 'hamburg',
    name: 'Hamburg',
    country: 'Tyskland',
    tagline: 'Portens stad',
    description: 'Nyhet! Direkttåg mellan Stockholm och Hamburg via Malmö och Köpenhamn. Europas port till världen.',
    image: 'https://mnd-assets.mynewsdesk.com/image/upload/w_800,c_fill,ar_4:3,q_auto/guzojhbz5pjn71jh6wjtc7',
    priceFrom: 349,
    travelTime: 'Dagtåg, ca 10h',
    category: 'internationellt',
    featured: true,
  },
  {
    id: 'dresden',
    name: 'Dresden',
    country: 'Tyskland',
    tagline: 'Elbens Florence',
    description: 'Praktfulla kulturminnen och vackra flodlandskap. Ta nattåget direkt till en av Tysklands vackraste städer.',
    image: 'https://images.unsplash.com/photo-1534313314376-a72289b6181e?w=800&q=80',
    priceFrom: 449,
    travelTime: 'Nattåg, ca 15h',
    category: 'internationellt',
  },
  {
    id: 'osterrike',
    name: 'Österrike',
    country: 'Österrike',
    tagline: 'Direkt till Alperna',
    description: 'Europas längsta nattågslinje tar dig direkt till de österrikiska Alperna. Skidåkning i världsklass.',
    image: 'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=800&q=80',
    priceFrom: 499,
    travelTime: 'Nattåg, ca 20h',
    category: 'internationellt',
  },
  {
    id: 'vemdalen',
    name: 'Vemdalen',
    country: 'Sverige',
    tagline: 'Familjefjällets favorit',
    description: 'Perfekt för familjen. Res bekvämt med nattåg och smidig transfer hela vägen fram till Vemdalen.',
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80',
    priceFrom: 279,
    travelTime: 'Nattåg + buss',
    category: 'nattag',
  },
];

export const categoryLabels: Record<Destination['category'], string> = {
  dagtag: 'Dagtåg',
  nattag: 'Nattåg',
  internationellt: 'Internationellt',
};
