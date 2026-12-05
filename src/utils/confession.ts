export interface SugaQuotePreset {
  id: string;
  label: string;
  quote: string;
  source: string;
}

export interface LetterTemplatePreset {
  id: string;
  label: string;
  headline: string;
  paragraphs: string[];
  askQuestion: string;
  dateIdea: string;
}

export interface ConfessionConfig {
  crushName: string;
  senderName: string;
  headline: string;
  letterBody: string;
  quoteId: string;
  customQuote: string;
  askQuestion: string;
  dateIdea: string;
  polaroidCaptions: string[];
}

export interface NoButtonState {
  attempts: number;
  noLabel: string;
  pleaMessage: string;
  moodCaption: string;
  yesScale: number;
  noScale: number;
  offsetX: number;
  offsetY: number;
  hideNoButton: boolean;
}

const NO_BUTTON_STEPS: Array<{
  label: string;
  plea: string;
  mood: string;
  offset: [number, number];
}> = [
  {
    label: 'Let me think...',
    plea: 'Take your time—even Suga takes a breath before the chorus.',
    mood: 'Shyly peeling tangerines...',
    offset: [0, 0],
  },
  {
    label: 'Wait, really?',
    plea: 'What if I bring a whole basket of sweet tangerines and iced americanos?',
    mood: 'Offering fresh tangerines!',
    offset: [86, 14],
  },
  {
    label: 'Not even for 🍊?',
    plea: 'I literally practiced the First Love piano intro at 2 AM for you...',
    mood: 'Sweating at the piano keys...',
    offset: [-92, 26],
  },
  {
    label: 'Lil Meow Meow is sad',
    plea: 'Look at this sleepy kitty—how could you say no to Lil Meow Meow?',
    mood: 'Giving tiny cat puppy-eyes...',
    offset: [78, 36],
  },
  {
    label: 'Breaking my Seesaw!',
    plea: 'My heart is on a Seesaw and you keep tipping it off balance!',
    mood: 'Wobbling on the Seesaw...',
    offset: [-82, 16],
  },
  {
    label: 'Agust D says wait!',
    plea: 'Even Agust D paused his mixtape to ask if you meant to click Yes.',
    mood: 'Dramatic K-drama gasp!',
    offset: [94, 24],
  },
  {
    label: 'Catch me if you can!',
    plea: 'Okay, this button has faster footwork than the BTS choreo now.',
    mood: 'Running away in pastel slow-mo...',
    offset: [-88, 34],
  },
  {
    label: 'Tiny last try...',
    plea: 'Look how huge the Yes button got—it’s practically begging for a click!',
    mood: 'Holding up a giant purple heart!',
    offset: [64, 20],
  },
];

export function getNoButtonState(attempts: number): NoButtonState {
  const safeAttempts = Math.max(0, Math.floor(attempts));
  const hideNoButton = safeAttempts >= NO_BUTTON_STEPS.length;
  const stepIndex = Math.min(safeAttempts, NO_BUTTON_STEPS.length - 1);
  const step = NO_BUTTON_STEPS[stepIndex];
  const yesScale = Math.min(1.42, 1 + safeAttempts * 0.06);
  const noScale = Math.max(0.76, 1 - safeAttempts * 0.03);

  return {
    attempts: safeAttempts,
    noLabel: step.label,
    pleaMessage: hideNoButton
      ? 'Okay, the No button packed its bags—only Yes is left for our Love Yourself chapter!'
      : step.plea,
    moodCaption: hideNoButton ? 'Ready for your Yes!' : step.mood,
    yesScale: Number(yesScale.toFixed(2)),
    noScale: Number(noScale.toFixed(2)),
    offsetX: safeAttempts === 0 ? 0 : step.offset[0],
    offsetY: safeAttempts === 0 ? 0 : step.offset[1],
    hideNoButton,
  };
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    crushName?: string;
    senderName?: string;
    letterBody?: string;
    askQuestion?: string;
  };
}

