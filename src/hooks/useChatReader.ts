import { chatPronunciation } from '../utils/chatPronunciation';
import { hasRecordings, recordingAt } from '../utils/recordedChats';
import { useEffect, useRef, useState } from 'react';
import { chooseVoice, type ChatCast } from '../utils/chatCast';
import type { ChatContent } from '../data/history-chat/types';

function readText(item: ChatContent, step: number, answered: boolean) {
  switch (item.type) {
    case 'comparison':
      return [item.title, ...item.rows.map((row) => row.join('、'))].join('。');
    case 'image':
      return item.caption || item.alt;
    case 'quiz':
      return answered
        ? item.explanation
        : [
            item.question,
            ...item.options.map((o) => o.letter + '、' + o.text),
          ].join('。');
    case 'end':
      return item.points.join('。');
    case 'whiteboard': {
      const row = item.steps[Math.max(0, step - 1)];
      return [step <= 1 ? item.title : '', row?.formula, row?.annotation]
        .filter(Boolean)
        .join('。');
    }
    default:
      return item.text;
  }
}

export function speechParts(input: string) {
  const template = document.createElement('template');
  template.innerHTML = input.replace(/<br\s*\/?>/gi, '。');
  for (const ruby of template.content.querySelectorAll('ruby')) {
    const kana = ruby.querySelector('rt')?.textContent;
    if (kana) ruby.replaceWith(kana);
  }
  const text = chatPronunciation(template.content.textContent || '')
    .replace(/\\textcolor\{[^{}]*\}/g, '')
    .replace(/\\(?:begin|end)\{[^{}]*\}(?:\{[clr|]+\})?/g, ' ')
    .replace(/\\(?:textcircled|hline|ldots|cdots|underbrace|overline)\b/g, ' ')
    .replace(/\\(?:rightarrow|Rightarrow|to)\b|→/g, '、')
    .replace(/\\leqq?\b|≤|≦/g, ' 小なりイコール ')
    .replace(/\\geqq?\b|≥|≧/g, ' 大なりイコール ')
    .replace(/\\triangle\b/g, ' 三角形 ')
    .replace(/\\bigcirc\b/g, ' まる ')
    .replace(/\\ell\b/g, ' エル ')
    .replace(/\\prime\b/g, ' ダッシュ ')
    .replace(/\\neq\b/g, ' 等しくない ')
    .replace(/\^?\\circ\b/g, ' 度 ')
    .replace(/\\sqrt\{([^{}]+)\}/g, ' ルート $1 ')
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, ' $2 分の $1 ')
    .replace(/\\(?:times|cdot)\b|×/g, ' かける ')
    .replace(/\\div|÷/g, ' わる ')
    .replace(/\\pm|±/g, ' プラスマイナス ')
    .replace(/\\(?:left|right|text|mathrm|quad)\b/g, ' ')
    .replace(/\^\{?2\}?/g, ' の二乗 ')
    .replace(/\^\{?3\}?/g, ' の三乗 ')
    .replace(/\$([^$]+)\$/g, (_, formula: string) =>
      formula
        .replace(/[−－-]/g, ' マイナス ')
        .replace(/</g, ' 小なり ')
        .replace(/>/g, ' 大なり ')
    )
    .replace(/[=$＝]/g, (c) => (c === '$' ? '' : ' イコール '))
    .replace(/[−－-](?=\s*\d)/g, ' マイナス ')
    .replace(/[+＋]/g, ' プラス ')
    .replace(/[{}*\\_^&]/g, ' ')
    .replace(/\s+/g, ' ');
  return text
    .split(/([a-zA-Z][a-zA-Z'’]*(?:[ ,]+[a-zA-Z][a-zA-Z'’]*)+[.?!]?)/)
    .flatMap((s) => s.split(/(?<=[。！？])/))
    .flatMap((s) => s.split(/(?<=、)(?=[A-Za-z]+[。]?$)/))
    .map((s) => s.trim().replace(/^([a-zA-Z]+)。$/, '$1'))
    .filter((s) => /[\p{L}\p{N}]/u.test(s));
}

