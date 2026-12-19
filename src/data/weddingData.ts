export interface StoryChapter {
  id: string;
  season: string;
  year: string;
  location: string;
  kanji: string;
  title: string;
  summary: string;
  detail: string;
}

export interface CeremonyEvent {
  id: string;
  time: string;
  kanjiTitle: string;
  title: string;
  pavilion: string;
  description: string;
  attireNote?: string;
}

export interface GalleryPiece {
  id: string;
  artKey: 'rain-blossoms' | 'rings-washi' | 'tea-engawa' | 'lantern-river' | 'couple-cranes';
  kanji: string;
  title: string;
  datePlace: string;
  caption: string;
  aspect: 'portrait' | 'landscape';
}

export interface WeddingWish {
  id: string;
  author: string;
  relation: string;
  kanjiSeal: string;
  message: string;
  timestamp: string;
}

export const WEDDING_META = {
  themeTitle: 'Sakura Dreams',
  themeSubtitle: 'A Thousand Petals, One Love',
  themeKanji: '桜夢・千片一愛',
  couple: {
    partnerOne: {
      fullName: 'Haruto Takahashi',
      firstName: 'Haruto',
      kanji: '高橋 悠人',
      parents: 'Eldest son of Kenji & Yumi Takahashi',
      hometown: 'Kanazawa',
      bio: 'An architectural joiner shaped by quiet cedar timbers, morning shadow lines, and patient craft. Haruto sees permanence in the space between things.',
    },
    partnerTwo: {
      fullName: 'Mei Fujimoto',
      firstName: 'Mei',
      kanji: '藤本 芽依',
      parents: 'Daughter of Hiroshi & Emi Fujimoto',
      hometown: 'Kyoto',
      bio: 'A botanical ceramicist working with wild river clay and cherry-wood ash glazes. Mei listens for stillness in wheel-thrown stoneware and seasonal light.',
    },
  },
  date: {
    isoTarget: '2027-04-10T14:00:00+09:00',
    displayDate: 'Saturday, April 10, 2027',
    kanjiDate: '二〇二七年 四月十日 土曜日',
    seasonNote: 'Full Bloom · First Hour of Spring Afternoon (14:00 JST)',
  },
  venue: {
    name: 'Sōgetsutei Gardens & Kamo River Pavilion',
    kanjiName: '京都・東山 草月亭',
    addressLine1: '482 Shimogawara-chō, Higashiyama-ku',
    addressLine2: 'Kyoto 605-0825, Japan',
    dressCode: 'Garden Formal · Soft Ivory, Blossom Pink, Slate, or Spring Kimono',
    rsvpDeadline: 'Please kindly reply by February 20, 2027',
  },
};

export const LOVE_STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-1',
    season: 'Spring Rain',
    year: '2022',
    location: 'Philosopher’s Path, Kyoto',
    kanji: '初逢',
    title: 'First Glance Under Rain-Dappled Blossoms',
    summary: 'An April cloudburst paused beneath a single bamboo-ribbed paper umbrella.',
    detail:
      'What began as two strangers sheltering by a stone canal turned into three unhurried hours talking over roasted green tea while pale petals drifted onto wet slate.',
  },
  {
    id: 'chapter-2',
    season: 'Late Autumn',
    year: '2023',
    location: 'Kamakura Workshop',
    kanji: '共鳴',
    title: 'Quiet Mornings of Wood & Kiln Ash',
    summary: 'Our crafts found a shared language long before we spoke of forever.',
    detail:
      'Haruto shaped cypress display shelves for Mei’s autumn exhibition; Mei glazed tea bowls with ash gathered from his cedar shavings. Our lives folded together like paired sheets of washi.',
  },
  {
    id: 'chapter-3',
    season: 'Full Bloom',
    year: '2025',
    location: 'Arashiyama Dawn',
    kanji: '誓約',
    title: 'A Promise Beneath Paper Lanterns',
    summary: 'At sunrise beside the quiet river mist, a folded paper ring box rested in palm-warmed silk.',
    detail:
      'Before the town woke and while cherry boughs leaned low over dark water, we promised to walk every coming spring side by side—unhurried, attentive, and whole.',
  },
  {
    id: 'chapter-4',
    season: 'New Chapter',
    year: '2027',
    location: 'Higashiyama, Kyoto',
    kanji: '永遠',
    title: 'A Thousand Petals, One Shared Home',
    summary: 'Now we gather our dearest family and friends to witness our vows.',
    detail:
      'Your presence beneath the blossoms of Higashiyama is the true blessing of our celebration. Come sit beside the garden water and begin this spring with us.',
  },
];

