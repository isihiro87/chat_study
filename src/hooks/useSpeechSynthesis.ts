import { useState, useCallback, useEffect, useRef } from 'react';

interface UseSpeechSynthesisReturn {
  speak: (text: string) => void;
  stop: () => void;
  isSpeaking: boolean;
  speakingText: string | null;
  isSupported: boolean;
}

export function useSpeechSynthesis(rate = 1): UseSpeechSynthesisReturn {
  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpeakingText(null);
    utteranceRef.current = null;
  }, [isSupported]);

  const speak = useCallback(
    (text: string) => {
      if (!isSupported) return;

      // 同じテキストを再生中ならトグルで停止
      if (isSpeaking && speakingText === text) {
        stop();
        return;
      }

      // 別のテキスト再生中なら先にキャンセル
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      const voices = window.speechSynthesis
        .getVoices()
        .filter((v) => /^en-US/i.test(v.lang));
      const voice =
        voices.find((v) => /natural|neural|premium|enhanced/i.test(v.name)) ??
        voices.find((v) => /google/i.test(v.name));
      if (voice) utterance.voice = voice;

      utterance.onstart = () => {
        if (utteranceRef.current !== utterance) return;
        setIsSpeaking(true);
        setSpeakingText(text);
      };

      utterance.onend = () => {
        if (utteranceRef.current !== utterance) return;
        setIsSpeaking(false);
        setSpeakingText(null);
        utteranceRef.current = null;
      };

      utterance.onerror = () => {
        if (utteranceRef.current !== utterance) return;
        setIsSpeaking(false);
        setSpeakingText(null);
        utteranceRef.current = null;
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, isSpeaking, speakingText, stop, rate]
  );

  // コンポーネントアンマウント時にクリーンアップ
  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  return { speak, stop, isSpeaking, speakingText, isSupported };
}
