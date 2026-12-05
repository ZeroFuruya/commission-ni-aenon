import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  FileFrameStore,
  decodeBase64Image,
  detectImageType,
  resolveConfinedUploadPath,
  sanitizeBoardId,
  validateSafeImageUrl,
} from './frameStore.ts';

test('detectImageType validates genuine JPEG, PNG, and WebP signatures and rejects SVG/text', () => {
  const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const webp = Buffer.from('RIFF\x00\x00\x00\x00WEBPextra', 'latin1');
  const svg = Buffer.from('<svg onload="alert(1)"></svg>', 'utf8');

  assert.deepEqual(detectImageType(jpeg), { ext: 'jpg', mime: 'image/jpeg' });
  assert.deepEqual(detectImageType(png), { ext: 'png', mime: 'image/png' });
  assert.deepEqual(detectImageType(webp), { ext: 'webp', mime: 'image/webp' });
  assert.equal(detectImageType(svg), null);
});

test('validateSafeImageUrl permits safe https and internal paths while blocking unsafe schemes and traversal', () => {
  assert.equal(validateSafeImageUrl('https://commons.wikimedia.org/photo.jpg').valid, true);
  assert.equal(validateSafeImageUrl('/frames/frame-01.jpg').valid, true);
  assert.equal(validateSafeImageUrl('/uploads/abc-123.png').valid, true);
  assert.equal(validateSafeImageUrl('javascript:alert(1)').valid, false);
  assert.equal(validateSafeImageUrl('data:text/html,<script>alert(1)</script>').valid, false);
  assert.equal(validateSafeImageUrl('/frames/../secret.txt').valid, false);
});

test('resolveConfinedUploadPath enforces strict UUID image names inside base directory', () => {
  const base = path.join(os.tmpdir(), 'ly-uploads-test');
  const ok = resolveConfinedUploadPath(base, '123e4567-e89b-12d3-a456-426614174000.jpg');
  assert.ok(ok && ok.startsWith(path.resolve(base) + path.sep));
  assert.equal(resolveConfinedUploadPath(base, '../etc/passwd'), null);
  assert.equal(resolveConfinedUploadPath(base, 'evil.svg'), null);
  assert.equal(sanitizeBoardId('../admin'), 'default');
  assert.equal(sanitizeBoardId('yoongi-2026'), 'yoongi-2026');
});

test('FileFrameStore uploads, persists, updates caption, and cleans up orphaned files on reset', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ly-store-'));
  try {
    const store = new FileFrameStore(tmpDir);
    const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4, 5, 6, 7, 8]);
    const b64 = `data:image/jpeg;base64,${jpegBuf.toString('base64')}`;
    const decoded = decodeBase64Image(b64);
    assert.ok(decoded);

    const saved1 = store.saveUploadedImage('my-board', 'frame-01', decoded, 'Our First Concert');
    const url1 = saved1.override.imageUrl;
    assert.ok(url1 && url1.startsWith('/uploads/') && url1.endsWith('.jpg'));
    const file1 = store.getUploadFilePath(url1.slice('/uploads/'.length));
    assert.ok(file1 && fs.existsSync(file1));

    // Re-instantiate store from disk to verify persistence
    const reloaded = new FileFrameStore(tmpDir);
    const loadedFrames = reloaded.getBoardFrames('my-board');
    assert.equal(loadedFrames['frame-01']?.imageUrl, url1);
    assert.equal(loadedFrames['frame-01']?.caption, 'Our First Concert');

    // Resetting slot deletes the override and removes the orphaned image file
    const afterReset = reloaded.resetSlot('my-board', 'frame-01');
    assert.equal(afterReset['frame-01'], undefined);
    assert.equal(fs.existsSync(file1), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
