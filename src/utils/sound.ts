import { TYPING_SOUND_FREQUENCIES } from '@constants/index';

/**
 * Web Audio API를 사용한 사운드 재생 클래스
 */
class SoundPlayer {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    // 브라우저 호환성 체크
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      this.audioContext = new AudioContext();
    }
  }

  /**
   * 사운드 활성화/비활성화
   */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  /**
   * 비프음 재생
   */
  private playBeep(frequency: number, duration: number = 50): void {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      // 볼륨 설정 (부드러운 페이드아웃)
      gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        this.audioContext.currentTime + duration / 1000
      );

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration / 1000);
    } catch (error) {
      console.warn('사운드 재생 실패:', error);
    }
  }

  /**
   * 키 입력 사운드
   */
  playKeyPress(): void {
    this.playBeep(TYPING_SOUND_FREQUENCIES.KEY_PRESS, 30);
  }

  /**
   * 정답 입력 사운드
   */
  playCorrect(): void {
    this.playBeep(TYPING_SOUND_FREQUENCIES.KEY_CORRECT, 40);
  }

  /**
   * 오답 입력 사운드
   */
  playError(): void {
    this.playBeep(TYPING_SOUND_FREQUENCIES.KEY_ERROR, 100);
  }

  /**
   * 완료 사운드
   */
  playComplete(): void {
    if (!this.enabled || !this.audioContext) return;

    // 완료 멜로디 (3개 음)
    setTimeout(() => this.playBeep(1200, 100), 0);
    setTimeout(() => this.playBeep(1400, 100), 120);
    setTimeout(() => this.playBeep(1600, 150), 240);
  }

  /**
   * AudioContext 재개 (사용자 인터랙션 후 필요)
   */
  async resume(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
  }
}

// 싱글톤 인스턴스
export const soundPlayer = new SoundPlayer();

