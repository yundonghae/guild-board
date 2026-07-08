/* ============================================
   🗡️ 모험가 길드 - 공통 유틸리티
   포맷 · 원정 준비(담기) · 퀘스트 수행 · 토스트 · DOM 헬퍼
   data.js 의 GuildData / STORAGE_KEYS 에 의존한다.

   ⚠️ 모든 내부 선언은 IIFE 로 감싸 전역 스코프 오염을 막는다.
   (같은 페이지의 다른 <script> 가 window.GuildUtils 를 구조분해하며
    같은 이름을 다시 const 로 선언 → "Identifier already declared" 방지)
   ============================================ */

(function () {
const KEYS = window.GuildData.STORAGE_KEYS;

/* ============================================
   포맷
   ============================================ */

/** 1,500 G 형태의 골드 문자열 */
function formatGold(value) {
  return (Number(value) || 0).toLocaleString("ko-KR") + " G";
}

/** +40 형태의 명성치 문자열 */
function formatFame(value) {
  const n = Number(value) || 0;
  return (n >= 0 ? "+" : "") + n.toLocaleString("ko-KR");
}

/** 2026. 07. 08 형태의 날짜 */
function formatDate(input) {
  const d = input instanceof Date ? input : new Date(input);
  if (isNaN(d)) return "";
  return `${d.getFullYear()}. ${String(d.getMonth() + 1).padStart(2, "0")}. ${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

/** 2026. 07. 08 14:30 형태의 날짜+시간 */
function formatDateTime(input) {
  const d = input instanceof Date ? input : new Date(input);
  if (isNaN(d)) return "";
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${formatDate(d)} ${hh}:${mm}`;
}

/** 마감까지 남은 일수 → "D-3" · "오늘 마감" · "마감" 문자열 */
function formatDeadline(input) {
  const d = input instanceof Date ? input : new Date(input);
  if (isNaN(d)) return "";
  const today = new Date();
  const ms =
    new Date(d.getFullYear(), d.getMonth(), d.getDate()) -
    new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.round(ms / 86400000);
  if (days < 0) return "마감";
  if (days === 0) return "오늘 마감";
  return `D-${days}`;
}

/* ============================================
   DOM 헬퍼
   ============================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** 위험 문자 이스케이프 (사용자 입력 렌더 시) */
function escapeHtml(str) {
  return String(str ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c]
  );
}

/** URL 쿼리 파라미터 값 */
function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

/* ============================================
   토스트
   ============================================ */

function showToast(message, type = "default", duration = 2200) {
  let container = $(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast" + (type !== "default" ? ` toast--${type}` : "");
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = "opacity .3s, transform .3s";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ============================================
   재사용 컴포넌트 마크업
   ============================================ */

/** 난이도 등급 뱃지 (F~S · 티어별 컬러) */
function difficultyBadgeHtml(grade) {
  const meta = window.GuildData.getDifficulty(grade);
  return `<span class="rank-badge rank-badge--${meta.tier}" title="${meta.label}">${meta.grade}</span>`;
}

/** 상태 칩 (퀘스트 진행 상태) */
function statusChipHtml(status) {
  const meta = QUEST_STATUS[status];
  if (!meta) return "";
  return `<span class="chip chip--${status}">${meta.label}</span>`;
}

/* ============================================
   원정 준비 (담은 퀘스트) — 카페 장바구니 대체
   구조: [questId, ...]  (퀘스트는 중복 수락 불가 → 유니크 목록)
   ============================================ */

function getBasket() {
  return JSON.parse(localStorage.getItem(KEYS.BASKET)) || [];
}

function saveBasket(basket) {
  localStorage.setItem(KEYS.BASKET, JSON.stringify(basket));
  updateBasketBadges();
}

/** 퀘스트를 원정 준비에 담는다. 이미 담겨 있으면 false, 새로 담으면 true */
function addToBasket(questId) {
  const basket = getBasket();
  if (basket.includes(questId)) return false;
  basket.push(questId);
  saveBasket(basket);
  return true;
}

function removeFromBasket(questId) {
  const basket = getBasket().filter((id) => id !== questId);
  saveBasket(basket);
  return basket;
}

function clearBasket() {
  localStorage.removeItem(KEYS.BASKET);
  updateBasketBadges();
}

function isInBasket(questId) {
  return getBasket().includes(questId);
}

/** 담은 퀘스트 총 개수 */
function getBasketCount() {
  return getBasket().length;
}

/** 퀘스트 정보를 조인한 상세 목록 + 보상 합계 반환 */
function getBasketDetail() {
  const items = getBasket()
    .map((id) => window.GuildData.getQuestById(id))
    .filter(Boolean);
  const totalGold = items.reduce((sum, q) => sum + (q.rewardGold || 0), 0);
  const totalFame = items.reduce((sum, q) => sum + (q.rewardFame || 0), 0);
  return { items, totalGold, totalFame, count: items.length };
}

/** [data-basket-badge] 요소에 현재 개수를 반영 */
function updateBasketBadges() {
  const count = getBasketCount();
  $$("[data-basket-badge]").forEach((el) => {
    el.textContent = count;
    el.hidden = count === 0;
  });
}

/* ============================================
   퀘스트 수행 내역 (내 퀘스트) — 카페 주문 대체
   구조: { id, questId, title, categoryId, difficulty,
           rewardGold, rewardFame, status, report,
           acceptedAt, updatedAt, rewarded }
   상태 흐름:
     accepted(수락중) → active(진행중) → review(승인대기)
       → done(완료·보상지급)
       └ rejected(반려) → active(재도전)
   ============================================ */

const QUEST_STATUS = {
  accepted: { label: "수락중", color: "accepted" },
  active: { label: "진행중", color: "active" },
  review: { label: "승인대기", color: "review" },
  done: { label: "완료", color: "done" },
  rejected: { label: "반려", color: "rejected" },
};

function getOrders() {
  return JSON.parse(localStorage.getItem(KEYS.ORDERS)) || [];
}

function saveOrders(orders) {
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
}

function getOrderById(id) {
  return getOrders().find((o) => o.id === id) || null;
}

/** 이미 수행 목록에 있는 퀘스트인지 (중복 수락 방지) */
function hasAcceptedQuest(questId) {
  return getOrders().some(
    (o) => o.questId === questId && o.status !== "done"
  );
}

/**
 * 원정 준비의 퀘스트들을 '수락'하여 수행 내역으로 확정.
 * 성공 시 생성된 수행 항목 배열 반환, 담은 것이 없으면 [].
 */
function acceptQuests() {
  const { items } = getBasketDetail();
  if (items.length === 0) return [];
  const now = new Date().toISOString();
  const orders = getOrders();
  const created = items.map((q) => ({
    id: "a-" + Date.now().toString(36) + "-" + q.id,
    questId: q.id,
    title: q.title,
    categoryId: q.categoryId,
    difficulty: q.difficulty,
    rewardGold: q.rewardGold,
    rewardFame: q.rewardFame,
    status: "accepted",
    report: "",
    acceptedAt: now,
    updatedAt: now,
    rewarded: false,
  }));
  saveOrders([...created, ...orders]);
  clearBasket();
  return created;
}

/**
 * 수행 항목 상태 변경.
 * done 으로 전환 시 최초 1회에 한해 보상(골드·명성)을 모험가에게 지급.
 */
function updateQuestStatus(id, status, extra = {}) {
  const orders = getOrders();
  const order = orders.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  Object.assign(order, extra);
  if (status === "done" && !order.rewarded) {
    applyReward(order.rewardGold, order.rewardFame);
    order.rewarded = true;
  }
  saveOrders(orders);
  return order;
}

/** 완료 보고 제출: 진행중 → 승인대기 */
function submitReport(id, report) {
  return updateQuestStatus(id, "review", { report: String(report || "") });
}

/* ============================================
   모험가 프로필
   ============================================ */

function getUser() {
  return (
    JSON.parse(localStorage.getItem(KEYS.USER)) || {
      name: "이름 없는 모험가",
      gold: 0,
      fame: 0,
    }
  );
}

function saveUser(user) {
  localStorage.setItem(KEYS.USER, JSON.stringify(user));
  return user;
}

/** 보상 지급 — 골드/명성 가산 후 저장된 사용자 반환 */
function applyReward(gold, fame) {
  const user = getUser();
  user.gold = (Number(user.gold) || 0) + (Number(gold) || 0);
  user.fame = (Number(user.fame) || 0) + (Number(fame) || 0);
  return saveUser(user);
}

/** 현재 모험가 등급 메타 */
function getUserRank() {
  return window.GuildData.getRankByFame(getUser().fame);
}

/* ============================================
   전역 노출
   ============================================ */

window.GuildUtils = {
  // 포맷
  formatGold,
  formatFame,
  formatDate,
  formatDateTime,
  formatDeadline,
  // DOM
  $,
  $$,
  escapeHtml,
  getParam,
  // 토스트
  showToast,
  // 컴포넌트
  difficultyBadgeHtml,
  statusChipHtml,
  // 원정 준비 (담기)
  getBasket,
  addToBasket,
  removeFromBasket,
  clearBasket,
  isInBasket,
  getBasketCount,
  getBasketDetail,
  updateBasketBadges,
  // 퀘스트 수행
  QUEST_STATUS,
  getOrders,
  getOrderById,
  hasAcceptedQuest,
  acceptQuests,
  updateQuestStatus,
  submitReport,
  // 모험가
  getUser,
  saveUser,
  applyReward,
  getUserRank,
};

// 페이지 로드 시 배지 동기화
document.addEventListener("DOMContentLoaded", updateBasketBadges);
})();
