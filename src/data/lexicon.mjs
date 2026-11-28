/**
 * Cabinet of Untranslatable Human Feelings & Oblique Bookmarks.
 */

export const LEXICON_CATEGORIES = [
  { id: 'all', labelZh: '全部词条', labelEn: 'All Entries' },
  { id: 'time', labelZh: '时间与光影', labelEn: 'Time & Light' },
  { id: 'parting', labelZh: '别离与思念', labelEn: 'Parting & Longing' },
  { id: 'books', labelZh: '书页与行旅', labelEn: 'Books & Wandering' },
  { id: 'solitude', labelZh: '独处与余韵', labelEn: 'Solitude & Resonance' }
];

export const LEXICON = [
  {
    id: 'shiori',
    term: 'Shiori',
    script: '栞',
    language: 'Japanese / Literary Chinese',
    pronunciation: 'shi·o·ri / kān',
    category: 'books',
    literal: 'Bent twig guide; bookmark',
    zhMeaning: '原指穿行山林时折枝作记以防迷途，后引申为夹在书页间的书签与暗暗留下的牵引。',
    enMeaning: 'Originally a twig bent on a mountain trail to guide travelers back; now a bookmark placed gently between pages.',
    vignetteZh: '你合上书去睡，它留在第 247 页，替你把夜里的微光夹住。',
    vignetteEn: 'You close the book for the night; it stays at page 247, holding the lamp-glow where you left off.'
  },
  {
    id: 'mono-no-aware',
    term: 'Mono no aware',
    script: '物の哀れ',
    language: 'Japanese',
    pronunciation: 'mo·no no a·wa·re',
    category: 'time',
    literal: 'The pathos of things',
    zhMeaning: '万物因会消逝而更显珍贵的柔和哀愁——不是悲观，而是懂得花会谢之后仍认真看花的心境。',
    enMeaning: 'A gentle, bittersweet sensitivity to impermanence: loving blossoms precisely because they will soon scatter.',
    vignetteZh: '十月傍晚最后一道穿过走廊的斜阳，把尘埃照成金粉。',
    vignetteEn: 'Late-afternoon October sun slanting down an empty corridor, turning dust into gold.'
  },
  {
    id: 'ji',
    term: 'Jì',
    script: '霁',
    language: 'Classical Chinese',
    pronunciation: 'jì',
    category: 'time',
    literal: 'Sky clearing after rain or snow',
    zhMeaning: '雨雪停止、云开见青的那个澄明瞬间；在诗里，也常指心里积郁忽然松开、恢复平静。',
    enMeaning: 'The crystalline stillness right after rain or snow ceases—and by extension, a heart clearing after grief.',
    vignetteZh: '瓦檐还滴着最后几颗雨水，天边已经透出淡淡的鸭蛋青。',
    vignetteEn: 'Eaves still drip the final raindrops while pale celadon opens across the horizon.'
  },
  {
    id: 'komorebi',
    term: 'Komorebi',
    script: '木漏れ日',
    language: 'Japanese',
    pronunciation: 'ko·mo·re·bi',
    category: 'time',
    literal: 'Sunlight leaking through leaves',
    zhMeaning: '阳光穿过摇曳的树叶缝隙，在地面或书页上投下不断晃动的碎金光斑。',
    enMeaning: 'Dappled sunlight filtering through swaying leaves onto stone paths and open pages.',
    vignetteZh: '风一吹，落在一页诗行上的光斑就轻轻挪了半寸。',
    vignetteEn: 'A breeze passes, and the coin of sunlight on the stanza shifts half an inch.'
  },
  {
    id: 'tsundoku',
    term: 'Tsundoku',
    script: '積ん読',
    language: 'Japanese',
    pronunciation: 'tsun·do·ku',
    category: 'books',
    literal: 'Piling up books unread',
    zhMeaning: '把买来的书一摞一摞叠在床头与窗台——它们不是未完成的任务，而是对未来尚有余暇的温柔期许。',
    enMeaning: 'Buying books and letting them stack beside the bed—not neglect, but a quiet promise of future unhurried evenings.',
    vignetteZh: '床头那叠书越高，说明你越相信自己还会拥有很多个安静的夜晚。',
    vignetteEn: 'Every unread stack is an act of optimism toward future quiet nights.'
  },
  {
    id: 'saudade',
    term: 'Saudade',
    script: 'Saudade',
    language: 'Portuguese',
    pronunciation: 'sau·ˈda·dʒi',
    category: 'parting',
    literal: 'Deep melancholic longing',
    zhMeaning: '对已经不在身边的人、事或昔日时光的绵长怀恋——明知或许无法重逢，却依然在心里为它留一把椅子。',
    enMeaning: 'A tender, bittersweet longing for someone or a time absent—keeping an empty chair warm even knowing it may stay empty.',
    vignetteZh: '在异乡闻到接近故乡面包房的酵母香，脚步忽然慢了半拍。',
    vignetteEn: 'Catching the scent of warm yeast in a foreign street and slowing down by half a step.'
  },
  {
    id: 'hiraeth',
    term: 'Hiraeth',
    script: 'Hiraeth',
    language: 'Welsh',
    pronunciation: 'hee·reyth',
    category: 'parting',
    literal: 'Homesickness for a home that may never have been',
    zhMeaning: '对一个“再也回不去”、甚至或许从未真实存在过的精神故乡的深深乡愁。',
    enMeaning: 'A deep yearning for a home you cannot return to—or one that perhaps existed only in memory and song.',
    vignetteZh: '听见一段从未学过的民谣，却觉得自己曾在那条河边长大。',
    vignetteEn: 'Hearing an unfamiliar folk tune and feeling certain you grew up beside that river.'
  },
  {
    id: 'fernweh',
    term: 'Fernweh',
    script: 'Fernweh',
    language: 'German',
    pronunciation: 'fairn·vay',
    category: 'books',
    literal: 'Far-sickness / ache for distance',
    zhMeaning: '与“思乡”相对的“思远”——对未曾踏足的远方山海、陌生车站与异国清晨怀有的温和渴望。',
    enMeaning: 'The opposite of homesickness: an ache to be somewhere distant, watching dawn break over an unfamiliar station.',
    vignetteZh: '翻开地图册时，指尖停在一座只有几行小字注脚的小城。',
    vignetteEn: 'Tracing an atlas until your finger rests on a port town with only three lines of history.'
  },
  {
    id: 'yoin',
    term: 'Yoin',
    script: '余韻',
    language: 'Japanese / Chinese',
    pronunciation: 'yo·in / yú·yùn',
    category: 'solitude',
    literal: 'Lingering resonance',
    zhMeaning: '钟声敲完、弦音落下或书页合拢之后，仍在空气与心绪里持续回荡的那一段无声回响。',
    enMeaning: 'The lingering vibration after a temple bell stops ringing, or the silence that stays luminous after a poem ends.',
    vignetteZh: '合上最后一页，灯下坐了十分钟，没有去拿手机。',
    vignetteEn: 'Closing the final page and sitting under the lamp for ten minutes without reaching for a screen.'
  },
  {
    id: 'sonder',
    term: 'Sonder',
    script: 'Sonder',
    language: 'Modern Coined (English)',
    pronunciation: 'son·der',
    category: 'solitude',
    literal: 'Realization of others\' full inner lives',
    zhMeaning: '在街头或夜车上忽然意识到：每一个擦肩而过的陌生人，都拥有一套同样繁复、滚烫且完整的人生故事。',
    enMeaning: 'The sudden realization that every passerby is living a life as vivid, intricate, and heavy with memory as your own.',
    vignetteZh: '夜间高架桥下亮着一扇黄灯，窗帘后有人正在热一碗宵夜。',
    vignetteEn: 'A single amber apartment window glimpsed from a night bus—someone inside is warming soup.'
  },
  {
    id: 'xichun',
    term: 'Xīchūn',
    script: '惜春',
    language: 'Chinese',
    pronunciation: 'xī·chūn',
    category: 'time',
    literal: 'Cherishing spring as it departs',
    zhMeaning: '不是单纯的感伤，而是在暮春将尽时对一寸好时光、一朵将落未落之花的格外珍重。',
    enMeaning: 'Treasuring the final days of spring—holding close what is lovely precisely while it is slipping away.',
    vignetteZh: '把飘落进书包里的一瓣海棠夹进日记，写上日期与风向。',
    vignetteEn: 'Pressing a fallen crabapple petal inside a notebook with the date and wind direction.'
  },
  {
    id: 'sobremesa',
    term: 'Sobremesa',
    script: 'Sobremesa',
    language: 'Spanish',
    pronunciation: 'so·bre·ˈme·sa',
    category: 'solitude',
    literal: 'Over the table',
    zhMeaning: '一顿饭已经吃完，却谁也不肯起身散席；大家在空杯与茶香间继续慢吞吞聊天的那段黄金余暇。',
    enMeaning: 'The unhurried time spent lingering at the table long after a meal has finished, simply talking and staying together.',
    vignetteZh: '茶壶早就添了第三遍水，谈话却刚绕回二十年前的旧事。',
    vignetteEn: 'The teapot is on its third steeping, and the conversation has just circled back twenty years.'
  },
  {
    id: 'apricity',
    term: 'Apricity',
    script: 'Apricity',
    language: 'Archaic English',
    pronunciation: 'ə·ˈprɪs·ɪ·ti',
    category: 'time',
    literal: 'Warmth of the winter sun',
    zhMeaning: '隆冬清冽空气里那一小片晒在肩背上的太阳暖意——罕见、克制，却足以让人瞬间原谅寒冷。',
    enMeaning: 'The quiet warmth of the sun in the middle of winter—rare and gentle enough to make you forgive the frost.',
    vignetteZh: '十二月靠窗的木椅，猫和摊开的笔记本一起占着半尺阳光。',
    vignetteEn: 'A December window bench where a cat and an open notebook share half a foot of sunlight.'
  },
  {
    id: 'yeyu-duichuang',
    term: 'Yèyǔ Duìchuáng',
    script: '夜雨对床',
    language: 'Classical Chinese',
    pronunciation: 'yè·yǔ duì·chuáng',
    category: 'parting',
    literal: 'Listening to night rain on facing beds',
    zhMeaning: '出自韦应物与苏轼兄弟之约：久别重逢的亲友或知己，在下雨的夜里并榻而眠，隔灯谈往事至天明。',
    enMeaning: 'From Tang & Song poetry: old friends or siblings reunited on a rainy night, talking softly from facing beds until dawn.',
    vignetteZh: '窗外雨声越大，屋里的谈笑就越轻，像怕惊动各自走过的远路。',
    vignetteEn: 'The harder the rain falls outside, the softer the voices inside grow—as if guarding the long roads traveled.'
  },
  {
    id: 'wabi-sabi',
    term: 'Wabi-sabi',
    script: '侘寂',
    language: 'Japanese',
    pronunciation: 'wa·bi·sa·bi',
    category: 'solitude',
    literal: 'Quiet beauty in imperfection and age',
    zhMeaning: '接纳残缺、磨损与岁月包浆的美学：一只金缮修补过的茶碗，比出厂时多了一道关于活下去的纹理。',
    enMeaning: 'Finding peace and beauty in imperfection, patina, and age—like a cracked bowl mended with gold lacquer.',
    vignetteZh: '书脊开胶的地方用棉线重新缝过，反倒更好摊平在膝上。',
    vignetteEn: 'A frayed book spine re-stitched with linen thread opens flat across the knees more kindly than new.'
  },
  {
    id: 'natsukashii',
    term: 'Natsukashii',
    script: '懐かしい',
    language: 'Japanese',
    pronunciation: 'na·tsu·ka·shii',
    category: 'parting',
    literal: 'Fond, tender nostalgia',
    zhMeaning: '带有微笑与微酸的怀旧：被一个老物件、旧旋律瞬间拉回童年或青春，并非痛苦，而是由衷地感谢它曾存在。',
    enMeaning: 'A warm, grateful nostalgia triggered by an old scent or song—not grief that it ended, but gladness that it happened.',
    vignetteZh: '闻到削铅笔的雪松木屑味，一下子想起小学三点半的教室。',
    vignetteEn: 'Smelling cedarwood pencil shavings and suddenly remembering a 3:30 PM classroom.'
  },
  {
    id: 'flaneur',
    term: 'Flâneur',
    script: 'Flâneur',
    language: 'French',
    pronunciation: 'fla·nœʁ',
    category: 'books',
    literal: 'Unhurried urban stroller & observer',
    zhMeaning: '不带目的地在城市里慢慢步行的人——把街道当成一本摊开的书，在橱窗倒影与人群神色间阅读一座城。',
    enMeaning: 'One who strolls a city with no errand—reading shopfronts, tramways, and faces as if turning pages of a living book.',
    vignetteZh: '故意坐过两站路，沿着梧桐落叶走回住处。',
    vignetteEn: 'Stepping off the tram two stops early just to walk home under shedding plane trees.'
  },
  {
    id: 'weixun',
    term: 'Wēixūn',
    script: '微醺',
    language: 'Chinese',
    pronunciation: 'wēi·xūn',
    category: 'solitude',
    literal: 'Slight, luminous tipsiness',
    zhMeaning: '刚刚松开防备、理智尚在而诗意冒头的恰到好处；既不至于昏沉，又恰好敢把真心话写进信里。',
    enMeaning: 'That gentle threshold where defenses soften yet clarity remains—just enough courage to write down an honest line.',
    vignetteZh: '深夜十一点半，台灯暖得像一杯半温的桂花米酒。',
    vignetteEn: '11:30 PM, when the brass desk lamp feels as warm as half a cup of sweet osmanthus wine.'
  }
];

