class VoiceGuide {
  enabled = false;
  private speaking = false;

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) this.stop();
  }

  stop(): void {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    this.speaking = false;
  }

  speak(en: string, _te: string): void {
    if (!this.enabled || this.speaking || !('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(en);
    const voices = window.speechSynthesis.getVoices();
    const english = voices.find((voice) => voice.lang.toLowerCase().startsWith('en')) ?? voices[0];
    if (english) utterance.voice = english;
    utterance.lang = 'en-IN';
    utterance.text = en;
    utterance.rate = 0.84;
    utterance.pitch = 1.12;
    utterance.volume = 0.65;
    utterance.onend = () => {
      this.speaking = false;
    };
    utterance.onerror = () => {
      this.speaking = false;
    };
    this.speaking = true;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
}

export const voiceGuide = new VoiceGuide();