export const SUGA_QUOTE_PRESETS: SugaQuotePreset[] = [
  {
    id: 'first-love',
    label: 'First Love · Piano Memory',
    quote:
      '"In the corner of my memory, a brown piano settled in one place—and just like that melody, every quiet thought of mine keeps finding its way back to you."',
    source: 'Inspired by Suga · First Love (Wings / Love Yourself Tour)',
  },
  {
    id: 'seesaw',
    label: 'Trivia 轉 : Seesaw',
    quote:
      '"Maybe love isn’t meant to be an exhausting seesaw—when I’m with you, the balance feels effortless, warm, and soft as a pastel evening."',
    source: 'Inspired by Suga · Love Yourself: Answer',
  },
  {
    id: 'answer-love-myself',
    label: 'Answer : Love Myself',
    quote:
      '"You taught me that loving someone begins with warmth and honesty. You are the softest verse in my favorite chapter."',
    source: 'Inspired by BTS · Love Yourself: Answer',
  },
  {
    id: 'tangerine-day',
    label: 'Tangerines & Quiet Afternoons',
    quote:
      '"Like Yoongi peeling tangerines in peace, my favorite moments are the quiet, unhurried ones spent laughing next to you."',
    source: 'Suga Bias Special Note',
  },
];

export const LETTER_TEMPLATE_PRESETS: LetterTemplatePreset[] = [
  {
    id: 'suga-melody',
    label: 'Suga Melody (Default)',
    headline: 'You make my heart bloom like Love Yourself',
    paragraphs: [
      'Every time I see you smile, it feels like the moment the stadium lights fade and the whole purple ocean lights up—quietly breathtaking, unforgettable, and full of warmth.',
      'I know how much Min Yoongi’s music means to you—the gentle piano chords, the late-night sincerity, and even the little tangerine moments that make you smile. Watching you light up over the things you love has become my favorite melody.',
      'I wanted to make something just for you, wrapped in soft pastels and quiet piano notes, to finally tell you what I have been holding onto for a while: I really, truly like you.',
    ],
    askQuestion: 'Will you go on a date with me?',
    dateIdea: 'Iced Americanos, fresh tangerines & a late-night walk listening to your favorite playlist',
  },
  {
    id: 'shy-note',
    label: 'Sweet & Shy',
    headline: 'A small note I kept in my pocket',
    paragraphs: [
      'I tried putting this into words a hundred times, and every draft sounded too simple compared to how genuinely happy I feel whenever we talk.',
      'You deserve someone who notices the little details—your favorite Suga eras, the songs you replay when it rains, and every small thing that makes your eyes shine.',
      'So here is my honest confession, softly and without hesitation: you are my favorite person to think about.',
    ],
    askQuestion: 'Would you let me take you out this weekend?',
    dateIdea: 'Cozy corner cafe, sweet pastries & sharing one pair of earphones',
  },
  {
    id: 'concert-promise',
    label: 'Purple Ocean Promise',
    headline: 'In every universe, I’d find you in the crowd',
    paragraphs: [
      'BTS sang about finding beauty in every version of ourselves during Love Yourself—and somehow, meeting you made every ordinary day feel like an encore.',
      'Like a gentle piano riff looping through a quiet room, my thoughts keep returning to your laugh, your kindness, and how safe everything feels around you.',
      'If you let me, I would love to make a hundred more memories together—starting right here.',
    ],
    askQuestion: 'Will you be my favorite person?',
    dateIdea: 'Sunset terrace picnic, polaroid photos & a slow piano soundtrack',
  },
];

export const DEFAULT_POLAROID_CAPTIONS: string[] = [
  'First Love · Quiet Piano Keys',
  'Purple Ocean · Love Yourself Era',
  'Sweet Tangerines & Sleepy Kitty',
  'Seoul Terrace · Guitar & Iced Coffee',
  'Iridescent Petals & Soft Letters',
  'Pastel Horizon · Seven Silhouettes',
];

