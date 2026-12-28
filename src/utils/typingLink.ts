import { getEra, type allTopics } from '../data/subjects/registry';

export function desktopTyping() {
  if (typeof navigator === 'undefined' || typeof matchMedia !== 'function')
    return false;
  return (
    !/Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent) &&
    !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) &&
    matchMedia('(any-pointer: fine)').matches
  );
}
const history: Record<string, string> = {
  'ancient-world': 'kodai-sekai',
  'japanese-origins': 'jomon-yayoi-kofun',
  'ancient-state': 'asuka-nara-heian',
  'warrior-kamakura': 'kamakura',
  'medieval-world': 'muromachi',
  'early-modern': 'sengoku-azuchi-momoyama',
  'modern-era': 'sekai-kindai',
  bakumatsu: 'bakumatsu',
  'meiji-early': 'meiji-ishin',
  'meiji-late': 'meiji',
  'ww1-japan': 'daiichiji-sekai-taisen',
  'taisho-democracy': 'taisho',
  'showa-crisis': 'showa-senzen',
  'ww2-japan': 'dainiji-sekai-taisen',
  'postwar-japan': 'sengo',
  'cold-war-era': 'reisen',
  'modern-world': 'gendai',
};
export function typingLink(topic: (typeof allTopics)[number]) {
  const era = getEra(topic.eraId),
    id = (topic.chatId ?? topic.id).replace(/-unit-\d+$/, '');
  if (era?.subjectId === 'math') return undefined;
  let path = 'top/';
  if (era?.subjectId === 'history') path = (history[era.id] ?? 'edo') + '/';
  if (era?.subjectId === 'english')
    path = id.includes('vocab')
      ? 'eitango/'
      : 'grammar/chu' + era.grade + '/' + id.slice(4) + '/';
  if (era?.subjectId === 'science')
    path =
      'rika/?set=' +
      (id === 'sci1-microscope-detail' ? 'sci1-observation' : id);
  if (era?.subjectId === 'geography') {
    const regions = ['hokkaido|tohoku', 'kt-', 'cb-', 'kn-', 'cs-', 'kyushu'];
    const index = regions.findIndex((key) =>
      new RegExp('^geo2-(' + key + ')').test(id)
    );
    const world = Object.entries({
      'asia-east': 0,
      'asia-south': 1,
      europe: 3,
      africa: 5,
      'north-america': 7,
      'south-america': 8,
      oceania: 9,
    }).find(([key]) => id.startsWith('geo1-' + key))?.[1];
    path =
      id === 'geo1-prefectures'
        ? 'kenchou/'
        : index >= 0
          ? 'chizu/nihon/?set=r' + index
          : world !== undefined
            ? 'chizu/sekai/?set=r' + world
            : id.startsWith('geo2-')
              ? 'chizu/nihon/'
              : 'chizu/sekai/';
  }
  return '/typing/' + path;
}
