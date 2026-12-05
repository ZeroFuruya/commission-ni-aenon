import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DATE_VIBE_OPTIONS,
  DEFAULT_CONFESSION_CONFIG,
  SUGA_QUOTE_PRESETS,
  decodeConfessionFromSearch,
  encodeConfessionToSearch,
  getAcceptedOutcome,
  getActiveQuote,
  getBoardIdFromSearch,
  getNoButtonState,
  isSafeClientImageUrl,
  loadInitialConfessionConfig,
  splitLetterParagraphs,
  validateConfessionForm,
} from './confession';

test('validateConfessionForm catches missing required fields without bypassing validation', () => {
  const invalid = validateConfessionForm({
    ...DEFAULT_CONFESSION_CONFIG,
    crushName: '   ',
    senderName: '',
    letterBody: '\n\n',
    askQuestion: '',
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.crushName);
  assert.ok(invalid.errors.senderName);
  assert.ok(invalid.errors.letterBody);
  assert.ok(invalid.errors.askQuestion);

  const valid = validateConfessionForm(DEFAULT_CONFESSION_CONFIG);
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('URL search encoding and decoding preserves personalized confession details', () => {
  const custom = {
    ...DEFAULT_CONFESSION_CONFIG,
    crushName: 'Jisoo',
    senderName: 'Minho',
    headline: 'For my favorite Suga stan',
    letterBody: 'First paragraph.\n\nSecond paragraph.',
    quoteId: SUGA_QUOTE_PRESETS[1].id,
    askQuestion: 'Coffee this Friday?',
    dateIdea: 'Iced Americano & vinyl cafe',
    polaroidCaptions: ['One', 'Two', 'Three', 'Four', 'Five', 'Six'],
  };

  const search = encodeConfessionToSearch(custom, 'yoongi-album');
  assert.ok(search.startsWith('?'));
  assert.equal(getBoardIdFromSearch(search), 'yoongi-album');

  const loaded = loadInitialConfessionConfig(search);
  assert.equal(loaded.crushName, 'Jisoo');
  assert.equal(loaded.senderName, 'Minho');
  assert.equal(loaded.headline, 'For my favorite Suga stan');
  assert.equal(loaded.letterBody, 'First paragraph.\n\nSecond paragraph.');
  assert.equal(loaded.quoteId, SUGA_QUOTE_PRESETS[1].id);
  assert.equal(loaded.askQuestion, 'Coffee this Friday?');
  assert.equal(loaded.dateIdea, 'Iced Americano & vinyl cafe');
  assert.deepEqual(loaded.polaroidCaptions, ['One', 'Two', 'Three', 'Four', 'Five', 'Six']);
});

test('decodeConfessionFromSearch returns null when no confession query parameters exist', () => {
  assert.equal(decodeConfessionFromSearch(''), null);
  assert.equal(decodeConfessionFromSearch('?autostart=1'), null);
});

test('getNoButtonState escalates plea messages, grows Yes scale, shrinks No scale, and hides No after final attempt', () => {
  const step0 = getNoButtonState(0);
  assert.equal(step0.offsetX, 0);
  assert.equal(step0.offsetY, 0);
  assert.equal(step0.yesScale, 1);
  assert.equal(step0.noScale, 1);
  assert.equal(step0.hideNoButton, false);
  assert.ok(step0.moodCaption.length > 0);

  const step2 = getNoButtonState(2);
  assert.ok(step2.yesScale > 1);
  assert.ok(step2.noScale < 1);
  assert.notEqual(step2.offsetX, 0);
  assert.equal(step2.hideNoButton, false);

  const step8 = getNoButtonState(8);
  assert.equal(step8.hideNoButton, true);
  assert.ok(step8.yesScale > step2.yesScale);
});

test('getActiveQuote prioritizes custom quote over preset and splitLetterParagraphs ignores blank blocks', () => {
  const withCustom = getActiveQuote({
    ...DEFAULT_CONFESSION_CONFIG,
    crushName: 'Hana',
    customQuote: 'You are my favorite song.',
  });
  assert.equal(withCustom.quote, 'You are my favorite song.');
  assert.equal(withCustom.source, 'Dedicated to Hana');

  const paragraphs = splitLetterParagraphs('Line one\n\n  \n\nLine two\n');
  assert.deepEqual(paragraphs, ['Line one', 'Line two']);
});

test('getBoardIdFromSearch and isSafeClientImageUrl enforce safe formats', () => {
  assert.equal(getBoardIdFromSearch('?board=../bad'), 'default');
  assert.equal(getBoardIdFromSearch('?board=suga_love_2026'), 'suga_love_2026');
  assert.equal(isSafeClientImageUrl('https://example.com/photo.jpg'), true);
  assert.equal(isSafeClientImageUrl('/uploads/file-123.jpg'), true);
  assert.equal(isSafeClientImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeClientImageUrl('data:text/html,<svg/>'), false);
});

test('getAcceptedOutcome dynamically reflects each chosen Date Vibe option and dodge attempts', () => {
  const tangerine = getAcceptedOutcome({
    vibeId: DATE_VIBE_OPTIONS[0].id,
    crushName: 'Jisoo',
    noAttempts: 0,
  });
  const americano = getAcceptedOutcome({
    vibeId: DATE_VIBE_OPTIONS[1].id,
    crushName: 'Jisoo',
    noAttempts: 3,
  });
  const piano = getAcceptedOutcome({
    vibeId: DATE_VIBE_OPTIONS[2].id,
    crushName: 'Jisoo',
    noAttempts: 1,
  });

  assert.notEqual(tangerine.headline, americano.headline);
  assert.notEqual(americano.headline, piano.headline);
  assert.notEqual(tangerine.bannerSrc, americano.bannerSrc);
  assert.notEqual(americano.bannerSrc, piano.bannerSrc);
  assert.equal(americano.ticketTitle, 'Iced Americano Cafe Pass');
  assert.equal(americano.ticketCode, 'NO. 0309 · AMERICANO');
  assert.ok(americano.subtitle.includes('Jisoo'));
  assert.equal(tangerine.dodgeNote, null);
  assert.ok(americano.dodgeNote?.includes('3 times'));
  assert.ok(piano.dodgeNote?.includes('1 time'));
});