export function useChatReader(
  cast: ChatCast,
  id: string,
  content: ChatContent[],
  shown: number,
  step: number,
  waiting: boolean,
  advance: () => void,
  paused = false,
  readingDelay = 0,
  visible = true
) {
  const [auto, setAuto] = useState(false);
  const [active, setActive] = useState(false);
  const [error, setError] = useState(false);
  const [rate, setRate] = useState(() => (hasRecordings(id) ? 1.1 : 1));
  const rateRef = useRef(rate);
  const advanceRef = useRef(advance);
  const handoffUntil = useRef(0);
  const player = useRef<HTMLAudioElement | null>(null);
  const recorded = hasRecordings(id);
  // Speed changes must not tear down the active clip or reset the auto timer.
  useEffect(() => {
    rateRef.current = rate;
    if (player.current) player.current.playbackRate = rate;
  }, [rate]);
  const [finished, setFinished] = useState<string | null>(null);
  const position = [id, shown, step, waiting].join(':');
  useEffect(() => {
    if (
      !visible ||
      paused ||
      !auto ||
      !active ||
      waiting ||
      finished !== position
    )
      return;
    const timer = window.setTimeout(
      () => advanceRef.current(),
      350 + readingDelay
    );
    return () => clearTimeout(timer);
  }, [
    active,
    auto,
    finished,
    position,
    waiting,
    paused,
    readingDelay,
    visible,
  ]);
  const silentAuto = visible && auto && !active && !paused;
  useEffect(() => {
    advanceRef.current = advance;
  }, [advance]);
  useEffect(() => {
    setActive(false);
    setError(false);
  }, [id]);
  useEffect(() => {
    if (!visible) {
      setAuto(false);
      setActive(false);
    }
  }, [visible]);
  useEffect(() => {
    setFinished(null);
    if (!visible || (!active && !silentAuto)) return;
    const synth = window.speechSynthesis;
    const current = content[shown - 1];
    if (!current) {
      advanceRef.current();
      return;
    }
    // Include the opening narration already visible on the first screen.
    const first = content.findIndex(
      (c) => c.type === 'message' || c.type === 'quiz'
    );
    const items = shown <= first ? content.slice(0, shown) : [current];
    const parts = items.flatMap((c) =>
      speechParts(readText(c, step, !waiting))
    );
    if (!active) {
      if (waiting || current.type === 'end') return;
      const duration = Math.max(
        current.type === 'image' ? 5000 : 2000,
        parts.join('').length * 155 + 600
      );
      const timeout = window.setTimeout(
        () => advanceRef.current(),
        duration + readingDelay
      );
      return () => clearTimeout(timeout);
    }
    let cancelled = false;
    // Reuse the player across turns so mobile playback stays on the element
    // started by the user's first tap. Opening screens may show multiple items.
    if (recorded) {
      const queue = items.flatMap((item, offset) => {
        if (item.type !== 'narrator' && item.type !== 'message') return [];
        const src = recordingAt(id, shown - items.length + offset);
        return src ? [src] : [];
      });
      if (!queue.length) {
        if (current.type === 'end') {
          setActive(false);
          setAuto(false);
          return;
        }
        if (waiting) return;
        const delay = Math.max(
          current.type === 'image' ? 5000 : 1600,
          parts.join('').length * 155 + 600
        );
        const timer = window.setTimeout(() => setFinished(position), delay);
        return () => clearTimeout(timer);
      }
      const audio = (player.current ??= new Audio());
      let pending: number | undefined;
      function releaseClip() {
        window.clearTimeout(pending);
        audio.onended = null;
        audio.onerror = null;
        audio.pause();
        // Drop buffered data and pending media events without seeking to the
        // beginning of the preceding speaker's recording.
        audio.removeAttribute('src');
        audio.load();
      }
      function fail() {
        if (cancelled) return;
        setError(true);
        setActive(false);
        setAuto(false);
      }
      function playClip() {
        if (cancelled) return;
        const src = queue.shift();
        if (!src) {
          setFinished(position);
          return;
        }
        audio.muted = false;
        audio.src = src;
        audio.playbackRate = rateRef.current;
        audio.onerror = fail;
        audio.onended = () => {
          if (cancelled || !audio.ended) return;
          releaseClip();
          if (queue.length) pending = window.setTimeout(playClip, 120);
          else setFinished(position);
        };
        audio.play().catch(fail);
      }
      // Keep the first play inside the user's gesture. If a tap interrupted
      // speech, let another quick tap cancel this turn before it can sound.
      const delay = handoffUntil.current - performance.now();
      if (delay > 0) pending = window.setTimeout(playClip, delay);
      else playClip();
      return () => {
        cancelled = true;
        if (!audio.paused && !audio.ended) {
          audio.muted = true;
          handoffUntil.current = performance.now() + 140;
        }
        releaseClip();
      };
    }
    let utterance: SpeechSynthesisUtterance | undefined;
    function play() {
      if (cancelled) return;
      const part = parts.shift();
      if (!part) {
        if (current.type === 'end') setActive(false);
        else if (!waiting) setFinished(position);
        return;
      }
      utterance = new SpeechSynthesisUtterance(part);
      utterance.lang = /^[a-zA-Z][a-zA-Z'’ ,.?!]*$/.test(part)
        ? 'en-US'
        : 'ja-JP';
      const voices = synth
        .getVoices()
        .filter((v) =>
          v.lang
            .toLowerCase()
            .replace('_', '-')
            .startsWith(utterance!.lang.slice(0, 2))
        );
      const student = current.type === 'message' && current.side === 'right';
      const profile = student ? cast.student : cast.teacher;
      const teacher = chooseVoice(voices, cast.teacher);
      const selected = student
        ? chooseVoice(voices, profile, teacher)
        : teacher;
      if (selected) utterance.voice = selected;
      utterance.pitch = profile.pitch;
      utterance.rate = rateRef.current * profile.pace;
      utterance.onend = play;
      utterance.onerror = () => {
        if (!cancelled) {
          setAuto(false);
          setError(true);
          setActive(false);
        }
      };
      synth.speak(utterance);
    }
    play();
    return () => {
      cancelled = true;
      if (utterance) {
        utterance.onend = null;
        utterance.onerror = null;
        synth.cancel();
      }
    };
  }, [
    cast,
    recorded,
    id,
    active,
    silentAuto,
    visible,
    readingDelay,
    content,
    shown,
    step,
    waiting,
    position,
  ]);
  return {
    recorded,
    active,
    auto,
    setAuto,
    error,
    rate,
    setRate,
    stop: () => {
      setActive(false);
      setAuto(false);
    },
    toggle: () => {
      setError(false);
      if (active) setAuto(false);
      setActive(!active);
    },
  };
}
