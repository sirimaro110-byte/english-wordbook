const WORDS = [
  {
    "section": "Reading 1",
    "word": "access",
    "meaning": "接近",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "according to ...",
    "meaning": "…によれば",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "affect",
    "meaning": "…に影響を与える",
    "part": "動"
  },
  {
    "section": "Reading 1",
    "word": "agricultural",
    "meaning": "農業の",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "agriculture",
    "meaning": "農業",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "altogether",
    "meaning": "完全に",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "animal welfare",
    "meaning": "動物福祉",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "antibiotic",
    "meaning": "抗生物質",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "antibiotic-resistant",
    "meaning": "耐抗生物質の",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "bacteria",
    "meaning": "バクテリア、細菌",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "cancer",
    "meaning": "癌",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "carbon",
    "meaning": "炭素",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "catastrophe",
    "meaning": "大災害",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "central",
    "meaning": "中心の",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "climate",
    "meaning": "気候",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "completely",
    "meaning": "完全に",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "consume",
    "meaning": "…を消費［摂取］する",
    "part": "動"
  },
  {
    "section": "Reading 1",
    "word": "consumption",
    "meaning": "消費［摂取］量",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "contribute",
    "meaning": "（…の）一因となる",
    "part": "動"
  },
  {
    "section": "Reading 1",
    "word": "disease",
    "meaning": "病気",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "dose",
    "meaning": "（1回分の）服用量",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "dramatically",
    "meaning": "劇的に",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "drought",
    "meaning": "干ばつ",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "editorial",
    "meaning": "（新聞などの）社説",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "emission",
    "meaning": "排出",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "evolve",
    "meaning": "進化する",
    "part": "動"
  },
  {
    "section": "Reading 1",
    "word": "explosion",
    "meaning": "爆発的増加",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "extreme",
    "meaning": "極端な",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "factory-farmed",
    "meaning": "工場方式で飼育された",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "fertilizer",
    "meaning": "肥料",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "flexitarian",
    "meaning": "フレキシタリアン（柔軟な菜食主義者）",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "flexitarian",
    "meaning": "フレキシタリアンの",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "free-range",
    "meaning": "放し飼いの",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "greenhouse gas",
    "meaning": "温室効果ガス",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "helpless",
    "meaning": "無力な",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "illness",
    "meaning": "病気",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "infection",
    "meaning": "感染（症）",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "intensively",
    "meaning": "集中的に",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "irrigation",
    "meaning": "灌漑",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "livestock",
    "meaning": "家畜（類）",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "long-term",
    "meaning": "長期にわたる",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "misguided",
    "meaning": "見当違いの",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "neither",
    "meaning": "…もまた～しない",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "non-intensive",
    "meaning": "非集約的な",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "nutrition",
    "meaning": "栄養（になるもの）",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "obviously",
    "meaning": "明らかに",
    "part": "副"
  },
  {
    "section": "Reading 1",
    "word": "omnivore",
    "meaning": "雑食（性）動物",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "organic",
    "meaning": "有機栽培［肥料］による",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "overall",
    "meaning": "全体の",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "overcrowding",
    "meaning": "過密（状態）",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "processed",
    "meaning": "加工された",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "promote",
    "meaning": "…を促進する",
    "part": "動"
  },
  {
    "section": "Reading 1",
    "word": "realistic",
    "meaning": "現実的な、実際的な",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "total",
    "meaning": "全体の、全部の、総計の",
    "part": "形"
  },
  {
    "section": "Reading 1",
    "word": "transportation",
    "meaning": "交通機関",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "vegetarianism",
    "meaning": "菜食主義",
    "part": "名"
  },
  {
    "section": "Reading 1",
    "word": "be true of ...",
    "meaning": "…にも当てはまる",
    "part": "熟語"
  },
  {
    "section": "Reading 1",
    "word": "given ...",
    "meaning": "…を考慮すれば",
    "part": "熟語"
  },
  {
    "section": "Reading 2",
    "word": "adapt",
    "meaning": "…に適応する",
    "part": "動"
  },
  {
    "section": "Reading 2",
    "word": "authentic",
    "meaning": "本物の",
    "part": "形"
  },
  {
    "section": "Reading 2",
    "word": "charge",
    "meaning": "…を請求する",
    "part": "動"
  },
  {
    "section": "Reading 2",
    "word": "friendly",
    "meaning": "好意的な",
    "part": "形"
  },
  {
    "section": "Reading 2",
    "word": "gear",
    "meaning": "…を適合させる",
    "part": "動"
  },
  {
    "section": "Reading 2",
    "word": "night owl",
    "meaning": "夜ふかしする人",
    "part": "名"
  },
  {
    "section": "Reading 2",
    "word": "relief",
    "meaning": "安堵、安心",
    "part": "名"
  },
  {
    "section": "Reading 2",
    "word": "reservation",
    "meaning": "予約",
    "part": "名"
  },
  {
    "section": "Reading 2",
    "word": "translate",
    "meaning": "…を翻訳する",
    "part": "動"
  },
  {
    "section": "Reading 2",
    "word": "be geared toward ...",
    "meaning": "…を対象にしている",
    "part": "熟語"
  },
  {
    "section": "Reading 2",
    "word": "wait in line",
    "meaning": "並んで待つ",
    "part": "熟語"
  }
];
