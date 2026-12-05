import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export interface FrameOverride {
  imageUrl?: string;
  caption?: string;
  updatedAt: string;
}

export type BoardFramesMap = Record<string, FrameOverride>;

export interface FramesStoreData {
  boards: Record<string, BoardFramesMap>;
}

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_CAPTION_LENGTH = 80;
export const VALID_SLOT_IDS = new Set([
  'frame-01',
  'frame-02',
  'frame-03',
  'frame-04',
  'frame-05',
  'frame-06',
  'frame-07',
  'frame-08',
  'frame-09',
  'frame-10',
  'frame-11',
  'frame-12',
  'frame-13',
  'frame-14',
]);

export function isValidSlotId(slotId: string): boolean {
  return VALID_SLOT_IDS.has(slotId);
}

export function sanitizeBoardId(rawBoardId?: string | null): string {
  if (!rawBoardId) {
    return 'default';
  }
  const trimmed = rawBoardId.trim();
  if (!/^[a-zA-Z0-9_-]{1,40}$/.test(trimmed)) {
    return 'default';
  }
  return trimmed;
}

export function isStrictBoardId(rawBoardId: string): boolean {
  return /^[a-zA-Z0-9_-]{1,40}$/.test(rawBoardId);
}

export interface DetectedImageType {
  ext: 'jpg' | 'png' | 'webp' | 'gif';
  mime: string;
}

/**
 * Validates uploaded image buffers strictly via file signature magic bytes
 * so executable files or SVG scripts cannot masquerade as raster photos.
 */
export function detectImageType(buffer: Buffer): DetectedImageType | null {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
    return null;
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }

  // GIF: "GIF87a" or "GIF89a"
  const header6 = buffer.subarray(0, 6).toString('ascii');
  if (header6 === 'GIF87a' || header6 === 'GIF89a') {
    return { ext: 'gif', mime: 'image/gif' };
  }

  return null;
}

export function decodeBase64Image(input: string): Buffer | null {
  if (typeof input !== 'string' || !input.trim()) {
    return null;
  }
  const stripped = input.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/i, '').trim();
  if (!/^[A-Za-z0-9+/=\s]+$/.test(stripped)) {
    return null;
  }
  const buf = Buffer.from(stripped, 'base64');
  if (buf.length === 0 || buf.length > MAX_UPLOAD_BYTES) {
    return null;
  }
  return buf;
}

export function validateSafeImageUrl(rawUrl: string): { valid: boolean; value: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, value: '' };
  }

  // Allow safe internal static frame or server upload paths
  if (/^\/(frames|uploads)\/[a-zA-Z0-9._-]+$/.test(trimmed) && !trimmed.includes('..')) {
    return { valid: true, value: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return {
        valid: false,
        value: '',
        error: 'Only http:// or https:// image URLs are allowed.',
      };
    }
    return { valid: true, value: parsed.toString() };
  } catch {
    return {
      valid: false,
      value: '',
      error: 'Please enter a valid image URL starting with https:// or /frames/...',
    };
  }
}

export function sanitizeCaption(rawCaption?: string): string | undefined {
  if (typeof rawCaption !== 'string') {
    return undefined;
  }
  const cleaned = rawCaption.replace(/[\r\n\t]+/g, ' ').trim();
  if (!cleaned) {
    return undefined;
  }
  return cleaned.slice(0, MAX_CAPTION_LENGTH);
}

export function resolveConfinedUploadPath(uploadsDir: string, filename: string): string | null {
  if (!/^[a-f0-9-]+\.(jpg|png|webp|gif)$/i.test(filename)) {
    return null;
  }
  const baseDir = path.resolve(uploadsDir);
  const resolved = path.resolve(baseDir, filename);
  if (!resolved.startsWith(baseDir + path.sep)) {
    return null;
  }
  return resolved;
}

export class FileFrameStore {
  private readonly dataFile: string;
  private readonly uploadsDir: string;
  private data: FramesStoreData;

  constructor(baseDir: string) {
    const resolvedBase = path.resolve(baseDir);
    this.dataFile = path.join(resolvedBase, 'data', 'frames.json');
    this.uploadsDir = path.join(resolvedBase, 'uploads');
    fs.mkdirSync(path.dirname(this.dataFile), { recursive: true });
    fs.mkdirSync(this.uploadsDir, { recursive: true });
    this.data = this.readFromDisk();
  }

  private readFromDisk(): FramesStoreData {
    try {
      if (!fs.existsSync(this.dataFile)) {
        return { boards: {} };
      }
      const raw = fs.readFileSync(this.dataFile, 'utf8');
      const parsed = JSON.parse(raw) as Partial<FramesStoreData>;
      if (parsed && typeof parsed.boards === 'object' && parsed.boards !== null) {
        return { boards: parsed.boards };
      }
    } catch {
      // Fallback to clean store if manifest is unreadable
    }
    return { boards: {} };
  }

