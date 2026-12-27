import regionMaps from './regionMaps.json';
import workbookImages from './workbookImages.json';
import { plainLabel } from './ruby';
import type { HistoryChat, ImageContent } from '../data/history-chat/types';

// Reviewed pairs: original image index → the message that explains it.
// Keep indexes stable for saved progress and recorded speech.
export const figureTiming: Record<string, Record<number, number>> = {
  'eng-present-progressive': { 6: 7 },
  'sci1-plant-groups': { 6: 7 },
  'sci1-solution-properties': { 33: 27 },
  'sci1-earthquake': { 16: 13 },
  'sci2-plant-photo': { 5: 2 },
  'sci1-state-change': { 21: 19 },
  'sci2-electric-energy': { 19: 14 },
  'geo2-tohoku': { 43: 37 },
  'geo2-kt-industry': { 13: 10 },
  'sci2-fronts': { 15: 11 },
  'sci3-solar-system-planets': { 36: 33 },
  'geo1-africa-economy': { 11: 9 },
  'geo1-climate-zones': { 40: 34 },
  'geo1-europe-nature': { 8: 5 },
  'human-origins': { 5: 4, 11: 10 },
  'ancient-civilizations': { 3: 2, 16: 15 },
  'chinese-civilization': { 17: 16 },
  'greece-rome': { 5: 4, 17: 16 },
  'kofun-era': { 5: 4 },
  'shotoku-asuka': { 6: 2, 13: 12 },
  'ritsuryo-nara': { 7: 4, 14: 12 },
  'handen-tax': { 7: 4 },
  'heian-capital': { 13: 12 },
  'sekkan-politics': { 7: 4 },
  'kokufu-culture': { 3: 2 },
  'insei-taira': { 3: 2, 15: 14 },
  'kamakura-bakufu': { 5: 4, 8: 7 },
  'kamakura-society': { 5: 4 },
  'kamakura-culture': { 3: 2, 18: 17 },
  'higashiyama-culture': { 5: 4, 13: 12 },
  'mongol-empire': { 5: 4 },
  'mongol-invasion': { 3: 2 },
  'muromachi-bakufu': { 5: 4 },
  'east-asia-trade': { 3: 2, 6: 5 },
  'sengoku-era': { 22: 21 },
  'kitayama-culture': { 5: 4 },
  'europe-spread': { 3: 2 },
  'nanban-trade': { 4: 2 },
  'nobunaga-hideyoshi': { 6: 5 },
  'hideyoshi-policy': { 3: 2, 8: 7 },
  'momoyama-culture': { 8: 7 },
  'edo-bakufu': { 14: 13 },
  'agriculture-industry': { 5: 4 },
  'three-capitals': { 3: 2 },
  transportation: { 3: 2 },
  'kasei-culture': { 16: 15 },
  'kansei-reform': { 10: 9 },
  'new-learning': { 14: 13 },
  'nationalism-europe': { 10: 9 },
  'russia-expansion': { 3: 2 },
  'industrial-revolution': { 3: 2 },
  'opening-japan': { 3: 2, 14: 13 },
  'fall-of-bakufu': { 11: 10 },
  'meiji-restoration': { 11: 10 },
  'fukoku-kyohei': { 7: 6 },
  'international-relations': { 5: 4 },
  constitution: { 12: 11 },
  'sino-japanese-war': { 7: 6 },
  'mass-culture': { 4: 3 },
  'economic-growth': { 6: 5 },
};