export const DEFAULT_CONFESSION_CONFIG: ConfessionConfig = {
  crushName: 'My Favorite Person',
  senderName: 'Your Secret Admirer',
  headline: LETTER_TEMPLATE_PRESETS[0].headline,
  letterBody: LETTER_TEMPLATE_PRESETS[0].paragraphs.join('\n\n'),
  quoteId: SUGA_QUOTE_PRESETS[0].id,
  customQuote: '',
  askQuestion: LETTER_TEMPLATE_PRESETS[0].askQuestion,
  dateIdea: LETTER_TEMPLATE_PRESETS[0].dateIdea,
  polaroidCaptions: [...DEFAULT_POLAROID_CAPTIONS],
};

const STORAGE_KEY = 'ly_suga_confession_v1';

export function getActiveQuote(config: ConfessionConfig): { quote: string; source: string } {
  if (config.customQuote.trim().length > 0) {
    return {
      quote: config.customQuote.trim(),
      source: `Dedicated to ${config.crushName || 'You'}`,
    };
  }
  const found = SUGA_QUOTE_PRESETS.find((q) => q.id === config.quoteId);
  const preset = found ?? SUGA_QUOTE_PRESETS[0];
  return { quote: preset.quote, source: preset.source };
}

export function splitLetterParagraphs(letterBody: string): string[] {
  return letterBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

export function validateConfessionForm(config: ConfessionConfig): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  if (!config.crushName.trim()) {
    errors.crushName = 'Please enter your crush’s name.';
  }
  if (!config.senderName.trim()) {
    errors.senderName = 'Please enter your name or nickname.';
  }
  if (splitLetterParagraphs(config.letterBody).length === 0) {
    errors.letterBody = 'Please write at least one heartfelt line in your letter.';
  }
  if (!config.askQuestion.trim()) {
    errors.askQuestion = 'Please enter your confession question.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type DateVibeSticker = 'tangerine' | 'coffee' | 'piano' | 'cat' | 'purple-heart' | 'guitar';

export interface DateVibeOption {
  id: string;
  label: string;
  sticker: 'tangerine' | 'coffee' | 'piano';
  plan: string;
  outcomeHeadline: string;
  outcomeSubtitle: string;
  ticketTitle: string;
  ticketCode: string;
  bannerSrc: string;
  bannerAlt: string;
  bannerCaption: string;
  outcomeStickers: [DateVibeSticker, DateVibeSticker, DateVibeSticker];
}

export const DATE_VIBE_OPTIONS: DateVibeOption[] = [
  {
    id: 'tangerine-walk',
    label: 'Tangerines & Park Walk',
    sticker: 'tangerine',
    plan: 'Sweet tangerines, golden-hour photos & a slow park walk talking about our favorite songs',
    outcomeHeadline: 'Sweet tangerines & golden-hour walks with you!',
    outcomeSubtitle:
      'I’m already packing the sweetest tangerines for our slow park walk together.',
    ticketTitle: 'Tangerine Walk Date Pass',
    ticketCode: 'NO. 0309 · TANGERINE',
    bannerSrc: './src/assets/images/suga_tangerine_cat_1796483004766.jpg',
    bannerAlt: 'Sleepy white cream cat curled beside fresh tangerines and handwritten piano sheet music',
    bannerCaption: 'Tangerines & Golden-Hour Park Walk',
    outcomeStickers: ['tangerine', 'purple-heart', 'cat'],
  },
  {
    id: 'americano-cafe',
    label: 'Iced Americano & Cafe',
    sticker: 'coffee',
    plan: 'Iced Americanos, corner window seats, sweet pastries & a soft acoustic playlist together',
    outcomeHeadline: 'Iced Americanos & a cozy corner table for two!',
    outcomeSubtitle:
      'Just like Yoongi’s favorite iced coffee break, I can’t wait for a quiet afternoon talking with you.',
    ticketTitle: 'Iced Americano Cafe Pass',
    ticketCode: 'NO. 0309 · AMERICANO',
    bannerSrc: './src/assets/images/suga_polaroid_cafe_1796483005786.jpg',
    bannerAlt: 'Seoul rooftop cafe at dusk with iced americano, black acoustic guitar, and music notebook',
    bannerCaption: 'Seoul Terrace · Iced Americano & Cafe',
    outcomeStickers: ['coffee', 'purple-heart', 'guitar'],
  },
  {
    id: 'piano-night',
    label: 'Late-Night Piano & BTS',
    sticker: 'piano',
    plan: 'Sharing earphones to Suga’s First Love, warm tea & stargazing under purple skies',
    outcomeHeadline: 'Late-night piano melodies & our Love Yourself encore!',
    outcomeSubtitle:
      'We’ll share one pair of earphones to First Love and turn tonight into our own purple ocean.',
    ticketTitle: 'First Love Piano Night Pass',
    ticketCode: 'NO. 0309 · FIRST LOVE',
    bannerSrc: './src/assets/images/suga_piano_aesthetic_1796483004131.jpg',
    bannerAlt: 'Mint-silver haired pianist playing a vintage grand piano in a sunlit pastel room',
    bannerCaption: 'First Love · Late-Night Piano & BTS',
    outcomeStickers: ['piano', 'purple-heart', 'cat'],
  },
];

export interface AcceptedOutcomeDetails {
  vibe: DateVibeOption;
  headline: string;
  subtitle: string;
  dodgeNote: string | null;
  ticketTitle: string;
  ticketCode: string;
  datePlan: string;
  bannerSrc: string;
  bannerAlt: string;
  bannerCaption: string;
  stickers: [DateVibeSticker, DateVibeSticker, DateVibeSticker];
}

export function getAcceptedOutcome(params: {
  vibeId: string;
  crushName: string;
  noAttempts: number;
}): AcceptedOutcomeDetails {
  const vibe =
    DATE_VIBE_OPTIONS.find((option) => option.id === params.vibeId) ?? DATE_VIBE_OPTIONS[0];
  const safeName = params.crushName.trim() || 'You';
  const attempts = Math.max(0, Math.floor(params.noAttempts));

  return {
    vibe,
    headline: vibe.outcomeHeadline,
    subtitle: `Thank you for saying yes, ${safeName}. ${vibe.outcomeSubtitle}`,
    dodgeNote:
      attempts > 0
        ? `Even after teasing the No button ${attempts} ${attempts === 1 ? 'time' : 'times'}, you picked ${vibe.label}!`
        : null,
    ticketTitle: vibe.ticketTitle,
    ticketCode: vibe.ticketCode,
    datePlan: vibe.plan,
    bannerSrc: vibe.bannerSrc,
    bannerAlt: vibe.bannerAlt,
    bannerCaption: vibe.bannerCaption,
    stickers: vibe.outcomeStickers,
  };
}

export function getBoardIdFromSearch(search: string): string {
  if (!search || search === '?') {
    return 'default';
  }
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const raw = params.get('board')?.trim() ?? '';
  if (!/^[a-zA-Z0-9_-]{1,40}$/.test(raw)) {
    return 'default';
  }
  return raw;
}

export function isSafeClientImageUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return true;
  }
  if (/^\/(frames|uploads)\/[a-zA-Z0-9._-]+$/.test(trimmed) && !trimmed.includes('..')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function encodeConfessionToSearch(config: ConfessionConfig, boardId?: string): string {
  const params = new URLSearchParams();
  if (boardId && boardId !== 'default' && /^[a-zA-Z0-9_-]{1,40}$/.test(boardId)) {
    params.set('board', boardId);
  }
  if (config.crushName !== DEFAULT_CONFESSION_CONFIG.crushName) {
    params.set('to', config.crushName);
  }
  if (config.senderName !== DEFAULT_CONFESSION_CONFIG.senderName) {
    params.set('from', config.senderName);
  }
  if (config.headline !== DEFAULT_CONFESSION_CONFIG.headline) {
    params.set('head', config.headline);
  }
  if (config.letterBody !== DEFAULT_CONFESSION_CONFIG.letterBody) {
    params.set('msg', config.letterBody);
  }
  if (config.quoteId !== DEFAULT_CONFESSION_CONFIG.quoteId) {
    params.set('qid', config.quoteId);
  }
  if (config.customQuote.trim()) {
    params.set('cq', config.customQuote.trim());
  }
  if (config.askQuestion !== DEFAULT_CONFESSION_CONFIG.askQuestion) {
    params.set('ask', config.askQuestion);
  }
  if (config.dateIdea !== DEFAULT_CONFESSION_CONFIG.dateIdea) {
    params.set('date', config.dateIdea);
  }
  const hasCustomCaptions = config.polaroidCaptions.some(
    (c, idx) => c !== DEFAULT_POLAROID_CAPTIONS[idx]
  );
  if (hasCustomCaptions) {
    params.set('caps', JSON.stringify(config.polaroidCaptions));
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}

export function decodeConfessionFromSearch(search: string): Partial<ConfessionConfig> | null {
  if (!search || search === '?') {
    return null;
  }
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const keys = ['to', 'from', 'head', 'msg', 'qid', 'cq', 'ask', 'date', 'caps'];
  const hasAny = keys.some((k) => params.has(k));
  if (!hasAny) {
    return null;
  }

  const partial: Partial<ConfessionConfig> = {};
  const to = params.get('to');
  const from = params.get('from');
  const head = params.get('head');
  const msg = params.get('msg');
  const qid = params.get('qid');
  const cq = params.get('cq');
  const ask = params.get('ask');
  const date = params.get('date');
  const caps = params.get('caps');

  if (to !== null) partial.crushName = to;
  if (from !== null) partial.senderName = from;
  if (head !== null) partial.headline = head;
  if (msg !== null) partial.letterBody = msg;
  if (qid !== null) partial.quoteId = qid;
  if (cq !== null) partial.customQuote = cq;
  if (ask !== null) partial.askQuestion = ask;
  if (date !== null) partial.dateIdea = date;
  if (caps !== null) {
    try {
      const parsed = JSON.parse(caps);
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
        partial.polaroidCaptions = DEFAULT_POLAROID_CAPTIONS.map(
          (fallback, idx) => parsed[idx] ?? fallback
        );
      }
    } catch {
      // Ignore malformed captions param
    }
  }
  return partial;
}

export function loadInitialConfessionConfig(search: string): ConfessionConfig {
  const fromUrl = decodeConfessionFromSearch(search);
  if (fromUrl) {
    return {
      ...DEFAULT_CONFESSION_CONFIG,
      ...fromUrl,
      polaroidCaptions: fromUrl.polaroidCaptions ?? [...DEFAULT_CONFESSION_CONFIG.polaroidCaptions],
    };
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ConfessionConfig>;
        return {
          ...DEFAULT_CONFESSION_CONFIG,
          ...parsed,
          polaroidCaptions:
            Array.isArray(parsed.polaroidCaptions) && parsed.polaroidCaptions.length > 0
              ? DEFAULT_POLAROID_CAPTIONS.map(
                  (fallback, idx) => parsed.polaroidCaptions?.[idx] ?? fallback
                )
              : [...DEFAULT_CONFESSION_CONFIG.polaroidCaptions],
        };
      }
    } catch {
      // Ignore invalid localStorage
    }
  }

  return {
    ...DEFAULT_CONFESSION_CONFIG,
    polaroidCaptions: [...DEFAULT_CONFESSION_CONFIG.polaroidCaptions],
  };
}

export function saveConfessionConfig(config: ConfessionConfig): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }
}

export function clearSavedConfessionConfig(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
}
