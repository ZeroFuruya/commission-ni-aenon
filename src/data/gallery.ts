export type SugaStickerKind =
  | 'tangerine'
  | 'cat'
  | 'piano'
  | 'coffee'
  | 'purple-heart'
  | 'guitar';

export interface PolaroidPhoto {
  id: string;
  src: string;
  alt: string;
  eraLabel: string;
  dateStamp: string;
  romanticNote: string;
  sticker: SugaStickerKind;
  tapeColor: string;
  rotationClass: string;
}

export const GALLERY_PHOTOS: PolaroidPhoto[] = [
  {
    id: 'suga-piano',
    src: './src/assets/images/suga_piano_aesthetic_1796483004131.jpg',
    alt: 'Mint-silver haired pianist playing a vintage grand piano in a sunlit pastel room',
    eraLabel: 'Suga · First Love Mood',
    dateStamp: '03.09 · D-DAY',
    romanticNote:
      'Every gentle piano note reminds me of how softly you make ordinary afternoons feel.',
    sticker: 'piano',
    tapeColor: 'bg-pink-200/75',
    rotationClass: '-rotate-1',
  },
  {
    id: 'purple-ocean',
    src: './src/assets/images/hero_bts_purple_ocean_1796483004207.jpg',
    alt: 'BTS concert stadium glowing with a purple ARMY lightstick ocean and pink cherry blossom petals',
    eraLabel: 'BTS · Love Yourself Tour',
    dateStamp: '06.13 · ARMY',
    romanticNote:
      'A stadium full of purple light feels just like the way you light up every room you walk into.',
    sticker: 'purple-heart',
    tapeColor: 'bg-purple-200/75',
    rotationClass: 'rotate-1',
  },
  {
    id: 'suga-cat-tangerine',
    src: './src/assets/images/suga_tangerine_cat_1796483004766.jpg',
    alt: 'Sleepy white cream cat curled beside fresh tangerines and handwritten piano sheet music',
    eraLabel: 'Yoongi · Cat & Tangerines',
    dateStamp: '09.01 · SWEET',
    romanticNote:
      'Cozy afternoons, sweet tangerines, and a sleepy kitty—everything that makes a Suga bias smile.',
    sticker: 'tangerine',
    tapeColor: 'bg-amber-200/75',
    rotationClass: 'rotate-1',
  },
  {
    id: 'seoul-rooftop-guitar',
    src: './src/assets/images/suga_polaroid_cafe_1796483005786.jpg',
    alt: 'Seoul rooftop cafe at dusk with iced americano, black acoustic guitar, and music notebook',
    eraLabel: 'Agust D · Rooftop Acoustic',
    dateStamp: '10.13 · SEOUL',
    romanticNote:
      'Iced Americano, an acoustic guitar, and city lights—our future late-night date vibe.',
    sticker: 'coffee',
    tapeColor: 'bg-sky-200/75',
    rotationClass: '-rotate-1',
  },
  {
    id: 'ly-peonies-letter',
    src: './src/assets/images/ly_pastel_bouquet_1796483006726.jpg',
    alt: 'Blush pink peonies, lavender wildflowers, iridescent paper, and cream stationery cards',
    eraLabel: 'Love Yourself · Answer',
    dateStamp: '08.24 · BLOOM',
    romanticNote:
      'Pearlescent petals and cream stationery saved for the confession I finally wrote to you.',
    sticker: 'cat',
    tapeColor: 'bg-rose-200/75',
    rotationClass: '-rotate-1',
  },
  {
    id: 'seven-sunset',
    src: './src/assets/images/bts_seven_silhouettes_1796483004729.jpg',
    alt: 'Seven friends standing together watching a pastel pink and lavender sunset over a wildflower meadow',
    eraLabel: 'Love Yourself · Her',
    dateStamp: '09.18 · SUNSET',
    romanticNote:
      'Golden pastel horizons that feel like the start of our very own favorite chapter.',
    sticker: 'guitar',
    tapeColor: 'bg-violet-200/75',
    rotationClass: 'rotate-1',
  },
];