export const OBLIQUE_BOOKMARKS = [
  {
    zh: '一别两宽，各生欢喜。—— 敦煌莫高窟第十七窟《放妻书》',
    en: 'Parted cleanly, may each of us find joy. — Dunhuang Cave 17, Fangqishu',
    seal: '欢喜'
  },
  {
    zh: '所有认真写下的字，都是人类寄给未来陌生人的一封慢信。',
    en: 'Every sentence written with care is a slow letter addressed to a stranger in the future.',
    seal: '慢信'
  },
  {
    zh: '今天不必赶路，把书页停在第 247 页就好。',
    en: 'No need to hurry today—leave the bookmark resting on Page 247.',
    seal: '栞'
  },
  {
    zh: '人间温柔的事之一：在旧书边角读到另一位陌生人用铅笔留下的叹息。',
    en: 'One quiet miracle: finding a stranger\'s penciled sigh in the margin of a secondhand book.',
    seal: '拾遗'
  },
  {
    zh: '夜雨对床时，连沉默也是暖的。',
    en: 'When rain falls outside facing beds, even shared silence is warm.',
    seal: '夜雨'
  },
  {
    zh: '有些词语之所以无法被直译，是因为每种语言都各自替人类保管了一种孤单。',
    en: 'Some words resist translation because each language safeguards its own nuance of human solitude.',
    seal: '词柜'
  },
  {
    zh: '木漏れ日：树叶筛下的碎光，恰巧落在一行你正读到心颤的句子上。',
    en: 'Komorebi: sunlight sifted through leaves, landing on the very sentence that moves you.',
    seal: '木漏'
  },
  {
    zh: '给明天留一点未读的页码，就像给冬日留一盏小油灯。',
    en: 'Leave a few unread pages for tomorrow, like keeping a small oil lamp lit for winter.',
    seal: '纸灯'
  },
  {
    zh: '真正的体面，是在说再见的时候，依然舍得祝对方前路明朗。',
    en: 'True grace is still wishing another traveler a bright road ahead at the moment of farewell.',
    seal: '见字'
  },
  {
    zh: '你曾停下来认真看过的晚霞与句子，都会变成记忆里的朱砂印。',
    en: 'Every sunset and sentence you paused to truly witness becomes a vermilion seal in memory.',
    seal: '余韵'
  }
];

export function filterLexicon(items, { category = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const catOk = category === 'all' || item.category === category;
    if (!catOk) return false;
    if (!q) return true;
    const haystack = [
      item.term,
      item.script,
      item.language,
      item.literal,
      item.zhMeaning,
      item.enMeaning
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