// Keep the original indexes for recordings, quiz answers and saved progress.
export function chatFigures(chat: HistoryChat) {
  if (!chat.source) return sourceFigures(chat);
  const { start, chat: original } = chat.source;
  const all = sourceFigures(original);
  const figures = new Map<number, ImageContent>(),
    attached = new Set<number>();
  for (let i = 0; i < chat.content.length - 1; i++) {
    const image = all.figures.get(start + i);
    if (image) figures.set(i, image);
    if (all.attached.has(start + i)) attached.add(i);
  }
  return { figures, attached };
}
function sourceFigures({ id, content }: HistoryChat) {
  const figures = new Map<number, ImageContent>();
  const attached = new Set<number>();
  if (/^(sci|geo)/.test(id) || figureTiming[id]) {
    content.forEach((item, index) => {
      if (item.type !== 'image') return;
      const reviewed = figureTiming[id]?.[index];
      if (reviewed === undefined && !/^(sci|geo)/.test(id)) return;
      let target = reviewed ?? index - 1;
      if (
        id === 'sci2-pressure-atmosphere' &&
        item.alt === '気圧と風のしくみ'
      ) {
        target = 18;
      } else if (
        id === 'sci2-japan-seasons' &&
        item.alt === '日本の四季の天気'
      ) {
        target = 8;
      } else if (id === 'geo1-earth-shape') {
        target = content.findIndex(
          (c) =>
            c.type === 'message' &&
            c.side === 'left' &&
            plainLabel(c.text).includes(
              item.src.endsWith('continents-oceans.png')
                ? 'ユーラシア'
                : 'アジア州'
            )
        );
      } else if (id === 'geo2-climate' && item.src.endsWith('/climate.png')) {
        target = 18;
      }
      if (id === 'sci3-reproduction' && item.alt === '無性生殖と有性生殖の比較')
        target = 21;
      if (content[target]?.type !== 'message' || figures.has(target)) return;
      figures.set(target, replacements[item.src] ?? item);
      attached.add(index);
    });
    for (const [index, entry] of Object.entries(companions[id] ?? {})) {
      const n = Number(index);
      if (content[n]?.type === 'message' && !figures.has(n))
        figures.set(n, drawing(entry.name, entry.alt, entry.caption));
    }
    if (id === 'sci3-reproduction')
      figures.set(
        23,
        drawing(
          'strawberry-runner',
          'イチゴのランナー',
          '親株から伸びた茎の先に新しい株ができる。'
        )
      );
    if (id === 'sci3-cell-division')
      figures.set(
        30,
        drawing(
          'seed-potato',
          'ジャガイモの栄養生殖',
          'ジャガイモのいもは、地下の茎の一部が太くなったもの。'
        )
      );
    if (id === 'sci3-heredity-rules')
      figures.set(
        5,
        drawing(
          'pea-traits',
          'エンドウの種子の形',
          '左は丸形、右はしわ形。色ではなく表面の形を比べよう。'
        )
      );
    if (id === 'sci3-neutralization')
      figures.set(
        5,
        drawing(
          'btb-scale',
          'BTB溶液の色の変化',
          '左から酸性の黄色、中性の緑色、アルカリ性の青色。'
        )
      );
    if (id === 'sci2-japan-seasons') {
      figures.set(
        2,
        drawing(
          'jma-winter',
          '冬の西高東低の気圧配置',
          '日本の西に高気圧、東に低気圧。縦に並ぶ等圧線に注目。'
        )
      );
      figures.set(
        15,
        drawing(
          'jma-rain',
          '梅雨の時期の停滞前線',
          '日本付近にのびる赤と青の線が停滞前線。'
        )
      );
      figures.set(
        17,
        drawing(
          'jma-typhoon',
          '日本の南にある台風第10号',
          '日本の南にある台風の中心気圧は980 hPa。'
        )
      );
    }
    if (id === 'sci2-plant-photo') {
      figures.set(
        9,
        drawing(
          'leaf-iodine',
          '脱色した葉とヨウ素液で染まった葉',
          '脱色した葉にヨウ素液をつけると、デンプンがある部分は青紫色になる。'
        )
      );
      figures.set(
        14,
        drawing(
          'stoma',
          '気孔と孔辺細胞の模式図',
          '中央のすき間が気孔。両側の緑色の細胞が孔辺細胞。'
        )
      );
    }
    if (id === 'sci2-plant-transport')
      figures.set(
        13,
        drawing(
          'btb-elodea',
          '水草を入れたBTB溶液の色の違い',
          '左は光を当てたもの。右は暗い場所に置いたもの。'
        )
      );
    if (id === 'sci2-animal-body')
      figures.set(
        22,
        drawing(
          'benedict',
          'ベネジクト液で糖を調べた結果',
          '左のAは赤褐色の沈殿ができ、右のBは青色のまま。'
        )
      );
    if (id === 'sci1-sound')
      figures.set(
        2,
        drawing(
          'tuning-fork',
          '振動する音さを水面に触れさせたところ',
          '音の出ている音さに水が触れると、水しぶきが上がる。'
        )
      );
    if (id === 'sci1-state-change')
      figures.set(
        28,
        drawing(
          'wax',
          '液体のロウと固体のロウ',
          '左の液体が冷えて固まると、右のように中央がくぼむ。'
        )
      );
    if (id === 'sci1-strata')
      figures.set(
        14,
        drawing(
          'fossils',
          '三葉虫・アンモナイト・フズリナの模式図',
          '上から三葉虫、アンモナイト、フズリナ。大きさの比は実物と異なる。'
        )
      );
    if (id === 'sci1-microscope-detail')
      figures.set(
        28,
        replacements['/images/science/grade1/biology/microscope-usage.svg']
      );
    if (id === 'sci1-invertebrates')
      figures.set(
        2,
        drawing(
          'invertebrates',
          '節足動物と軟体動物の例',
          '上は節足動物のザリガニ、下は軟体動物のイカ。'
        )
      );
    if (id === 'sci1-observation')
      figures.set(14, {
        type: 'image',
        src: '/images/chat/loupe.webp',
        alt: 'ルーペを目に近づけて、左は葉を、右は顔を前後に動かす',
        caption: '左は葉を動かす。右は花が動かせないので顔を動かす。',
      });
    if (id === 'sci1-plant-groups')
      figures.set(2, {
        type: 'image',
        src: '/images/chat/cotyledons.webp',
        alt: 'インゲンマメの子葉は2枚、トウモロコシの子葉は1枚',
        caption: '緑色の部分が子葉。左はインゲンマメ、右はトウモロコシの断面。',
      });
    if (id === 'geo2-climate' || id === 'sci2-japan-seasons')
      figures.set(id === 'geo2-climate' ? 7 : 6, {
        type: 'image',
        src: '/images/chat/monsoon.webp',
        alt: '夏は太平洋側に雨、冬は日本海側に雪をもたらす季節風',
        caption: '左が日本海側、右が太平洋側。矢印は季節風の向き。',
      });
  }
  const extras: Record<
    string,
    Record<
      string,
      {
        name: string;
        alt: string;
        caption: string;
        anchor: string;
        replaces?: string;
      }
    >
  > = workbookImages;
  for (const [key, entry] of Object.entries(extras[id] ?? {})) {
    const index = Number(key);
    const msg = content[index];
    if (
      figures.get(index)?.src === entry.replaces &&
      msg?.type === 'message' &&
      plainLabel(msg.text)
        .replace(/<[^>]+>/g, '')
        .startsWith(entry.anchor)
    ) {
      figures.set(index, drawing(entry.name, entry.alt, entry.caption));
    }
  }
  // New close-ups replace the older overview cards without changing audio indexes.
  if (id === 'jomon-era') {
    content.forEach((item, index) => {
      if (item.type !== 'image') return;
      if (item.src.endsWith('/jomon-life-scene.png') && figures.has(20))
        attached.add(index);
      if (item.src.endsWith('/jomon-pottery-types.png') && figures.has(18))
        attached.add(index);
    });
  }
  // A location map precedes the first lesson only. Keep the original audio indexes.
  const opening = (regionMaps as Record<string, Omit<ImageContent, 'type'>>)[
    id
  ];
  if (opening) figures.set(0, { ...opening, type: 'image' });
  if (
    content[1]?.type === 'image' &&
    (opening ||
      ['geo2-cs-industry', 'geo2-kn-urban', 'geo2-cb-highland'].includes(id))
  )
    attached.add(1);
  return { figures, attached };
}