export const CEREMONY_SCHEDULE: CeremonyEvent[] = [
  {
    id: 'arrival',
    time: '14:00',
    kanjiTitle: '開門・茶礼',
    title: 'Garden Arrival & Uji Matcha Welcome',
    pavilion: 'Moss Gate & Cedar Tea Veranda',
    description:
      'Guests are greeted with chilled sakura-leaf tea and warm matcha whisked to order while classical koto strings settle the afternoon.',
    attireNote: 'Light wraps recommended for the garden veranda',
  },
  {
    id: 'ceremony',
    time: '15:00',
    kanjiTitle: '誓杯・三々九度',
    title: 'Vows & Traditional San-San-Kudo Exchange',
    pavilion: 'Inner Hinoki Courtyard',
    description:
      'Beneath weeping cherry boughs, Haruto and Mei exchange handwritten vows and share the three-times-three sake ritual uniting both families.',
    attireNote: 'Unplugged ceremony · please keep cameras tucked away',
  },
  {
    id: 'toast',
    time: '16:30',
    kanjiTitle: '花見・乾杯',
    title: 'Sakura Courtyard Toast & Family Portraits',
    pavilion: 'Blossom Stone Terrace',
    description:
      'Raise a chilled yuzu-sake coupe beside the reflecting pond, sign wooden ema wishes, and linger beneath drifting petals.',
  },
  {
    id: 'reception',
    time: '18:00',
    kanjiTitle: '祝宴・懐石',
    title: 'Candlelit Kaiseki Banquet & Lantern Release',
    pavilion: 'Kamo River Glass Hall',
    description:
      'An eight-course Kyoto spring kaiseki dinner paired with artisanal sake and tea pairings, closing with floating lantern wishes on the garden pool.',
    attireNote: 'Vegetarian, vegan & allergy menus tailored via RSVP',
  },
];

export const GALLERY_PIECES: GalleryPiece[] = [
  {
    id: 'g-1',
    artKey: 'rain-blossoms',
    kanji: '花雨',
    title: 'Sheltered Beneath One Wagasa',
    datePlace: 'Spring 2022 · Kyoto Canal',
    caption: 'The quiet April afternoon a sudden rainstorm brought our umbrellas together.',
    aspect: 'landscape',
  },
  {
    id: 'g-2',
    artKey: 'rings-washi',
    kanji: '結輪',
    title: 'Hand-Brushed Gold & Handmade Washi',
    datePlace: 'Winter 2026 · Studio Proof',
    caption: 'Our wedding bands resting on mulberry paper beside a carved vermilion seal.',
    aspect: 'portrait',
  },
  {
    id: 'g-3',
    artKey: 'tea-engawa',
    kanji: '茶時',
    title: 'Two Bowls on the Morning Engawa',
    datePlace: 'Autumn 2024 · Kamakura',
    caption: 'Kiln-fired stoneware and quiet tea before the studio day begins.',
    aspect: 'landscape',
  },
  {
    id: 'g-4',
    artKey: 'lantern-river',
    kanji: '灯影',
    title: 'Lantern Reflections at Twilight',
    datePlace: 'Spring 2025 · Arashiyama',
    caption: 'Dusk along the water where we first spoke of gathering everyone in Kyoto.',
    aspect: 'landscape',
  },
  {
    id: 'g-5',
    artKey: 'couple-cranes',
    kanji: '鶴桜',
    title: 'Twin Cranes & Weeping Sakura',
    datePlace: 'Commemorative Seal · 2027',
    caption: 'A traditional symbol of devotion across seasons—a thousand petals, one love.',
    aspect: 'portrait',
  },
];

export const INITIAL_WISHES: WeddingWish[] = [
  {
    id: 'w-1',
    author: 'Kenji & Yumi Takahashi',
    relation: 'Parents of the Groom',
    kanjiSeal: '寿',
    message:
      'May your home always hold the warmth of morning tea, patient kindness, and enduring joy across every returning spring.',
    timestamp: 'Kanazawa · Blessing Card',
  },
  {
    id: 'w-2',
    author: 'Sora Watanabe',
    relation: 'Childhood Friend & Witness',
    kanjiSeal: '祝',
    message:
      'From late-night studio critiques to Higashiyama under full bloom—could not imagine two souls better matched.',
    timestamp: 'Tokyo · Blessing Card',
  },
  {
    id: 'w-3',
    author: 'Claire & Daniel Laurent',
    relation: 'Kyoto Pottery Guild',
    kanjiSeal: '愛',
    message:
      'Counting the days until April! Bringing our deepest congratulations from Paris to Kamo River.',
    timestamp: 'Paris · Blessing Card',
  },
];
