import { SugaStickerKind } from './gallery';

export type FrameVariant = 'polaroid' | 'film' | 'scallop' | 'stamp';

export interface FrameCredit {
  artist: string;
  license: string;
  sourceUrl: string;
}

export interface ScatteredFrameSlot {
  id: string;
  slotNumber: string;
  src: string;
  alt: string;
  caption: string;
  placeholderHint: string;
  subject: 'Suga' | 'BTS (OT7)';
  credit: FrameCredit;
  sticker: SugaStickerKind;
  tapeColor: string;
  variant: FrameVariant;
  rotateClass: string;
  animDelay: string;
  side: 'left' | 'right' | 'ribbon';
  topOffset: string;
  horizontalOffset: string;
  widthClass: string;
}

export const SCATTERED_FRAME_SLOTS: ScatteredFrameSlot[] = [
  // Left Margin Artistic Cascade (Desktop)
  {
    id: 'frame-01',
    slotNumber: '01',
    src: './frames/frame-01.jpg',
    alt: 'Suga smiling during the BTS 5th Anniversary Party photoshoot in Los Angeles (May 2018)',
    caption: 'Suga · LA Afternoon',
    placeholderHint: 'Your Photo 01',
    subject: 'Suga',
    credit: {
      artist: 'Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch,_May_2018_02.jpg',
    },
    sticker: 'piano',
    tapeColor: 'bg-pink-200/85',
    variant: 'polaroid',
    rotateClass: '-rotate-6',
    animDelay: '0s',
    side: 'left',
    topOffset: 'top-24',
    horizontalOffset: 'left-4 2xl:left-10',
    widthClass: 'w-36 2xl:w-44',
  },
  {
    id: 'frame-02',
    slotNumber: '02',
    src: './frames/frame-02.jpg',
    alt: 'Suga performing live on stage during the Agust D Tour at UBS Arena (April 2023)',
    caption: 'Agust D · Stage Light',
    placeholderHint: 'Your Photo 02',
    subject: 'Suga',
    credit: {
      artist: 'Lynn Jatania',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:SUGA_of_BTS_-_Agust_D_Tour_2023_-_UBS_Belmont_Arena_April_27,_2023_Photo_1.jpg',
    },
    sticker: 'tangerine',
    tapeColor: 'bg-amber-200/85',
    variant: 'stamp',
    rotateClass: 'rotate-6',
    animDelay: '0.8s',
    side: 'left',
    topOffset: 'top-[320px]',
    horizontalOffset: 'left-10 2xl:left-24',
    widthClass: 'w-36 2xl:w-40',
  },
  {
    id: 'frame-03',
    slotNumber: '03',
    src: './frames/frame-03.jpg',
    alt: 'All seven BTS members bowing together at the end of the Love Yourself concert in Nagoya (January 2019)',
    caption: 'Purple Ocean · Nagoya',
    placeholderHint: 'Your Photo 03',
    subject: 'BTS (OT7)',
    credit: {
      artist: 'I Dare U JK',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:BTS_at_the_end_of_Love_Yourself_concert_in_Nagoya,_13_January_2019.jpg',
    },
    sticker: 'purple-heart',
    tapeColor: 'bg-purple-200/85',
    variant: 'film',
    rotateClass: '-rotate-3',
    animDelay: '1.5s',
    side: 'left',
    topOffset: 'top-[600px]',
    horizontalOffset: 'left-3 2xl:left-8',
    widthClass: 'w-40 2xl:w-44',
  },
  {
    id: 'frame-04',
    slotNumber: '04',
    src: './frames/frame-04.jpg',
    alt: 'Suga portrait in warm sunlit LA afternoon during BTS 5th Anniversary photoshoot (May 2018)',
    caption: 'Soft Smile · Min Yoongi',
    placeholderHint: 'Your Photo 04',
    subject: 'Suga',
    credit: {
      artist: 'Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch,_May_2018_04.jpg',
    },
    sticker: 'cat',
    tapeColor: 'bg-rose-200/85',
    variant: 'polaroid',
    rotateClass: 'rotate-4',
    animDelay: '2.1s',
    side: 'left',
    topOffset: 'top-[910px]',
    horizontalOffset: 'left-8 2xl:left-20',
    widthClass: 'w-36 2xl:w-44',
  },
  {
    id: 'frame-05',
    slotNumber: '05',
    src: './frames/frame-05.jpg',
    alt: 'Suga in pastel pink jacket behind the scenes of Boy With Luv (March 2019)',
    caption: 'Boy With Luv · Pastel',
    placeholderHint: 'Your Photo 05',
    subject: 'Suga',
    credit: {
      artist: 'Min Kyung-bin for Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_Dispatch_%22Boy_With_Luv%22_MV_behind_the_scene_shooting,_15_March_2019_04.jpg',
    },
    sticker: 'coffee',
    tapeColor: 'bg-sky-200/85',
    variant: 'scallop',
    rotateClass: '-rotate-6',
    animDelay: '0.4s',
    side: 'left',
    topOffset: 'top-[1220px]',
    horizontalOffset: 'left-4 2xl:left-10',
    widthClass: 'w-36 2xl:w-40',
  },

  // Right Margin Artistic Cascade (Desktop)
  {
    id: 'frame-06',
    slotNumber: '06',
    src: './frames/frame-06.jpg',
    alt: 'BTS performing Mic Drop on stage during the Love Yourself tour in Hong Kong (March 2019)',
    caption: 'Love Yourself · Encore',
    placeholderHint: 'Your Photo 06',
    subject: 'BTS (OT7)',
    credit: {
      artist: 'I Dare U JK',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:BTS_performing_%22Mic_Drop%22_during_Love_Yourself_concert_in_Hong_Kong,_24_March_2019_03.jpg',
    },
    sticker: 'purple-heart',
    tapeColor: 'bg-purple-200/85',
    variant: 'scallop',
    rotateClass: 'rotate-6',
    animDelay: '0.5s',
    side: 'right',
    topOffset: 'top-28',
    horizontalOffset: 'right-4 2xl:right-10',
    widthClass: 'w-36 2xl:w-44',
  },
  {
    id: 'frame-07',
    slotNumber: '07',
    src: './frames/frame-07.jpg',
    alt: 'Suga singing under warm spotlight on the Agust D Tour (April 2023)',
    caption: 'Acoustic Nights · Suga',
    placeholderHint: 'Your Photo 07',
    subject: 'Suga',
    credit: {
      artist: 'Lynn Jatania',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:SUGA_of_BTS_-_Agust_D_Tour_2023_-_UBS_Belmont_Arena_April_27,_2023_Photo_5.jpg',
    },
    sticker: 'guitar',
    tapeColor: 'bg-sky-200/85',
    variant: 'polaroid',
    rotateClass: '-rotate-5',
    animDelay: '1.2s',
    side: 'right',
    topOffset: 'top-[340px]',
    horizontalOffset: 'right-10 2xl:right-24',
    widthClass: 'w-36 2xl:w-40',
  },
  {
    id: 'frame-08',
    slotNumber: '08',
    src: './frames/frame-08.jpg',
    alt: 'Suga editorial portrait for Valentino and Marie Claire Korea',
    caption: 'Min Yoongi · Editorial',
    placeholderHint: 'Your Photo 08',
    subject: 'Suga',
    credit: {
      artist: 'Marie Claire Korea',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_Valentino_and_Marie_Claire_Korea_06.jpg',
    },
    sticker: 'tangerine',
    tapeColor: 'bg-amber-200/85',
    variant: 'film',
    rotateClass: 'rotate-3',
    animDelay: '1.9s',
    side: 'right',
    topOffset: 'top-[620px]',
    horizontalOffset: 'right-3 2xl:right-8',
    widthClass: 'w-40 2xl:w-44',
  },
  {
    id: 'frame-09',
    slotNumber: '09',
    src: './frames/frame-09.jpg',
    alt: 'Suga relaxed outdoors during BTS 5th Anniversary Party photoshoot in Los Angeles (May 2018)',
    caption: 'Seesaw Melody · 2018',
    placeholderHint: 'Your Photo 09',
    subject: 'Suga',
    credit: {
      artist: 'Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch,_May_2018_08.jpg',
    },
    sticker: 'piano',
    tapeColor: 'bg-pink-200/85',
    variant: 'stamp',
    rotateClass: '-rotate-4',
    animDelay: '0.9s',
    side: 'right',
    topOffset: 'top-[930px]',
    horizontalOffset: 'right-8 2xl:right-20',
    widthClass: 'w-36 2xl:w-40',
  },
  {
    id: 'frame-10',
    slotNumber: '10',
    src: './frames/frame-10.jpg',
    alt: 'Suga holding microphone during live performance at UBS Arena (April 2023)',
    caption: 'Yoongi · Forever Encore',
    placeholderHint: 'Your Photo 10',
    subject: 'Suga',
    credit: {
      artist: 'Lynn Jatania',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:SUGA_of_BTS_-_Agust_D_Tour_2023_-_UBS_Belmont_Arena_April_27,_2023_Photo_3.jpg',
    },
    sticker: 'cat',
    tapeColor: 'bg-violet-200/85',
    variant: 'polaroid',
    rotateClass: 'rotate-6',
    animDelay: '1.6s',
    side: 'right',
    topOffset: 'top-[1230px]',
    horizontalOffset: 'right-4 2xl:right-10',
    widthClass: 'w-36 2xl:w-44',
  },

  // Center Scattered Scrapbook Ribbon (between Letter & Confession — visible on all viewports)
  {
    id: 'frame-11',
    slotNumber: '11',
    src: './frames/frame-11.jpg',
    alt: 'All seven BTS members together in pastel suits for the Dispatch White Day Special (February 2019)',
    caption: 'OT7 · White Day',
    placeholderHint: 'Your Photo 11',
    subject: 'BTS (OT7)',
    credit: {
      artist: 'Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:BTS_for_Dispatch_White_Day_Special,_27_February_2019_01.jpg',
    },
    sticker: 'tangerine',
    tapeColor: 'bg-amber-200/85',
    variant: 'polaroid',
    rotateClass: '-rotate-3',
    animDelay: '0.2s',
    side: 'ribbon',
    topOffset: '',
    horizontalOffset: '',
    widthClass: 'w-full',
  },
  {
    id: 'frame-12',
    slotNumber: '12',
    src: './frames/frame-12.jpg',
    alt: 'Suga candid smile during BTS 5th Anniversary Party shoot in Los Angeles (May 2018)',
    caption: 'Suga · Sweet Smile',
    placeholderHint: 'Your Photo 12',
    subject: 'Suga',
    credit: {
      artist: 'Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch,_May_2018_10.jpg',
    },
    sticker: 'cat',
    tapeColor: 'bg-pink-200/85',
    variant: 'stamp',
    rotateClass: 'rotate-2',
    animDelay: '0.7s',
    side: 'ribbon',
    topOffset: '',
    horizontalOffset: '',
    widthClass: 'w-full',
  },
  {
    id: 'frame-13',
    slotNumber: '13',
    src: './frames/frame-13.jpg',
    alt: 'BTS performing DNA under rainbow stage lights during Love Yourself concert in Nagoya (January 2019)',
    caption: 'BTS · Love Yourself',
    placeholderHint: 'Your Photo 13',
    subject: 'BTS (OT7)',
    credit: {
      artist: 'I DARE U JK',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:BTS_performing_%22DNA%22_during_the_Love_Yourself_concert_in_Nagoya,_13_January_2019_02.jpg',
    },
    sticker: 'purple-heart',
    tapeColor: 'bg-purple-200/85',
    variant: 'film',
    rotateClass: '-rotate-2',
    animDelay: '1.1s',
    side: 'ribbon',
    topOffset: '',
    horizontalOffset: '',
    widthClass: 'w-full',
  },
  {
    id: 'frame-14',
    slotNumber: '14',
    src: './frames/frame-14.jpg',
    alt: 'Suga performing at the piano & stage during Agust D Tour (April 2023)',
    caption: 'Yoongi · First Love',
    placeholderHint: 'Your Photo 14',
    subject: 'Suga',
    credit: {
      artist: 'Lynn Jatania',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:SUGA_of_BTS_-_Agust_D_Tour_2023_-_UBS_Belmont_Arena_April_27,_2023_Photo_6.jpg',
    },
    sticker: 'piano',
    tapeColor: 'bg-sky-200/85',
    variant: 'scallop',
    rotateClass: 'rotate-3',
    animDelay: '1.5s',
    side: 'ribbon',
    topOffset: '',
    horizontalOffset: '',
    widthClass: 'w-full',
  },
];
