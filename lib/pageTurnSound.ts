/**
 * A paper page-turn sound, made in the browser with the Web Audio API, so the
 * site needs no audio file. It has three parts: a soft lift as the page
 * leaves the stack, a rustling swish while it turns, and a muffled tap when it
 * lands. Every turn sounds slightly different, like real paper.
 */

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** White noise with random crackles, like paper fibres rubbing. */
function paperNoise(ac: AudioContext, seconds: number, crackle: number): AudioBuffer {
  const length = Math.floor(ac.sampleRate * seconds);
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  let grain = 0;
  for (let i = 0; i < length; i++) {
    if (Math.random() < crackle) grain = 0.5 + Math.random();
    grain *= 0.9992;
    data[i] = (Math.random() * 2 - 1) * (0.3 + grain);
  }
  return buffer;
}

function burst(
  ac: AudioContext,
  out: AudioNode,
  at: number,
  seconds: number,
  shape: (gain: AudioParam, filter: BiquadFilterNode, t: number) => void,
  type: BiquadFilterType,
  crackle: number,
) {
  const src = ac.createBufferSource();
  src.buffer = paperNoise(ac, seconds, crackle);
  src.playbackRate.value = 0.9 + Math.random() * 0.2;
  const filter = ac.createBiquadFilter();
  filter.type = type;
  const gain = ac.createGain();
  shape(gain.gain, filter, at);
  src.connect(filter).connect(gain).connect(out);
  src.start(at);
  src.stop(at + seconds);
}

/** Plays one page turn. `duration` is roughly how long the turn animation takes, in seconds. */
export function playPageTurn(duration = 0.8) {
  const ac = context();
  if (!ac) return;
  const t = ac.currentTime + 0.01;
  const d = Math.max(0.35, Math.min(duration, 1.2));

  const master = ac.createGain();
  master.gain.value = 0.55;
  const highpass = ac.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 180;
  master.connect(highpass).connect(ac.destination);

  // Lift and swish: a band of noise that sweeps up as the page speeds up.
  const swish = d * 0.75;
  burst(
    ac,
    master,
    t,
    swish,
    (g, f, at) => {
      f.Q.value = 0.6;
      f.frequency.setValueAtTime(900, at);
      f.frequency.exponentialRampToValueAtTime(3800, at + swish * 0.45);
      f.frequency.exponentialRampToValueAtTime(1500, at + swish);
      g.setValueAtTime(0.0001, at);
      g.exponentialRampToValueAtTime(0.35, at + 0.04);
      g.exponentialRampToValueAtTime(0.12, at + swish * 0.25);
      g.exponentialRampToValueAtTime(0.42, at + swish * 0.55);
      g.exponentialRampToValueAtTime(0.0001, at + swish);
    },
    'bandpass',
    0.0025,
  );

  // Landing: a short, low, muffled tap as the page settles on the stack.
  const land = t + d * 0.62;
  burst(
    ac,
    master,
    land,
    0.16,
    (g, f, at) => {
      f.frequency.setValueAtTime(900, at);
      f.Q.value = 0.5;
      g.setValueAtTime(0.0001, at);
      g.exponentialRampToValueAtTime(0.55, at + 0.012);
      g.exponentialRampToValueAtTime(0.0001, at + 0.15);
    },
    'lowpass',
    0,
  );
}