function drawing(name: string, alt: string, caption: string): ImageContent {
  return { type: 'image', src: '/images/chat/' + name + '.webp', alt, caption };
}
const replacements: Record<string, ImageContent> = {
  '/images/science/grade1/earth/volcano-shapes.svg': drawing(
    'volcano-shapes',
    '火山の形とマグマの粘り気',
    '上から盾状火山、成層火山、溶岩ドーム。下ほどマグマの粘り気が強い。'
  ),
  '/images/science/grade1/biology/sketch-method.svg': drawing(
    'leaf-sketch',
    '葉のスケッチの例',
    '輪郭や葉脈を細い線で描き、影はつけない。'
  ),
  '/images/science/grade1/biology/microscope-usage.svg': drawing(
    'microscopes',
    '双眼実体顕微鏡と光学顕微鏡',
    '左は両目で立体的に見る双眼実体顕微鏡。右はプレパラートを観察する顕微鏡。'
  ),
  '/images/science/grade1/biology/vertebrate-groups.svg': drawing(
    'vertebrates',
    '脊椎動物の5グループの例',
    '上段は魚類・両生類。下段は左からは虫類・鳥類・哺乳類。'
  ),
};

const companions: Record<
  string,
  Record<number, { name: string; alt: string; caption: string }>
> = {
  'sci1-flower-seed': {
    '5': {
      name: 'ovary-seed',
      alt: '花と果実',
      caption: '子房は果実に、胚珠は種子になる。',
    },
    '7': {
      name: 'petal-forms',
      alt: '離弁花と合弁花',
      caption: '左は花弁が離れている離弁花、右はくっついている合弁花。',
    },
    '15': {
      name: 'seed-cover',
      alt: '胚珠のつき方',
      caption: '左は子房に包まれた胚珠。右はりん片の上にむき出しの胚珠。',
    },
    '38': {
      name: 'pine-scales',
      alt: 'マツの雄花と雌花のりん片',
      caption: '左は花粉のうがある雄花、右は胚珠がある雌花。',
    },
  },
  'sci1-plant-groups': {
    '31': {
      name: 'whole-plant-tree',
      alt: '植物の分類',
      caption: 'まず種子をつくるかどうかに注目しよう。',
    },
  },
  'sci1-vertebrates': {
    '2': {
      name: 'vertebrate-backbones',
      alt: '脊椎動物の背骨',
      caption: '生活する場所や体の形が違っても、背骨をもつ点は共通。',
    },
    '22': {
      name: 'vertebrate-body-temperature',
      alt: '気温と体温の関係の例',
      caption: 'トカゲとスズメで気温が変わったときの体温を比べよう。',
    },
    '25': {
      name: 'vertebrate-egg-live-birth',
      alt: '卵生と胎生の例',
      caption: '左は卵からかえるメダカ。右は母体の中で育つウサギ。',
    },
  },
  'sci1-substance-properties': {
    '27': {
      name: 'electronic-balance',
      alt: '電子てんびんの使い方',
      caption: '容器をのせてから表示をゼロにし、試料だけの質量を測る。',
    },
    '29': {
      name: 'cylinder-meniscus',
      alt: 'メスシリンダーの目盛り',
      caption: '水面の一番低いところに目の高さを合わせる。',
    },
  },
  'sci1-gas-properties': {
    '26': {
      name: 'ammonia-red-fountain',
      alt: 'アンモニアの噴水',
      caption:
        'アンモニアが水に溶けてフラスコ内の気圧が下がり、水が噴き上がる。',
    },
  },
  'sci1-solution-properties': {
    '15': {
      name: 'filtration-method',
      alt: 'ろ過の操作',
      caption: '液はガラス棒に伝わせ、ろうとの先はビーカーの内壁につける。',
    },
    '29': {
      name: 'crystals-after-cooling',
      alt: '冷やして結晶を取り出す',
      caption: '温度が下がって溶けきれなくなった物質が結晶として出てくる。',
    },
  },
  'sci1-state-change': {
    '2': {
      name: 'water-states',
      alt: '氷・水・水蒸気',
      caption: '水蒸気は目に見えない。白い湯気は小さな水滴。',
    },
  },
  'sci1-light': {
    '33': {
      name: 'lens-bench',
      alt: '凸レンズとスクリーン',
      caption: 'スクリーンを前後に動かして、像がはっきり映る位置を探す。',
    },
  },
  'sci1-sound': {
    '10': {
      name: 'vacuum-buzzer',
      alt: '空気を抜く実験',
      caption: '容器の中の空気が減ると、ブザーの音が聞こえにくくなる。',
    },
  },
  'sci1-volcano': {
    '11': {
      name: 'volcanic-pumice-specimen',
      alt: '軽石の表面',
      caption: 'マグマに含まれていた気体が抜けた跡が、小さな穴になっている。',
    },
    '18': {
      name: 'igneous-cooling-section',
      alt: '火成岩ができる場所',
      caption:
        '地表付近で急に冷えると火山岩、地下深くでゆっくり冷えると深成岩になる。',
    },
    '20': {
      name: 'igneous-textures',
      alt: '斑状組織と等粒状組織',
      caption:
        '左は石基の中に斑晶がある。右は同じくらいの大きさの結晶が集まっている。',
    },
  },
  'sci1-earthquake': {
    '2': {
      name: 'seismograph-mechanism',
      alt: '地震計のしくみ',
      caption:
        'おもりが元の位置にとどまろうとする性質を利用して、地面の揺れを記録する。',
    },
  },
  'sci1-strata': {
    '2': {
      name: 'strata-outcrop',
      alt: '地層が地表に出ている露頭',
      caption: '色や粒の違う層が重なっている様子に注目。',
    },
    '23': {
      name: 'uplift',
      alt: '海底の隆起',
      caption:
        '海底でできた地層が持ち上がると、陸上で貝の化石が見つかることがある。',
    },
    '25': {
      name: 'fold-fault',
      alt: 'しゅう曲と断層',
      caption: '左は地層が波打つしゅう曲。右は地層がずれた断層。',
    },
  },
  'sci2-matter-composition': {
    '30': {
      name: 'sci2-nonmolecular-lattices',
      alt: '分子をつくらない物質',
      caption: '銅は原子、塩化ナトリウムは陽イオンと陰イオンが規則正しく並ぶ。',
    },
  },
  'sci2-cells': {
    '10': {
      name: 'sci2-plant-animal-cells',
      alt: '植物細胞と動物細胞',
      caption: '核・細胞膜・細胞質は、図のどちらの細胞にも見られる。',
    },
    '25': {
      name: 'sci2-body-levels',
      alt: '細胞から個体まで',
      caption: '細胞が集まって組織になり、いくつかの組織で器官ができる。',
    },
  },
  'sci2-plant-photo': {
    '26': {
      name: 'leaf-day-night',
      alt: '昼と夜の気体の出入り',
      caption:
        '呼吸は昼も夜も行う。光が十分なときは光合成の量が呼吸の量を上回る。',
    },
  },
  'sci2-plant-transport': {
    '2': {
      name: 'root-hair-detail',
      alt: '根毛のつくり',
      caption: '細い根毛がたくさんあると、土の中の水に触れる面積が広くなる。',
    },
  },
  'sci3-object-motion': {
    '4': {
      name: 'ticker-tape',
      alt: '記録テープの打点の間隔',
      caption: '同じ時間で進む距離が長いほど、打点の間隔は広くなる。',
    },
  },
};
