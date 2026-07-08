/* ============================================
   🗡️ 모험가 길드 - 퀘스트 / 분류 / 등급 데이터
   localStorage 를 단일 데이터 소스로 사용.
   최초 실행 시 아래 시드 데이터로 초기화된다.

   ⚠️ 내부 선언은 IIFE 로 감싸 전역 스코프 오염을 막는다.
   (window.GuildData 만 외부로 노출)
   ============================================ */

(function () {
/* --- 퀘스트 분류 (카페의 카테고리 대체) --- */
const CATEGORIES = [
  { id: "subjugation", name: "토벌", emoji: "⚔️" },
  { id: "gathering", name: "채집", emoji: "🌿" },
  { id: "escort", name: "호위", emoji: "🛡️" },
  { id: "investigation", name: "조사", emoji: "🔍" },
  { id: "special", name: "특수", emoji: "✨" },
];

/* --- 난이도 등급 (F ~ S, S가 최고) --- */
/* tier: 뱃지 컬러 티어 (F~E 회색 · D~C 실버 · B~A 골드 · S 앰버 글로우) */
const DIFFICULTY = {
  F: { grade: "F", order: 0, tier: "common", label: "F · 하급" },
  E: { grade: "E", order: 1, tier: "common", label: "E · 하급" },
  D: { grade: "D", order: 2, tier: "silver", label: "D · 중급" },
  C: { grade: "C", order: 3, tier: "silver", label: "C · 중급" },
  B: { grade: "B", order: 4, tier: "gold",   label: "B · 상급" },
  A: { grade: "A", order: 5, tier: "gold",   label: "A · 상급" },
  S: { grade: "S", order: 6, tier: "mythic", label: "S · 전설" },
};

/* --- 모험가 등급 (누적 명성치로 상승) --- */
const RANKS = [
  { grade: "F", name: "견습 모험가", minFame: 0 },
  { grade: "E", name: "초급 모험가", minFame: 100 },
  { grade: "D", name: "중급 모험가", minFame: 300 },
  { grade: "C", name: "숙련 모험가", minFame: 600 },
  { grade: "B", name: "정예 모험가", minFame: 1000 },
  { grade: "A", name: "영웅 모험가", minFame: 1600 },
  { grade: "S", name: "전설 모험가", minFame: 2500 },
];

/* --- 시드 퀘스트 --- */
const SEED_QUESTS = [
  {
    id: "q-goblin-den",
    title: "고블린 소굴 토벌",
    categoryId: "subjugation",
    difficulty: "D",
    rewardGold: 1500,
    rewardFame: 40,
    deadline: "2026-07-22",
    client: "변경 마을 촌장",
    description:
      "북쪽 폐광에 자리 잡은 고블린 무리가 상단을 습격하고 있다. 소굴을 소탕하고 두목의 증표를 가져오라.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=70",
    tags: ["긴급"],
    closed: false,
  },
  {
    id: "q-moonherb",
    title: "달빛 약초 채집",
    categoryId: "gathering",
    difficulty: "F",
    rewardGold: 400,
    rewardFame: 12,
    deadline: "2026-07-18",
    client: "길드 약제사",
    description:
      "보름달이 뜬 밤에만 피어나는 은빛 약초 20단을 채집해 오라. 서리 계곡 일대에서 발견된다.",
    image: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=600&q=70",
    tags: ["초보 추천"],
    closed: false,
  },
  {
    id: "q-caravan-escort",
    title: "상단 호위 임무",
    categoryId: "escort",
    difficulty: "C",
    rewardGold: 2200,
    rewardFame: 60,
    deadline: "2026-07-25",
    client: "황금뿔 상회",
    description:
      "수도로 향하는 보석 상단을 산적이 들끓는 협곡 구간까지 안전하게 호위하라. 3일간의 여정.",
    image: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=600&q=70",
    tags: [],
    closed: false,
  },
  {
    id: "q-ruins-survey",
    title: "고대 유적 조사",
    categoryId: "investigation",
    difficulty: "B",
    rewardGold: 3500,
    rewardFame: 95,
    deadline: "2026-08-01",
    client: "왕립 고고학회",
    description:
      "안개 숲 깊은 곳에서 발견된 고대 유적의 내부를 조사하고, 벽화와 유물을 기록해 보고서를 제출하라.",
    image: "https://images.unsplash.com/photo-1520962880247-cfaf541c8724?w=600&q=70",
    tags: ["장기"],
    closed: false,
  },
  {
    id: "q-slime-cull",
    title: "하수도 슬라임 정화",
    categoryId: "subjugation",
    difficulty: "E",
    rewardGold: 600,
    rewardFame: 18,
    deadline: "2026-07-16",
    client: "성벽 경비대",
    description:
      "성 하수도에 번식한 슬라임 떼가 수로를 막고 있다. 최소 30마리를 처치해 물길을 뚫어라.",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600&q=70",
    tags: ["초보 추천"],
    closed: false,
  },
  {
    id: "q-dragon-nest",
    title: "화룡의 둥지",
    categoryId: "subjugation",
    difficulty: "S",
    rewardGold: 12000,
    rewardFame: 400,
    deadline: "2026-08-10",
    client: "길드마스터 직접 의뢰",
    description:
      "화산 정상에 잠든 화룡이 깨어나 인근 마을을 위협한다. A등급 이상 파티에게만 허가되는 최고 난도 토벌전.",
    image: "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?w=600&q=70",
    tags: ["전설", "파티 권장"],
    closed: false,
  },
  {
    id: "q-lost-cat",
    title: "귀족의 사라진 고양이",
    categoryId: "investigation",
    difficulty: "F",
    rewardGold: 300,
    rewardFame: 8,
    deadline: "2026-07-15",
    client: "로젠 백작 부인",
    description:
      "백작 저택에서 자취를 감춘 은빛 고양이 '루나'를 찾아 데려오라. 시내 어딘가에 숨어 있을 것이다.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=70",
    tags: ["초보 추천"],
    closed: true,
  },
  {
    id: "q-frost-wolf",
    title: "서리 늑대 무리 사냥",
    categoryId: "subjugation",
    difficulty: "A",
    rewardGold: 5800,
    rewardFame: 150,
    deadline: "2026-08-05",
    client: "설원 개척단",
    description:
      "개척지를 위협하는 거대 서리 늑대 무리를 소탕하라. 우두머리 '백아'의 가죽은 별도 포상 대상이다.",
    image: "https://images.unsplash.com/photo-1547407139-3c921a66005c?w=600&q=70",
    tags: ["파티 권장"],
    closed: false,
  },
  {
    id: "q-mana-crystal",
    title: "마나 결정 채굴",
    categoryId: "gathering",
    difficulty: "D",
    rewardGold: 1800,
    rewardFame: 45,
    deadline: "2026-07-28",
    client: "마탑 연구원",
    description:
      "지하 동굴의 마나 결정 5개를 온전한 상태로 채굴해 오라. 채굴 중 마나 폭발에 주의할 것.",
    image: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=600&q=70",
    tags: [],
    closed: false,
  },
  {
    id: "q-vip-escort",
    title: "왕녀 야간 호위",
    categoryId: "escort",
    difficulty: "B",
    rewardGold: 4200,
    rewardFame: 110,
    deadline: "2026-08-03",
    client: "왕실 근위대",
    description:
      "가면 무도회에 참석하는 왕녀를 은밀히 경호하라. 암살 조직의 개입 첩보가 있으니 신중을 기할 것.",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&q=70",
    tags: ["기밀"],
    closed: false,
  },
];

/* ============================================
   저장소 키 & 초기화
   ============================================ */

const STORAGE_KEYS = {
  QUESTS: "guild.quests",
  CATEGORIES: "guild.categories",
  BASKET: "guild.basket",   // 원정 준비 (담은 퀘스트)
  ORDERS: "guild.orders",   // 내 퀘스트 (수행 내역)
  USER: "guild.user",       // 모험가 프로필
};

/** 최초 1회 시드 데이터를 localStorage 에 심는다. */
function seedData() {
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(CATEGORIES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.QUESTS)) {
    localStorage.setItem(STORAGE_KEYS.QUESTS, JSON.stringify(SEED_QUESTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USER)) {
    localStorage.setItem(
      STORAGE_KEYS.USER,
      JSON.stringify({ name: "이름 없는 모험가", gold: 500, fame: 120 })
    );
  }
}

// 스크립트 로드 즉시 초기화
seedData();

/* ============================================
   분류 / 난이도 / 등급 조회
   ============================================ */

function getCategories() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES)) || [];
}

