import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PIANO_TRACKS,
  getStepDurationSeconds,
  getTrackLoopSeconds,
  midiToFreq,
} from './pianoTracks';

test('midiToFreq computes accurate standard pitch frequencies', () => {
  assert.equal(Math.round(midiToFreq(69)), 440);
  assert.equal(Math.round(midiToFreq(60) * 100) / 100, 261.63);
});

test('all piano tracks have valid note bounds within totalSteps for seamless looping', () => {
  assert.ok(PIANO_TRACKS.length >= 3);
  for (const track of PIANO_TRACKS) {
    assert.ok(track.bpm > 0);
    assert.ok(track.totalSteps > 0);
    assert.ok(track.notes.length > 0);
    const stepDur = getStepDurationSeconds(track.bpm, track.stepsPerBeat);
    assert.ok(stepDur > 0);
    assert.ok(getTrackLoopSeconds(track) > 8);
    for (const note of track.notes) {
      assert.ok(note.step >= 0 && note.step < track.totalSteps);
      assert.ok(note.midi >= 21 && note.midi <= 108);
      assert.ok(note.velocity > 0 && note.velocity <= 1);
    }
  }
});
