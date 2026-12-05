import test from 'node:test';
import assert from 'node:assert/strict';
import { createBurstParticles } from './cuteEffects';

test('createBurstParticles generates generous heart-burst particles with varied shapes and offsets', () => {
  const particles = createBurstParticles(200, 420, 'heart-burst', 7);
  assert.ok(particles.length >= 20);
  assert.ok(particles.some((p) => p.shape === 'heart'));
  assert.ok(particles.some((p) => p.shape === 'sparkle'));
  assert.ok(particles.some((p) => Math.abs(p.tx) > 40));
  assert.ok(particles.every((p) => p.x === 200 && p.y === 420));
});

test('createBurstParticles produces distinct smaller bursts for tap and dodge interactions', () => {
  const tap = createBurstParticles(120, 300, 'tap', 3);
  const dodge = createBurstParticles(150, 340, 'dodge', 4);
  const celebrate = createBurstParticles(240, 500, 'celebrate', 5);

  assert.equal(tap.length, 7);
  assert.equal(dodge.length, 9);
  assert.ok(celebrate.length > tap.length);
  assert.ok(dodge.every((p) => p.durationMs > 0 && p.size >= 10));
});
