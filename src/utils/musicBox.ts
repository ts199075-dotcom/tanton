// Pure Web Audio API gentle music-box melody player for "Happy Birthday"

let audioCtx: AudioContext | null = null;
let stopFlag = false;

const NOTES: Record<string, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
};

const MELODY: Array<[string, number]> = [
  ['C4', 0.28], ['C4', 0.18], ['D4', 0.45], ['C4', 0.45], ['F4', 0.45], ['E4', 0.85],
  ['C4', 0.28], ['C4', 0.18], ['D4', 0.45], ['C4', 0.45], ['G4', 0.45], ['F4', 0.85],
  ['C4', 0.28], ['C4', 0.18], ['C5', 0.45], ['A4', 0.45], ['F4', 0.45], ['E4', 0.45], ['D4', 0.72],
  ['Bb4', 0.28], ['Bb4', 0.18], ['A4', 0.45], ['F4', 0.45], ['G4', 0.45], ['F4', 0.95],
];

export function stopBirthdayMelody() {
  stopFlag = true;
}

export async function playBirthdayMelody(onEnd?: () => void): Promise<void> {
  stopFlag = false;
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }

    let offset = audioCtx.currentTime + 0.05;
    for (const [note, duration] of MELODY) {
      if (stopFlag) break;
      const freq = NOTES[note];
      const osc = audioCtx.createOscillator();
      const overtone = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, offset);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, offset);

      const overtoneGain = audioCtx.createGain();
      overtoneGain.gain.setValueAtTime(0.08, offset);

      gain.gain.setValueAtTime(0.001, offset);
      gain.gain.exponentialRampToValueAtTime(0.16, offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, offset + duration * 0.98);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(offset);
      overtone.start(offset);
      osc.stop(offset + duration);
      overtone.stop(offset + duration);

      offset += duration;
    }

    const totalMs = Math.max(200, (offset - audioCtx.currentTime) * 1000);
    window.setTimeout(() => {
      if (!stopFlag && onEnd) onEnd();
    }, totalMs);
  } catch {
    if (onEnd) onEnd();
  }
}
