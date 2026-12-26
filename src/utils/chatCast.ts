type Voice = { names: RegExp; pitch: number; pace: number };
const profile = (names: RegExp, pitch: number, pace: number): Voice => ({
  names,
  pitch,
  pace,
});
const cast = {
  english: {
    column: 0,
    color: '#edf5fb',
    teacher: profile(/Nanami|Kyoko|Aria|Samantha/i, 1.04, 0.97),
    student: profile(/Keita|Otoya|Guy|Daniel/i, 1.24, 1.02),
  },
  geography: {
    column: 1,
    color: '#eaf5ef',
    teacher: profile(/Keita|Ichiro|Guy/i, 0.96, 1),
    student: profile(/Aoi|Nanami|Jenny/i, 1.15, 1.03),
  },
  history: {
    column: 2,
    color: '#f8f0e8',
    teacher: profile(/Ichiro|Otoya|Keita|Daniel/i, 0.87, 0.91),
    student: profile(/Ayumi|Kyoko|Jenny/i, 1.1, 0.98),
  },
  math: {
    column: 3,
    color: '#f2eff9',
    teacher: profile(/Ayumi|Kyoko|Aria/i, 0.99, 0.92),
    student: profile(/Otoya|Ichiro|Guy/i, 1.08, 0.98),
  },
  science: {
    column: 4,
    color: '#f8f5e8',
    teacher: profile(/Akina|Nanami|Kyoko|Samantha/i, 1, 0.96),
    student: profile(/Keita|Otoya|Guy/i, 1.12, 1.04),
  },
};
export function chatCast(subject?: string) {
  return subject && Object.prototype.hasOwnProperty.call(cast, subject)
    ? cast[subject as keyof typeof cast]
    : cast.history;
}
export type ChatCast = ReturnType<typeof chatCast>;
export function chooseVoice(
  voices: SpeechSynthesisVoice[],
  profile: Voice,
  avoid?: SpeechSynthesisVoice
) {
  function score(v: SpeechSynthesisVoice) {
    return (
      (profile.names.test(v.name) ? 6 : 0) +
      (/natural|neural|premium|enhanced|自然/i.test(v.name)
        ? 4
        : /Google/i.test(v.name)
          ? 2
          : 0) -
      (v === avoid ? 12 : 0)
    );
  }
  return [...voices].sort((a, b) => score(b) - score(a))[0];
}