function getCategoryById(id) {
  return getCategories().find((c) => c.id === id) || null;
}

/** 난이도 등급 메타 (없으면 F로 폴백) */
function getDifficulty(grade) {
  return DIFFICULTY[grade] || DIFFICULTY.F;
}

/** 난이도 오름차순 정렬용 비교값 */
function difficultyOrder(grade) {
  return getDifficulty(grade).order;
}

/** 누적 명성치에 해당하는 모험가 등급 반환 */
function getRankByFame(fame) {
  const f = Number(fame) || 0;
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (f >= r.minFame) rank = r;
  }
  return rank;
}

/** 다음 등급까지 남은 명성치 정보 ( null 이면 최고 등급 ) */
function getNextRank(fame) {
  const f = Number(fame) || 0;
  return RANKS.find((r) => r.minFame > f) || null;
}

/* ============================================
   퀘스트 조회 (읽기)
   ============================================ */

function getQuests() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUESTS)) || [];
}

function getQuestById(id) {
  return getQuests().find((q) => q.id === id) || null;
}

function getQuestsByCategory(categoryId) {
  if (!categoryId || categoryId === "all") return getQuests();
  return getQuests().filter((q) => q.categoryId === categoryId);
}

/* ============================================
   퀘스트 CRUD (길드마스터용, 쓰기)
   ============================================ */

