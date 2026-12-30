import { readFileSync } from 'node:fs';

// Each source row is [question, display answer, keyboard answer, optional picture].
const records = JSON.parse(readFileSync(new URL('./typing-extra.json', import.meta.url),'utf8'));
export const extraGames = {};
for (const {slug, title, topic, lead, icon, ordered, source, mode, groups} of records) {
  const items = [], sets = [];
  const stations = ['tokyo-metro','nagoya-subway','meitetsu'].includes(slug);
  for (const [name, rows] of Object.entries(groups)) {
    const parts = Math.ceil(rows.length / (slug === 'pi-digits' ? 10 : 20));
    for (let part = 0; part < parts; part++) {
      const start = Math.floor(rows.length * part / parts);
      const end = Math.floor(rows.length * (part + 1) / parts);
      const ids = rows.slice(start,end).map(([ask,term,ans,art]) => {
        const id = slug + '-' + (items.length + 1);
        if (!(mode === 'kana' ? /^[ぁ-ゖー]+$/ : /^[A-Za-z0-9]+$/).test(ans)) throw Error(id);
        return items.push({id,ask,term,ans,...(art ? {art} : {})}) - 1;
      });
      if (ids.length < 10 || ids.length > 20) throw Error(slug + name);
      const range = (start + 1) + '〜' + end;
      let label = parts === 1 ? name : stations ? name + ' ' + (part + 1) : range + '問目';
      let meta = ids.length + '問';
      if (stations) {
        const routes = [...new Set(rows.slice(start,end).map(([ask])=>ask.split(/[　（・]/)[0]))];
        meta = routes.length === 1 ? rows[start][1] + ' → ' + rows[end-1][1] : routes.join('・') + '（'+ids.length+'問）';
      }
      if (slug === 'era-names') label = parseInt(rows[start][0])+'〜'+parseInt(rows[end-1][0])+'年';
      if (slug === 'atomic-order') label = '原子番号 ' + range;
      if (slug === 'pi-digits') label = (start*10+1) + '〜' + end*10 + '桁';
      if (slug === 'ogura') label = range + '番';
      sets.push({id:'unit-'+(sets.length+1),name:label,meta,items:ids});
    }
  }
  if (sets.length > 1) sets.push({id:'all',name:ordered?'最初から最後まで':'全問ミックス',meta:items.length+'問',items:items.map((_,i)=>i),full:true});
  const atlas = !!items[0].art;
  const data = {subject:slug,title,mode,ordered,atlas,mania:ordered?'sequence':'reading',listSuffix:'の一覧',items,sets,extra:true};
  extraGames[slug] = {title,topic,lead,icon,source,data};
}

export const extraSlugs = topic => Object.keys(extraGames).filter(s => extraGames[s].topic === topic);
export const extraLinks = (...topics) => topics.flatMap(topic => extraSlugs(topic).map(s => [s+'/',extraGames[s].title]));
