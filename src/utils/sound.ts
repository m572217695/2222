type SoundName = 'click' | 'open' | 'notice';

const tones: Record<SoundName, [number, number, OscillatorType]> = {
  click: [340, 0.045, 'square'],
  open: [520, 0.1, 'square'],
  notice: [180, 0.09, 'sine'],
};

export function playSound(name: SoundName, enabled: boolean) {
  if (!enabled) return;
  try {
    const context = new window.AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const [frequency, duration, type] = tones[name];
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    if (name === 'open') oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + duration);
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);
    oscillator.addEventListener('ended', () => void context.close(), { once: true });
  } catch {
    // 浏览器不支持音频时，页面功能不受影响。
  }
}
