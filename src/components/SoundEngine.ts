/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SynthesizedSoundEngine {
  private ctx: AudioContext | null = null;
  private musicInterval: any = null;
  private activeNodes: AudioNode[] = [];
  private isMusicPlaying = false;

  private init() {
    if (!this.ctx) {
      // @ts-ignore
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Generate helper white noise buffer
  private createNoiseBuffer(): AudioBuffer {
    if (!this.ctx) this.init();
    const bufferSize = this.ctx!.sampleRate * 2; // 2 seconds
    const buffer = this.ctx!.createBuffer(1, bufferSize, this.ctx!.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // 1. Synthesize Epic Explosion Boom
  public playExplosion() {
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;

      // Noise source for the blast
      const noise = ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer();

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(800, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(10, now + 1.5);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.6, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      // Low frequency sub-bass thump
      const subOsc = ctx.createOscillator();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(120, now);
      subOsc.frequency.exponentialRampToValueAtTime(30, now + 0.4);

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(1.0, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      subOsc.connect(subGain);
      subGain.connect(ctx.destination);

      // Distorted mid oscillator for the crackle
      const midOsc = ctx.createOscillator();
      midOsc.type = 'sawtooth';
      midOsc.frequency.setValueAtTime(250, now);

      const midFilter = ctx.createBiquadFilter();
      midFilter.type = 'bandpass';
      midFilter.frequency.setValueAtTime(300, now);
      midFilter.frequency.exponentialRampToValueAtTime(80, now + 0.3);

      const midGain = ctx.createGain();
      midGain.gain.setValueAtTime(0.3, now);
      midGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      midOsc.connect(midFilter);
      midFilter.connect(midGain);
      midGain.connect(ctx.destination);

      // Start all
      noise.start(now);
      subOsc.start(now);
      midOsc.start(now);

      noise.stop(now + 2);
      subOsc.stop(now + 1);
      midOsc.stop(now + 1);
    } catch (e) {
      console.warn('Audio failure:', e);
    }
  }

  // 2. Synthesize Fighter Jet Flyby (Whoosh + Doppler)
  public playJetWhoosh() {
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;

      const noise = ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer();

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.5;

      // Doppler frequency sweep
      filter.frequency.setValueAtTime(100, now);
      filter.frequency.exponentialRampToValueAtTime(2200, now + 0.8);
      filter.frequency.exponentialRampToValueAtTime(120, now + 2.0);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.5, now + 0.7);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);

      // Low rumble alongside jet
      const rumble = ctx.createOscillator();
      rumble.type = 'triangle';
      rumble.frequency.setValueAtTime(80, now);
      rumble.frequency.linearRampToValueAtTime(45, now + 2.0);

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.3, now);
      rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      rumble.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);

      noise.start(now);
      rumble.start(now);

      noise.stop(now + 2.2);
      rumble.stop(now + 2.2);
    } catch (e) {
      console.warn('Audio failure:', e);
    }
  }

  // 3. Synthesize Heavy Tank Rumble
  public playTankRumble() {
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;

      // Engine rumble (low detuned sawteeth)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(48, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(51, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(110, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      // Track metal squeak (high pitch pulse)
      const tracks = ctx.createOscillator();
      tracks.type = 'sine';
      tracks.frequency.setValueAtTime(1500, now);
      // FM Modulate track squeak
      const fm = ctx.createOscillator();
      fm.type = 'sine';
      fm.frequency.value = 6; // speed of squeaking
      const fmGain = ctx.createGain();
      fmGain.gain.value = 40;

      fm.connect(fmGain);
      fmGain.connect(tracks.frequency);

      const trackGain = ctx.createGain();
      trackGain.gain.setValueAtTime(0.0, now);
      trackGain.gain.linearRampToValueAtTime(0.02, now + 0.2);
      trackGain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      tracks.connect(trackGain);
      trackGain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      tracks.start(now);
      fm.start(now);

      osc1.stop(now + 1.5);
      osc2.stop(now + 1.5);
      tracks.stop(now + 1.5);
      fm.stop(now + 1.5);
    } catch (e) {
      console.warn('Audio failure:', e);
    }
  }

  // 4. Synthesize Sharp Rifle Gunshot
  public playGunshot() {
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;

      const noise = ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer();

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      // Add a metallic click
      const click = ctx.createOscillator();
      click.type = 'triangle';
      click.frequency.setValueAtTime(3000, now);
      click.frequency.exponentialRampToValueAtTime(100, now + 0.02);

      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0.4, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      click.connect(clickGain);
      clickGain.connect(ctx.destination);

      noise.start(now);
      click.start(now);

      noise.stop(now + 0.2);
      click.stop(now + 0.05);
    } catch (e) {
      console.warn('Audio failure:', e);
    }
  }

  // 5. Synthesize Epic Orchestral Military March Music
  public playEpicMarch() {
    if (this.isMusicPlaying) return;
    try {
      this.init();
      this.isMusicPlaying = true;
      const ctx = this.ctx!;
      let step = 0;

      // procedural beat synthesizer
      const playStep = () => {
        const now = ctx.currentTime;

        // Bass orchestral beat (every 4 steps, e.g., heavy low minor roots)
        if (step % 4 === 0) {
          const notes = [55, 48.99, 43.65, 38.89]; // G1, F1, Eb1, D1 (heavy minor march progression)
          const freq = notes[Math.floor(step / 4) % notes.length];

          const bassOsc = ctx.createOscillator();
          bassOsc.type = 'sawtooth';
          bassOsc.frequency.setValueAtTime(freq, now);

          const bassFilter = ctx.createBiquadFilter();
          bassFilter.type = 'lowpass';
          bassFilter.frequency.setValueAtTime(180, now);

          const bassGain = ctx.createGain();
          bassGain.gain.setValueAtTime(0.25, now);
          bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

          bassOsc.connect(bassFilter);
          bassFilter.connect(bassGain);
          bassGain.connect(ctx.destination);

          bassOsc.start(now);
          bassOsc.stop(now + 0.9);
        }

        // Snare drum roll (tactical march)
        if (step % 2 === 0 || step % 8 === 7) {
          const noise = ctx.createBufferSource();
          noise.buffer = this.createNoiseBuffer();

          const snareFilter = ctx.createBiquadFilter();
          snareFilter.type = 'highpass';
          snareFilter.frequency.setValueAtTime(1000, now);

          const snareGain = ctx.createGain();
          // complex militaristic rhythm
          const gainVal = (step % 8 === 7) ? 0.08 : (step % 4 === 0 ? 0.12 : 0.04);
          snareGain.gain.setValueAtTime(gainVal, now);
          snareGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

          noise.connect(snareFilter);
          snareFilter.connect(snareGain);
          snareGain.connect(ctx.destination);

          noise.start(now);
          noise.stop(now + 0.2);
        }

        // Brass fanfare melody (dramatic heroic brass synthesizer)
        if (step % 8 === 0 || step % 8 === 3 || step % 8 === 5) {
          // G3, Bb3, C4, D4 minor brass steps
          const notes = [196.00, 233.08, 261.63, 293.66, 311.13];
          const melodyNote = notes[Math.floor(step / 2) % notes.length] || 220.00;

          const brassOsc = ctx.createOscillator();
          brassOsc.type = 'sawtooth';
          brassOsc.frequency.setValueAtTime(melodyNote, now);
          brassOsc.frequency.linearRampToValueAtTime(melodyNote * 1.01, now + 0.4); // subtle vibrato

          const brassFilter = ctx.createBiquadFilter();
          brassFilter.type = 'lowpass';
          brassFilter.frequency.setValueAtTime(500, now);
          brassFilter.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
          brassFilter.frequency.exponentialRampToValueAtTime(350, now + 0.45);

          const brassGain = ctx.createGain();
          brassGain.gain.setValueAtTime(0.08, now);
          brassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

          brassOsc.connect(brassFilter);
          brassFilter.connect(brassGain);
          brassGain.connect(ctx.destination);

          brassOsc.start(now);
          brassOsc.stop(now + 0.6);
        }

        step++;
      };

      // Loop march music every 250ms (120 BPM)
      this.musicInterval = setInterval(playStep, 250);
    } catch (e) {
      console.warn('Orchestra failure:', e);
    }
  }

  public stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.isMusicPlaying = false;
  }
}

export const SoundEngine = new SynthesizedSoundEngine();
export default SoundEngine;