  private writeToDisk(): void {
    const tmpPath = `${this.dataFile}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.dataFile);
  }

  private isUploadReferencedAnywhere(imageUrl: string): boolean {
    for (const board of Object.values(this.data.boards)) {
      for (const entry of Object.values(board)) {
        if (entry.imageUrl === imageUrl) {
          return true;
        }
      }
    }
    return false;
  }

  private removeOrphanUploadIfUnused(imageUrl?: string): void {
    if (!imageUrl || !imageUrl.startsWith('/uploads/')) {
      return;
    }
    if (this.isUploadReferencedAnywhere(imageUrl)) {
      return;
    }
    const filename = imageUrl.slice('/uploads/'.length);
    const target = resolveConfinedUploadPath(this.uploadsDir, filename);
    if (target && fs.existsSync(target)) {
      try {
        fs.unlinkSync(target);
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  getBoardFrames(boardId: string): BoardFramesMap {
    const safeBoard = sanitizeBoardId(boardId);
    return { ...(this.data.boards[safeBoard] ?? {}) };
  }

  saveUploadedImage(
    boardId: string,
    slotId: string,
    buffer: Buffer,
    caption?: string
  ): { override: FrameOverride; frames: BoardFramesMap } {
    if (!isValidSlotId(slotId)) {
      throw new Error('Invalid frame slot ID');
    }
    if (buffer.length > MAX_UPLOAD_BYTES) {
      throw new Error('Uploaded image exceeds the 5 MB size limit.');
    }
    const detected = detectImageType(buffer);
    if (!detected) {
      throw new Error('Unsupported image format. Please upload a JPG, PNG, WebP, or GIF image.');
    }

    const safeBoard = sanitizeBoardId(boardId);
    const filename = `${crypto.randomUUID()}.${detected.ext}`;
    const targetPath = resolveConfinedUploadPath(this.uploadsDir, filename);
    if (!targetPath) {
      throw new Error('Failed to allocate safe upload path.');
    }

    fs.writeFileSync(targetPath, buffer);

    if (!this.data.boards[safeBoard]) {
      this.data.boards[safeBoard] = {};
    }
    const previousUrl = this.data.boards[safeBoard][slotId]?.imageUrl;
    const nextCaption = sanitizeCaption(caption) ?? this.data.boards[safeBoard][slotId]?.caption;

    const override: FrameOverride = {
      imageUrl: `/uploads/${filename}`,
      ...(nextCaption ? { caption: nextCaption } : {}),
      updatedAt: new Date().toISOString(),
    };

    this.data.boards[safeBoard][slotId] = override;
    this.writeToDisk();
    this.removeOrphanUploadIfUnused(previousUrl);

    return { override, frames: this.getBoardFrames(safeBoard) };
  }

  updateSlotMetadata(
    boardId: string,
    slotId: string,
    imageUrlInput: string,
    captionInput?: string
  ): { override: FrameOverride | null; frames: BoardFramesMap } {
    if (!isValidSlotId(slotId)) {
      throw new Error('Invalid frame slot ID');
    }
    const urlCheck = validateSafeImageUrl(imageUrlInput);
    if (!urlCheck.valid) {
      throw new Error(urlCheck.error ?? 'Invalid image URL');
    }

    const safeBoard = sanitizeBoardId(boardId);
    if (!this.data.boards[safeBoard]) {
      this.data.boards[safeBoard] = {};
    }

    const previousUrl = this.data.boards[safeBoard][slotId]?.imageUrl;
    const cleanCaption = sanitizeCaption(captionInput);

    if (!urlCheck.value && !cleanCaption) {
      delete this.data.boards[safeBoard][slotId];
      this.writeToDisk();
      this.removeOrphanUploadIfUnused(previousUrl);
      return { override: null, frames: this.getBoardFrames(safeBoard) };
    }

    const override: FrameOverride = {
      ...(urlCheck.value ? { imageUrl: urlCheck.value } : {}),
      ...(cleanCaption ? { caption: cleanCaption } : {}),
      updatedAt: new Date().toISOString(),
    };

    this.data.boards[safeBoard][slotId] = override;
    this.writeToDisk();

    if (previousUrl && previousUrl !== urlCheck.value) {
      this.removeOrphanUploadIfUnused(previousUrl);
    }

    return { override, frames: this.getBoardFrames(safeBoard) };
  }

  resetSlot(boardId: string, slotId: string): BoardFramesMap {
    if (!isValidSlotId(slotId)) {
      throw new Error('Invalid frame slot ID');
    }
    const safeBoard = sanitizeBoardId(boardId);
    const board = this.data.boards[safeBoard];
    if (board && board[slotId]) {
      const previousUrl = board[slotId].imageUrl;
      delete board[slotId];
      this.writeToDisk();
      this.removeOrphanUploadIfUnused(previousUrl);
    }
    return this.getBoardFrames(safeBoard);
  }

  getUploadFilePath(filename: string): string | null {
    return resolveConfinedUploadPath(this.uploadsDir, filename);
  }
}