function saveQuests(quests) {
  localStorage.setItem(STORAGE_KEYS.QUESTS, JSON.stringify(quests));
}

function createQuest(quest) {
  const quests = getQuests();
  const newQuest = {
    id: "q-" + Date.now().toString(36),
    difficulty: "F",
    tags: [],
    closed: false,
    ...quest,
    rewardGold: Number(quest.rewardGold) || 0,
    rewardFame: Number(quest.rewardFame) || 0,
  };
  quests.push(newQuest);
  saveQuests(quests);
  return newQuest;
}

function updateQuest(id, patch) {
  const quests = getQuests();
  const idx = quests.findIndex((q) => q.id === id);
  if (idx === -1) return null;
  quests[idx] = { ...quests[idx], ...patch, id };
  if (patch.rewardGold !== undefined)
    quests[idx].rewardGold = Number(patch.rewardGold) || 0;
  if (patch.rewardFame !== undefined)
    quests[idx].rewardFame = Number(patch.rewardFame) || 0;
  saveQuests(quests);
  return quests[idx];
}

function deleteQuest(id) {
  const quests = getQuests().filter((q) => q.id !== id);
  saveQuests(quests);
}

// 전역 노출 (모듈 번들러 없이 script 태그로 로드)
window.GuildData = {
  STORAGE_KEYS,
  DIFFICULTY,
  RANKS,
  // 분류
  getCategories,
  getCategoryById,
  // 난이도 / 등급
  getDifficulty,
  difficultyOrder,
  getRankByFame,
  getNextRank,
  // 퀘스트 조회
  getQuests,
  getQuestById,
  getQuestsByCategory,
  // 퀘스트 CRUD
  createQuest,
  updateQuest,
  deleteQuest,
  saveQuests,
};
})();
