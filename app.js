const APP_VERSION = "v6.8";

// 安全な localStorage ラッパー（プライベートモードや制限環境での例外防止）
const memoryStorage = new Map();

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryStorage.has(key) ? memoryStorage.get(key) : null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    memoryStorage.set(key, String(value));
  }
}

function safeStorageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    memoryStorage.delete(key);
  }
}

const STORAGE_KEY_CONSENT = "record_shelf_consent_v5_5";
const STORAGE_KEY_SAFARI_SUPPRESS = "record_shelf_safari_notice_suppress_v5_3";
const STORAGE_KEY_SERVICE = "record_shelf_service_v5_3";
const STORAGE_KEY_CUSTOM_SERVICES = "record_shelf_custom_services_v5_3";
const STORAGE_KEY_ACTIVE_SHELF = "record_shelf_active_shelf_v2";
const STORAGE_KEY_THEME = "record_shelf_theme_v1";
const STORAGE_KEY_SEARCH_OPEN = "record_shelf_search_open_v3";
const STORAGE_KEY_WALLPAPER_OPEN = "record_shelf_wallpaper_open_v1";
const STORAGE_KEY_SHELF_SETTINGS_OPEN = "record_shelf_settings_open_v1";

const PRESET_SERVICES = [
  { id: "spotify", name: "Spotify", template: "https://open.spotify.com/search/{query}" },
  { id: "apple", name: "Apple Music", template: "https://music.apple.com/jp/search?term={query}" },
  { id: "youtube", name: "YouTube Music", template: "https://music.youtube.com/search?q={query}" },
  { id: "amazon", name: "Amazon Music", template: "https://music.amazon.co.jp/search/{query}" },
  { id: "line", name: "LINE MUSIC", template: "https://music.line.me/search?q={query}" },
  { id: "soundcloud", name: "SoundCloud", template: "https://soundcloud.com/search?q={query}" }
];

// DOM要素
const themeSelect = document.getElementById("themeSelect");
const serviceSelect = document.getElementById("serviceSelect");
const menuModalBtn = document.getElementById("menuModalBtn");

// SP版メニューモーダル関連
const spMenuModal = document.getElementById("spMenuModal");
const closeSpMenuBackdrop = document.getElementById("closeSpMenuBackdrop");
const closeSpMenuBtn = document.getElementById("closeSpMenuBtn");
const spThemeSelect = document.getElementById("spThemeSelect");
const spServiceSelect = document.getElementById("spServiceSelect");
const spOpenServiceModalBtn = document.getElementById("spOpenServiceModalBtn");
const spToggleSearchPanelBtn = document.getElementById("spToggleSearchPanelBtn");
const spAddShelfBtn = document.getElementById("spAddShelfBtn");
const spOpenBackupModalBtn = document.getElementById("spOpenBackupModalBtn");
const spOpenPolicyModalBtn = document.getElementById("spOpenPolicyModalBtn");

const openServiceModalBtn = document.getElementById("openServiceModalBtn");
const toggleSearchPanelBtn = document.getElementById("toggleSearchPanelBtn");
const searchPanel = document.getElementById("searchPanel");
const addShelfBtn = document.getElementById("addShelfBtn");
const openBackupModalBtn = document.getElementById("openBackupModalBtn");
const openPolicyModalBtn = document.getElementById("openPolicyModalBtn");
const renameShelfBtn = document.getElementById("renameShelfBtn");
const deleteShelfBtn = document.getElementById("deleteShelfBtn");
const moveShelfPrevBtn = document.getElementById("moveShelfPrevBtn");
const moveShelfNextBtn = document.getElementById("moveShelfNextBtn");
const shelfTabs = document.getElementById("shelfTabs");
const wallpaperBtn = document.getElementById("wallpaperBtn");
const toggleWallpaperSettingsBtn = document.getElementById("toggleWallpaperSettingsBtn");
const wallpaperSettingsPanel = document.getElementById("wallpaperSettingsPanel");
const wallpaperFileInput = document.getElementById("wallpaperFileInput");
const wallpaperModeSelect = document.getElementById("wallpaperModeSelect");
const clearWallpaperBtn = document.getElementById("clearWallpaperBtn");
const spWallpaperBtn = document.getElementById("spWallpaperBtn");
const spShelfSettingsBtn = document.getElementById("spShelfSettingsBtn");
const toggleShelfSettingsBtn = document.getElementById("toggleShelfSettingsBtn");
const shelfSettingsPanel = document.getElementById("shelfSettingsPanel");
const coverPickerModal = document.getElementById("coverPickerModal");
const closeCoverPickerBackdrop = document.getElementById("closeCoverPickerBackdrop");
const closeCoverPickerBtn = document.getElementById("closeCoverPickerBtn");
const coverPickerGrid = document.getElementById("coverPickerGrid");
const coverPickerStatus = document.getElementById("coverPickerStatus");

const moveModeBanner = document.getElementById("moveModeBanner");
const moveModeTitle = document.getElementById("moveModeTitle");
const moveModeDesc = document.getElementById("moveModeDesc");
const cancelMoveModeBtn = document.getElementById("cancelMoveModeBtn");

const searchModeSelect = document.getElementById("searchModeSelect");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const filterBar = document.getElementById("filterBar");
const typeFilterButtons = document.getElementById("typeFilterButtons");
const searchSortSelect = document.getElementById("searchSortSelect");
const statusText = document.getElementById("statusText");
const searchResults = document.getElementById("searchResults");
const shelfBody = document.getElementById("shelfBody");
const bootErrorPanel = document.getElementById("bootErrorPanel");
const bootErrorMessage = document.getElementById("bootErrorMessage");
const retryBootBtn = document.getElementById("retryBootBtn");

// 初回同意＆Safari注意モーダル関連
const consentModal = document.getElementById("consentModal");
const consentSafariNotice = document.getElementById("consentSafariNotice");
const consentAgreeCheck = document.getElementById("consentAgreeCheck");
const consentDeclinedMsg = document.getElementById("consentDeclinedMsg");
const declineConsentBtn = document.getElementById("declineConsentBtn");
const acceptConsentBtn = document.getElementById("acceptConsentBtn");

const safariNoticeModal = document.getElementById("safariNoticeModal");
const closeSafariNoticeBackdrop = document.getElementById("closeSafariNoticeBackdrop");
const closeSafariNoticeBtn = document.getElementById("closeSafariNoticeBtn");
const suppressSafariNoticeCheck = document.getElementById("suppressSafariNoticeCheck");

// 新規手動登録モーダル関連
const customModal = document.getElementById("customModal");
const openCustomModalBtn = document.getElementById("openCustomModalBtn");
const closeCustomBackdrop = document.getElementById("closeCustomBackdrop");
const cancelCustomBtn = document.getElementById("cancelCustomBtn");
const customForm = document.getElementById("customForm");
const customTitleInput = document.getElementById("customTitle");
const customArtistInput = document.getElementById("customArtist");
const customUrlInput = document.getElementById("customUrlInput");
const customAspectSelect = document.getElementById("customAspectSelect");
const customImageInput = document.getElementById("customImage");
const customPreview = document.getElementById("customPreview");

// 既存アイテム編集モーダル関連
const editModal = document.getElementById("editModal");
const closeEditBackdrop = document.getElementById("closeEditBackdrop");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const editForm = document.getElementById("editForm");
const editItemIdInput = document.getElementById("editItemId");
const editTitleInput = document.getElementById("editTitle");
const editArtistInput = document.getElementById("editArtist");
const editCustomUrlInput = document.getElementById("editCustomUrlInput");
const editAspectSelect = document.getElementById("editAspectSelect");
const editShelfGroup = document.getElementById("editShelfGroup");
const editShelfSelect = document.getElementById("editShelfSelect");
const editImageInput = document.getElementById("editImage");
const editPreview = document.getElementById("editPreview");
const clearEditImageBtn = document.getElementById("clearEditImageBtn");

// 再生先サブスク追加・管理モーダル関連
const serviceModal = document.getElementById("serviceModal");
const closeServiceBackdrop = document.getElementById("closeServiceBackdrop");
const closeServiceBtn = document.getElementById("closeServiceBtn");
const addServiceForm = document.getElementById("addServiceForm");
const newServiceNameInput = document.getElementById("newServiceName");
const newServiceTemplateInput = document.getElementById("newServiceTemplate");
const customServiceList = document.getElementById("customServiceList");

// バックアップ・DB削除モーダル関連
const backupModal = document.getElementById("backupModal");
const closeBackupBackdrop = document.getElementById("closeBackupBackdrop");
const closeBackupBtn = document.getElementById("closeBackupBtn");
const backupStats = document.getElementById("backupStats");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importModeSelect = document.getElementById("importModeSelect");
const importJsonInput = document.getElementById("importJsonInput");
const importStatus = document.getElementById("importStatus");
const resetDbBtn = document.getElementById("resetDbBtn");

// アプリ状態
let shelves = [];
let activeShelfId = null;
let currentItems = [];
let activeObjectUrls = [];
let customServices = [];
let movingSourceItemId = null;
let isAppBooted = false;
let isBooting = false;

// 検索状態
// 検索結果は永続キャッシュしない。棚のIndexedDBとは完全に分離する。
let artistCandidates = [];
let selectedArtist = null;
let artistReleaseCount = 0;
let artistReleaseOffset = 0;
let artistReleaseLoading = false;
let musicBrainzSearchWarning = "";
let musicBrainzLastRequestAt = 0;
let musicBrainzRequestQueue = Promise.resolve();
let lastQuery = "";
let lastSearchMode = "all";
let fetchedGroups = [];
let selectedTypeFilter = "ALL";
let selectedSortOrder = "relevance";
let searchRequestId = 0;
let customPreviewUrl = null;
let editPreviewUrl = null;

// ドラッグ＆ドロップ・タッチ・編集状態
let draggedItemId = null;
let isDragging = false;
let clearLocalImageFlag = false;

// Safari ブラウザ判定（iOS / iPadOS / macOS Safari）
function isSafariBrowser() {
  const ua = navigator.userAgent || "";
  const isAppleWebKit = /Safari/i.test(ua) && /AppleWebKit/i.test(ua);
  const isOtherBrowser = /Chrome|CriOS|Chromium|Edg|EdgiOS|OPR|OPT|FxiOS|Firefox|SamsungBrowser/i.test(ua);
  return isAppleWebKit && !isOtherBrowser;
}

// URL安全性チェック（http / https のみ許可）
function sanitizeHttpUrl(raw) {
  if (!raw) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function isSafeImageDataUrl(value) {
  return typeof value === "string" && /^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=\s]+$/i.test(value);
}

// 縦横比のサニタイズ＆画像自然比率計算
function sanitizeAspectRatio(raw) {
  if (!raw || raw === "auto") return "auto";
  const str = String(raw).trim();
  if (/^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(str)) {
    return str.replace(/\s+/g, "");
  }
  return "auto";
}

function clampAspectRatio(width, height) {
  if (!width || !height || width <= 0 || height <= 0) return "1/1";
  const ratio = width / height;
  const clamped = Math.min(Math.max(ratio, 0.55), 1.8);
  return `${clamped.toFixed(3)}/1`;
}

function detectImageAspectFromFile(file) {
  return new Promise((resolve) => {
    if (!(file instanceof Blob)) {
      resolve("1/1");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const aspect = clampAspectRatio(img.naturalWidth, img.naturalHeight);
      URL.revokeObjectURL(url);
      resolve(aspect);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("1/1");
    };
    img.src = url;
  });
}

// 位置移動モード制御（長押しで起動）
function enterMoveMode(itemId) {
  const item = currentItems.find((it) => it.id === itemId);
  if (!item) return;
  movingSourceItemId = itemId;
  moveModeTitle.textContent = `「${item.title}」を移動中`;
  moveModeDesc.textContent = "移動したい位置のジャケットをタップするとその位置へ移動します。";
  moveModeBanner.classList.remove("hidden");
  renderShelf();
}

function exitMoveMode() {
  if (!movingSourceItemId) return;
  movingSourceItemId = null;
  moveModeBanner.classList.add("hidden");
  renderShelf();
}

cancelMoveModeBtn.addEventListener("click", () => {
  exitMoveMode();
});

// SP版メニューモーダル開閉制御
function openSpMenuModal() {
  syncControlsToSpModal();
  spMenuModal.classList.remove("hidden");
}

function closeSpMenuModal() {
  spMenuModal.classList.add("hidden");
}

function syncControlsToSpModal() {
  spThemeSelect.value = themeSelect.value;
  spServiceSelect.value = serviceSelect.value;
  const isOpen = !searchPanel.classList.contains("collapsed");
  spToggleSearchPanelBtn.textContent = isOpen ? "検索を閉じる" : "＋ 曲を追加・検索";
}

// カスタム再生先サービスの読み込み・描画
function loadCustomServices() {
  try {
    const raw = safeStorageGet(STORAGE_KEY_CUSTOM_SERVICES);
    const parsed = raw ? JSON.parse(raw) : [];
    customServices = Array.isArray(parsed) ? parsed.filter((service) => {
      if (!service || typeof service !== "object") return false;
      const name = String(service.name || "").trim();
      const template = String(service.template || "").trim();
      return Boolean(name && sanitizeHttpUrl(template.replaceAll("{query}", "test")));
    }).map((service) => ({
      id: String(service.id || `custom-srv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`),
      name: String(service.name).trim().slice(0, 60),
      template: String(service.template).trim()
    })) : [];
  } catch {
    customServices = [];
  }
}

function saveCustomServices() {
  safeStorageSet(STORAGE_KEY_CUSTOM_SERVICES, JSON.stringify(customServices));
}

function getAllServices() {
  return [...PRESET_SERVICES, ...customServices];
}

function renderServiceSelect() {
  const all = getAllServices();
  const savedId = safeStorageGet(STORAGE_KEY_SERVICE) || "spotify";
  const selectedId = all.some((s) => s.id === savedId) ? savedId : all[0].id;

  [serviceSelect, spServiceSelect].forEach((sel) => {
    if (!sel) return;
    sel.innerHTML = "";
    all.forEach((srv) => {
      const opt = document.createElement("option");
      opt.value = srv.id;
      opt.textContent = srv.name;
      sel.appendChild(opt);
    });
    sel.value = selectedId;
  });

  safeStorageSet(STORAGE_KEY_SERVICE, selectedId);
}

function renderCustomServiceList() {
  customServiceList.innerHTML = "";
  if (customServices.length === 0) {
    customServiceList.innerHTML = `<div class="custom-service-url">追加されたカスタム再生先はありません。</div>`;
    return;
  }
  customServices.forEach((srv) => {
    const row = document.createElement("div");
    row.className = "custom-service-item";
    row.innerHTML = `
      <div style="min-width:0;">
        <div><strong>${escapeHtml(srv.name)}</strong></div>
        <div class="custom-service-url">${escapeHtml(srv.template)}</div>
      </div>
    `;
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-ghost btn-danger";
    delBtn.textContent = "削除";
    delBtn.addEventListener("click", () => {
      customServices = customServices.filter((c) => c.id !== srv.id);
      saveCustomServices();
      renderServiceSelect();
      renderCustomServiceList();
    });
    row.appendChild(delBtn);
    customServiceList.appendChild(row);
  });
}

// テーマ適用
function applyTheme(theme) {
  const safeTheme = ["system", "light", "dark"].includes(theme) ? theme : "system";
  const resolved = safeTheme === "system"
    ? (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
    : safeTheme;
  if (resolved === "light") document.documentElement.setAttribute("data-theme", "light");
  else document.documentElement.removeAttribute("data-theme");
  themeSelect.value = safeTheme;
  spThemeSelect.value = safeTheme;
}

// 検索パネル開閉適用
function applySearchPanelState(isOpen) {
  if (isOpen) {
    searchPanel.classList.remove("collapsed");
    toggleSearchPanelBtn.textContent = "検索を閉じる";
    toggleSearchPanelBtn.setAttribute("aria-expanded", "true");
    spToggleSearchPanelBtn.textContent = "検索を閉じる";
  } else {
    searchPanel.classList.add("collapsed");
    toggleSearchPanelBtn.textContent = "＋ 曲を追加・検索";
    toggleSearchPanelBtn.setAttribute("aria-expanded", "false");
    spToggleSearchPanelBtn.textContent = "＋ 曲を追加・検索";
  }
}

// 背景設定パネルの開閉状態
function applyWallpaperSettingsState(isOpen) {
  wallpaperSettingsPanel.classList.toggle("collapsed", !isOpen);
  toggleWallpaperSettingsBtn.textContent = isOpen ? "背景設定を閉じる" : "＋ 背景設定";
  toggleWallpaperSettingsBtn.setAttribute("aria-expanded", String(isOpen));
}

// 棚設定パネルの開閉状態
function applyShelfSettingsState(isOpen) {
  shelfSettingsPanel.classList.toggle("collapsed", !isOpen);
  toggleShelfSettingsBtn.textContent = isOpen ? "棚の設定を閉じる" : "＋ 棚の設定";
  toggleShelfSettingsBtn.setAttribute("aria-expanded", String(isOpen));
}

// 棚の追加処理（PC・SP共通）
async function createNewShelfFlow() {
  const name = prompt("新しい棚の名前を入力してください（例: 邦楽、アニソン、お気に入り）:");
  if (!name || !name.trim()) return;

  const orderedExistingShelves = [...shelves]
    .sort(compareShelfOrder)
    .map((shelf, index) => ({ ...shelf, order: index }));
  const newShelf = {
    id: makeBackupId("shelf"),
    name: name.trim(),
    createdAt: Date.now(),
    order: orderedExistingShelves.length
  };
  try {
    await dbPutMany(STORE_SHELVES, [...orderedExistingShelves, newShelf]);
  } catch (err) {
    console.error("Shelf creation failed:", err);
    alert("棚を保存できませんでした。ブラウザの保存容量を確認してください。");
    return;
  }
  shelves = [...orderedExistingShelves, newShelf];
  activeShelfId = newShelf.id;
  safeStorageSet(STORAGE_KEY_ACTIVE_SHELF, activeShelfId);
  renderTabs();
  await loadAndRenderShelf();
  renderSearchResults();
}

// 初期データ（DB空時・初期化時）
async function seedInitialDataIfEmpty() {
  // 読み込み失敗を「空のDB」と誤認して初期データを作らない。
  // 失敗は呼び出し元へ伝え、既存データに触れず再試行を案内する。
  shelves = await dbGetAll(STORE_SHELVES);

  if (shelves.length === 0) {
    const defaultShelf = {
      id: makeBackupId("shelf"),
      name: "マイコレクション",
      createdAt: Date.now(),
      order: 0
    };
    await dbPut(STORE_SHELVES, defaultShelf);
    shelves = [defaultShelf];

    await dbPut(STORE_ITEMS, {
      id: "item-" + Date.now() + "-1",
      shelfId: defaultShelf.id,
      releaseGroupId: "aa997ea0-2936-40bd-884d-3af8a0e064dc",
      title: "Random Access Memories",
      artist: "Daft Punk",
      coverUrl: "https://coverartarchive.org/release-group/aa997ea0-2936-40bd-884d-3af8a0e064dc/front-250",
      customUrl: null,
      aspectRatio: "auto",
      imageBlob: null,
      order: 0,
      createdAt: Date.now()
    });
    await dbPut(STORE_ITEMS, {
      id: "item-" + Date.now() + "-2",
      shelfId: defaultShelf.id,
      releaseGroupId: "9162580e-5df4-32de-80cc-f45a8d8a9b1d",
      title: "Abbey Road",
      artist: "The Beatles",
      coverUrl: "https://coverartarchive.org/release-group/9162580e-5df4-32de-80cc-f45a8d8a9b1d/front-250",
      customUrl: null,
      aspectRatio: "auto",
      imageBlob: null,
      order: 1,
      createdAt: Date.now() - 1000
    });
  } else {
    shelves.sort(compareShelfOrder);
  }

  const savedShelfId = safeStorageGet(STORAGE_KEY_ACTIVE_SHELF);
  activeShelfId = shelves.some((s) => s.id === savedShelfId)
    ? savedShelfId
    : shelves[0].id;
}

// 初回同意モーダル制御
function showConsentModal(alreadyConsented) {
  consentDeclinedMsg.textContent = "";
  if (isSafariBrowser()) {
    consentSafariNotice.classList.remove("hidden");
  } else {
    consentSafariNotice.classList.add("hidden");
  }

  if (alreadyConsented) {
    consentAgreeCheck.checked = true;
    acceptConsentBtn.disabled = false;
    acceptConsentBtn.textContent = "閉じる";
    declineConsentBtn.classList.add("hidden");
  } else {
    consentAgreeCheck.checked = false;
    acceptConsentBtn.disabled = true;
    acceptConsentBtn.textContent = "同意して始める";
    declineConsentBtn.classList.remove("hidden");
  }

  consentModal.classList.remove("hidden");
}

consentAgreeCheck.addEventListener("change", () => {
  acceptConsentBtn.disabled = !consentAgreeCheck.checked;
  if (consentAgreeCheck.checked) {
    consentDeclinedMsg.textContent = "";
  }
});

declineConsentBtn.addEventListener("click", () => {
  consentDeclinedMsg.textContent = "ローカルDBの構築およびポリシーに同意いただけない場合、アプリを開始できません。";
});

acceptConsentBtn.addEventListener("click", async () => {
  if (!consentAgreeCheck.checked) return;
  safeStorageSet(STORAGE_KEY_CONSENT, JSON.stringify({
    agreed: true,
    version: APP_VERSION,
    agreedAt: new Date().toISOString()
  }));
  consentModal.classList.add("hidden");
  if (!isAppBooted) {
    await bootApplication();
  }
});

openPolicyModalBtn.addEventListener("click", () => {
  showConsentModal(true);
});

spOpenPolicyModalBtn.addEventListener("click", () => {
  closeSpMenuModal();
  showConsentModal(true);
});

// Safari 注意モーダル制御（同意済みユーザー向け）
function maybeShowSafariNotice() {
  if (!isSafariBrowser()) return;
  if (safeStorageGet(STORAGE_KEY_SAFARI_SUPPRESS) === "true") return;
  suppressSafariNoticeCheck.checked = false;
  safariNoticeModal.classList.remove("hidden");
}

function closeSafariNoticeModal() {
  if (suppressSafariNoticeCheck.checked) {
    safeStorageSet(STORAGE_KEY_SAFARI_SUPPRESS, "true");
  }
  safariNoticeModal.classList.add("hidden");
}

closeSafariNoticeBackdrop.addEventListener("click", closeSafariNoticeModal);
closeSafariNoticeBtn.addEventListener("click", closeSafariNoticeModal);

// DB構築を含むアプリ本体の起動
async function bootApplication() {
  if (isAppBooted || isBooting) return;
  isBooting = true;
  if (bootErrorPanel) { bootErrorPanel.hidden = true; bootErrorPanel.classList.add("hidden"); }
  if (retryBootBtn) retryBootBtn.disabled = true;

  try {
    await seedInitialDataIfEmpty();
    const savedActiveShelfId = safeStorageGet(STORAGE_KEY_ACTIVE_SHELF);
    activeShelfId = shelves.some((shelf) => shelf.id === savedActiveShelfId)
      ? savedActiveShelfId
      : (shelves[0]?.id || null);
    renderTabs();
    await loadAndRenderShelf();
    isAppBooted = true;
  } catch (err) {
    console.error("Boot error:", err);
    isAppBooted = false;
    const message = err?.message || "原因を特定できませんでした。";
    if (bootErrorMessage) {
      bootErrorMessage.textContent = `${message} 保存データは削除・初期化していません。別タブをすべて閉じて再試行してください。改善しない場合は、このエラー文を控えてください。`;
    }
    if (bootErrorPanel) { bootErrorPanel.hidden = false; bootErrorPanel.classList.remove("hidden"); }
    statusText.textContent = "棚の読み込みに失敗しました。保存データは変更していません。";
    return;
  } finally {
    isBooting = false;
    if (retryBootBtn) retryBootBtn.disabled = false;
  }

  // 高さだけ変わる visualViewport resize（アドレスバー・ソフトウェアキーボード等）では
  // 棚全体を再描画しない。棚の実幅が変わった場合だけ列数を再計算して描画する。
  let resizeTimer;
  let lastShelfLayoutWidth = Math.round(
    shelfBody.getBoundingClientRect().width || document.documentElement.clientWidth || window.innerWidth || 360
  );
  const refreshShelfLayout = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextWidth = Math.round(
        shelfBody.getBoundingClientRect().width || document.documentElement.clientWidth || window.innerWidth || 360
      );
      if (Math.abs(nextWidth - lastShelfLayoutWidth) < 2) return;
      lastShelfLayoutWidth = nextWidth;
      if (window.innerWidth > 768) closeSpMenuModal();
      renderShelf();
    }, 140);
  };
  window.addEventListener("resize", refreshShelfLayout, { passive: true });
  window.addEventListener("orientationchange", refreshShelfLayout, { passive: true });
  // visualViewport.resize は高さ変化でも頻発するため、棚の再描画には使用しない。
  window.addEventListener("pageshow", refreshShelfLayout, { passive: true });
}

if (retryBootBtn) {
  retryBootBtn.addEventListener("click", () => bootApplication());
}

// 初期化（同意チェックを先に行い、未同意ならDB構築前にポップアップ提示）
async function init() {
  const savedTheme = safeStorageGet(STORAGE_KEY_THEME) || "system";
  applyTheme(savedTheme);

  const onThemeChange = (val) => {
    safeStorageSet(STORAGE_KEY_THEME, val);
    applyTheme(val);
  };
  themeSelect.addEventListener("change", () => onThemeChange(themeSelect.value));
  spThemeSelect.addEventListener("change", () => onThemeChange(spThemeSelect.value));
  if (window.matchMedia) {
    const systemThemeQuery = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemThemeChange = () => {
      if ((safeStorageGet(STORAGE_KEY_THEME) || "system") === "system") applyTheme("system");
    };
    if (typeof systemThemeQuery.addEventListener === "function") {
      systemThemeQuery.addEventListener("change", onSystemThemeChange);
    } else if (typeof systemThemeQuery.addListener === "function") {
      systemThemeQuery.addListener(onSystemThemeChange);
    }
  }

  loadCustomServices();
  renderServiceSelect();

  const onServiceChange = (val) => {
    safeStorageSet(STORAGE_KEY_SERVICE, val);
    serviceSelect.value = val;
    spServiceSelect.value = val;
  };
  serviceSelect.addEventListener("change", () => onServiceChange(serviceSelect.value));
  spServiceSelect.addEventListener("change", () => onServiceChange(spServiceSelect.value));

  const savedSearchOpen = safeStorageGet(STORAGE_KEY_SEARCH_OPEN);
  const initialSearchOpen = savedSearchOpen === null ? true : savedSearchOpen === "true";
  applySearchPanelState(initialSearchOpen);

  const savedWallpaperOpen = safeStorageGet(STORAGE_KEY_WALLPAPER_OPEN);
  const initialWallpaperOpen = savedWallpaperOpen === "true";
  applyWallpaperSettingsState(initialWallpaperOpen);
  const onToggleWallpaperSettings = (forceOpen = null) => {
    const nextOpen = forceOpen === null ? wallpaperSettingsPanel.classList.contains("collapsed") : Boolean(forceOpen);
    safeStorageSet(STORAGE_KEY_WALLPAPER_OPEN, String(nextOpen));
    applyWallpaperSettingsState(nextOpen);
  };
  toggleWallpaperSettingsBtn.addEventListener("click", () => onToggleWallpaperSettings());
  spWallpaperBtn.addEventListener("click", () => {
    closeSpMenuModal();
    onToggleWallpaperSettings(true);
  });

  const savedShelfSettingsOpen = safeStorageGet(STORAGE_KEY_SHELF_SETTINGS_OPEN);
  const initialShelfSettingsOpen = savedShelfSettingsOpen === "true";
  applyShelfSettingsState(initialShelfSettingsOpen);
  const onToggleShelfSettings = (forceOpen = null) => {
    const nextOpen = forceOpen === null ? shelfSettingsPanel.classList.contains("collapsed") : Boolean(forceOpen);
    safeStorageSet(STORAGE_KEY_SHELF_SETTINGS_OPEN, String(nextOpen));
    applyShelfSettingsState(nextOpen);
  };
  toggleShelfSettingsBtn.addEventListener("click", () => onToggleShelfSettings());
  spShelfSettingsBtn.addEventListener("click", () => {
    closeSpMenuModal();
    onToggleShelfSettings(true);
  });

  const onToggleSearch = () => {
    const nextOpen = searchPanel.classList.contains("collapsed");
    safeStorageSet(STORAGE_KEY_SEARCH_OPEN, String(nextOpen));
    applySearchPanelState(nextOpen);
    if (nextOpen) {
      searchInput.focus();
    }
  };
  toggleSearchPanelBtn.addEventListener("click", onToggleSearch);
  spToggleSearchPanelBtn.addEventListener("click", () => {
    closeSpMenuModal();
    onToggleSearch();
  });

  menuModalBtn.addEventListener("click", openSpMenuModal);
  closeSpMenuBackdrop.addEventListener("click", closeSpMenuModal);
  closeSpMenuBtn.addEventListener("click", closeSpMenuModal);

  let hasConsent = false;
  try {
    const rawConsent = safeStorageGet(STORAGE_KEY_CONSENT);
    const parsedConsent = rawConsent ? JSON.parse(rawConsent) : null;
    hasConsent = Boolean(parsedConsent && parsedConsent.agreed);
  } catch {
    hasConsent = false;
  }

  if (!hasConsent) {
    showConsentModal(false);
    return;
  }

  await bootApplication();
  maybeShowSafariNotice();
}

// 再生先URL生成（カスタムURL優先 → 選択中のサブスク検索URL）
function buildItemOpenUrl(item) {
  const validCustom = sanitizeHttpUrl(item.customUrl);
  if (validCustom) return validCustom;

  const query = encodeURIComponent(`${item.artist} ${item.title}`);
  const allServices = getAllServices();
  const current = allServices.find((s) => s.id === serviceSelect.value) || PRESET_SERVICES[0];

  const candidate = current.template.includes("{query}")
    ? current.template.replaceAll("{query}", query)
    : `${current.template}${query}`;
  return sanitizeHttpUrl(candidate) || PRESET_SERVICES[0].template.replace("{query}", query);
}

function openItemLink(item) {
  const url = buildItemOpenUrl(item);
  window.open(url, "_blank", "noopener,noreferrer");
}

// 棚の並び順。order未導入の既存データは従来どおり作成日時で並べる。
function compareShelfOrder(a, b) {
  const aHasOrder = Number.isFinite(Number(a.order));
  const bHasOrder = Number.isFinite(Number(b.order));
  if (aHasOrder && bHasOrder && Number(a.order) !== Number(b.order)) {
    return Number(a.order) - Number(b.order);
  }
  if (aHasOrder !== bHasOrder) return aHasOrder ? -1 : 1;
  return (a.createdAt || 0) - (b.createdAt || 0);
}

// 現在選択中の棚を前後へ移動。DBへの保存は単一トランザクション。
async function moveActiveShelfBy(delta) {
  const currentIndex = shelves.findIndex((shelf) => shelf.id === activeShelfId);
  const targetIndex = currentIndex + delta;
  if (currentIndex < 0 || targetIndex < 0 || targetIndex >= shelves.length) return;

  const nextShelves = shelves.map((shelf) => ({ ...shelf }));
  const [movedShelf] = nextShelves.splice(currentIndex, 1);
  nextShelves.splice(targetIndex, 0, movedShelf);
  nextShelves.forEach((shelf, index) => { shelf.order = index; });

  try {
    await dbPutMany(STORE_SHELVES, nextShelves);
    shelves = nextShelves;
    renderTabs();
  } catch (err) {
    console.error("Shelf order update failed:", err);
    alert("棚の順番を保存できませんでした。元の順番を維持しています。");
  }
}

// 棚タブの描画
function renderTabs() {
  shelves.sort(compareShelfOrder);
  shelfTabs.innerHTML = "";
  shelves.forEach((shelf) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shelf-tab" + (shelf.id === activeShelfId ? " active" : "");
    btn.textContent = shelf.name;
    btn.addEventListener("click", async () => {
      movingSourceItemId = null;
      moveModeBanner.classList.add("hidden");
      activeShelfId = shelf.id;
      safeStorageSet(STORAGE_KEY_ACTIVE_SHELF, activeShelfId);
      renderTabs();
      await loadAndRenderShelf();
      renderSearchResults();
    });
    shelfTabs.appendChild(btn);
  });

  const activeIndex = shelves.findIndex((shelf) => shelf.id === activeShelfId);
  moveShelfPrevBtn.disabled = activeIndex <= 0;
  moveShelfNextBtn.disabled = activeIndex < 0 || activeIndex >= shelves.length - 1;
  moveShelfPrevBtn.style.display = shelves.length > 1 ? "inline-block" : "none";
  moveShelfNextBtn.style.display = shelves.length > 1 ? "inline-block" : "none";
  deleteShelfBtn.style.display = shelves.length > 1 ? "inline-block" : "none";
}

// 現在の棚データ読み込み＆描画
async function loadAndRenderShelf() {
  currentItems = await dbGetItemsByShelf(activeShelfId);
  renderShelf();
}

// 画面幅に応じた1段あたりの列数決定
function getColumnsCount() {
  // 棚本体の幅を優先し、描画直後などで幅が未確定なら親要素を参照する。
  const width = Math.round(
    shelfBody.getBoundingClientRect().width ||
    shelfBody.parentElement?.getBoundingClientRect().width ||
    document.documentElement.clientWidth ||
    window.innerWidth ||
    360
  );
  if (width < 460) return 2;
  if (width < 700) return 3;
  if (width < 920) return 4;
  return 5;
}

// 棚ごとの壁紙を適用。旧データの "cover" は互換性のため「フィット」として扱う。
function applyShelfWallpaper() {
  const shelf = shelves.find((s) => s.id === activeShelfId);
  const data = isSafeImageDataUrl(shelf?.wallpaperDataUrl) ? shelf.wallpaperDataUrl : null;
  const repeat = shelf?.wallpaperMode === "repeat";

  // 背景は棚本体ではなくページ全体に適用。グラデーションを下層に残す。
  document.body.style.backgroundImage = data
    ? `url("${data}"), var(--bg-page-grad)`
    : "var(--bg-page-grad)";
  document.body.style.backgroundRepeat = data && repeat ? "repeat, no-repeat" : "no-repeat, no-repeat";
  document.body.style.backgroundSize = data && repeat ? "auto, 100% 100%" : "contain, 100% 100%";
  document.body.style.backgroundPosition = "center center, center center";
  const isTouchViewport = window.matchMedia && window.matchMedia("(hover: none), (pointer: coarse)").matches;
  // 固定背景は一部のモバイルブラウザでスクロール時の再描画負荷になりやすいため、
  // タッチ端末では通常スクロール背景にして描画を軽くする。
  document.body.style.backgroundAttachment = isTouchViewport ? "scroll, scroll" : "fixed, fixed";
  document.body.classList.toggle("has-wallpaper", Boolean(data));

  wallpaperModeSelect.value = repeat ? "repeat" : "fit";
  clearWallpaperBtn.disabled = !data;
}

// レコード棚の描画（木目調下部棚板＋アイテム比率維持）
function renderShelf() {
  applyShelfWallpaper();
  activeObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  activeObjectUrls = [];

  shelfBody.innerHTML = "";

  if (currentItems.length === 0) {
    const emptyTier = document.createElement("div");
    emptyTier.className = "shelf-tier";
    emptyTier.innerHTML = `
      <div class="empty-shelf-msg">
        この棚にはまだジャケットがありません。<br/>検索や「＋ 手動・画像登録」から追加できます。
      </div>
      <div class="shelf-plank-top"></div>
      <div class="shelf-plank-front"></div>
    `;
    shelfBody.appendChild(emptyTier);
    return;
  }

  const cols = getColumnsCount();

  for (let i = 0; i < currentItems.length; i += cols) {
    const rowItems = currentItems.slice(i, i + cols);

    const tier = document.createElement("div");
    tier.className = "shelf-tier";

    const rowGrid = document.createElement("div");
    rowGrid.className = "shelf-row-items";
    rowGrid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;

    rowItems.forEach((item) => {
      const card = createJacketCard(item);
      rowGrid.appendChild(card);
    });

    const plankTop = document.createElement("div");
    plankTop.className = "shelf-plank-top";

    const plankFront = document.createElement("div");
    plankFront.className = "shelf-plank-front";

    tier.appendChild(rowGrid);
    tier.appendChild(plankTop);
    tier.appendChild(plankFront);
    shelfBody.appendChild(tier);
  }
}

// ジャケット1枚分のDOM生成（縦横比反映・ドラッグ並べ替え・長押し位置移動）
function createJacketCard(item) {
  const card = document.createElement("div");
  card.className = "jacket-card";
  card.draggable = !movingSourceItemId;
  card.dataset.itemId = item.id;
  const linkHint = sanitizeHttpUrl(item.customUrl) ? " [カスタムURL]" : "";
  card.title = `${item.title} - ${item.artist}${linkHint}`;

  if (movingSourceItemId === item.id) {
    card.classList.add("moving-source");
  } else if (movingSourceItemId) {
    card.classList.add("moving-target");
  }

  let longPressTimer = null;
  let longPressTriggered = false;
  let pointerStartX = 0;
  let pointerStartY = 0;

  card.addEventListener("pointerdown", (e) => {
    longPressTriggered = false;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;

    if (!movingSourceItemId) {
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => {
        longPressTriggered = true;
        enterMoveMode(item.id);
      }, 450);
    }
  });

  card.addEventListener("pointermove", (e) => {
    if (!longPressTimer) return;
    const dx = Math.abs(e.clientX - pointerStartX);
    const dy = Math.abs(e.clientY - pointerStartY);
    if (dx > 10 || dy > 10) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  });

  const cancelLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  card.addEventListener("pointerup", cancelLongPress);
  card.addEventListener("pointercancel", cancelLongPress);

  card.addEventListener("contextmenu", (e) => {
    if (longPressTriggered) {
      e.preventDefault();
    }
  });

  // ドラッグ＆ドロップイベント（同一棚内の並べ替え）
  card.addEventListener("dragstart", (e) => {
    if (movingSourceItemId) {
      e.preventDefault();
      return;
    }
    cancelLongPress();
    isDragging = true;
    draggedItemId = item.id;
    card.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", item.id);
  });

  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
    document.querySelectorAll(".jacket-card.drag-over").forEach((el) => {
      el.classList.remove("drag-over");
    });
    draggedItemId = null;
    setTimeout(() => {
      isDragging = false;
    }, 50);
  });

  card.addEventListener("dragover", (e) => {
    e.preventDefault();
    if (!draggedItemId || draggedItemId === item.id) return;
    e.dataTransfer.dropEffect = "move";
    card.classList.add("drag-over");
  });

  card.addEventListener("dragleave", () => {
    card.classList.remove("drag-over");
  });

  card.addEventListener("drop", async (e) => {
    e.preventDefault();
    card.classList.remove("drag-over");
    if (!draggedItemId || draggedItemId === item.id) return;

    await reorderShelfItems(draggedItemId, item.id);
  });

  const sleeve = document.createElement("div");
  sleeve.className = "jacket-sleeve";

  const configuredAspect = sanitizeAspectRatio(item.aspectRatio);
  if (configuredAspect !== "auto") {
    sleeve.style.setProperty("--item-aspect", configuredAspect);
  } else if (item.detectedAspect) {
    sleeve.style.setProperty("--item-aspect", item.detectedAspect);
  } else {
    sleeve.style.setProperty("--item-aspect", "1/1");
  }

  let imgSrc = null;
  if (item.imageBlob instanceof Blob) {
    imgSrc = URL.createObjectURL(item.imageBlob);
    activeObjectUrls.push(imgSrc);
  } else if (sanitizeHttpUrl(item.coverUrl)) {
    imgSrc = sanitizeHttpUrl(item.coverUrl);
  }

  if (imgSrc) {
    const img = document.createElement("img");
    img.className = "jacket-img";
    img.src = imgSrc;
    img.alt = item.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.onload = () => {
      if (configuredAspect === "auto" && img.naturalWidth && img.naturalHeight) {
        const dynamicAspect = clampAspectRatio(img.naturalWidth, img.naturalHeight);
        sleeve.style.setProperty("--item-aspect", dynamicAspect);
      }
    };
    img.onerror = () => {
      if (configuredAspect === "auto") {
        sleeve.style.setProperty("--item-aspect", "1/1");
      }
      img.replaceWith(createFallbackCover(item));
    };
    sleeve.appendChild(img);
  } else {
    sleeve.appendChild(createFallbackCover(item));
  }

  const label = document.createElement("div");
  label.className = "jacket-label";
  label.innerHTML = `
    <div class="jacket-label-title">${escapeHtml(item.title)}</div>
    <div class="jacket-label-artist">${escapeHtml(item.artist)}</div>
  `;
  sleeve.appendChild(label);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "card-action-btn open-btn";
  openBtn.textContent = "↗";
  openBtn.title = "再生先で開く";
  openBtn.setAttribute("aria-label", "再生先で開く");
  openBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
  openBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openItemLink(item);
  });

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "card-action-btn edit-btn";
  editBtn.textContent = "✎";
  editBtn.title = "画像を追加・編集・比率・カスタムURL・棚移動";
  editBtn.setAttribute("aria-label", "作品を編集");
  editBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
  editBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEditModal(item);
  });

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "card-action-btn delete-btn";
  delBtn.textContent = "×";
  delBtn.title = "棚から削除";
  delBtn.setAttribute("aria-label", "棚から削除");
  delBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
  delBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    await deleteJacketItem(item.id);
  });

  actions.appendChild(openBtn);
  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  card.addEventListener("click", async () => {
    if (isDragging) return;
    if (longPressTriggered) {
      longPressTriggered = false;
      return;
    }

    if (movingSourceItemId) {
      if (movingSourceItemId === item.id) {
        exitMoveMode();
        return;
      }
      const sourceId = movingSourceItemId;
      movingSourceItemId = null;
      moveModeBanner.classList.add("hidden");
      await reorderShelfItems(sourceId, item.id);
      return;
    }

    // タッチ端末では、ジャケットをタップすると操作アイコンを表示する。
    // アイコンが表示されているカードを再度タップすると閉じる。
    // 別のカードをタップした場合は、前のカードのアイコンを閉じて切り替える。
    const touchUi = window.matchMedia && window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (touchUi) {
      const wasVisible = card.classList.contains("actions-visible");
      document.querySelectorAll(".jacket-card.actions-visible").forEach((visibleCard) => {
        visibleCard.classList.remove("actions-visible");
      });
      if (!wasVisible) card.classList.add("actions-visible");
      return;
    }
    openItemLink(item);
  });

  card.appendChild(sleeve);
  card.appendChild(actions);
  return card;
}

async function deleteJacketItem(itemId) {
  if (movingSourceItemId === itemId) {
    movingSourceItemId = null;
    moveModeBanner.classList.add("hidden");
  }
  try {
    await dbDelete(STORE_ITEMS, itemId);
    await loadAndRenderShelf();
    renderSearchResults();
  } catch (err) {
    console.error("Item deletion failed:", err);
    alert("ジャケットを削除できませんでした。もう一度お試しください。");
  }
}

// 棚内アイテムの並び順変更＆IndexedDB永続化
async function reorderShelfItems(sourceId, targetId) {
  const fromIndex = currentItems.findIndex((item) => item.id === sourceId);
  const toIndex = currentItems.findIndex((item) => item.id === targetId);
  if (fromIndex === -1 || toIndex === -1) return;

  const previousItems = currentItems.map((item) => ({ ...item }));
  const [moved] = currentItems.splice(fromIndex, 1);
  currentItems.splice(toIndex, 0, moved);

  currentItems.forEach((item, idx) => {
    item.order = idx;
  });

  try {
    await dbPutMany(STORE_ITEMS, currentItems);
    renderShelf();
  } catch (err) {
    currentItems = previousItems;
    renderShelf();
    console.error("Shelf reorder failed:", err);
    alert("並び順を保存できませんでした。元の順序に戻しました。");
  }
}

function createFallbackCover(item) {
  const div = document.createElement("div");
  div.className = "fallback-cover";
  div.innerHTML = `
    <div class="fb-title">${escapeHtml(item.title)}</div>
    <div class="fb-artist">${escapeHtml(item.artist)}</div>
  `;
  return div;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

// 棚の追加・名前変更・削除
async function saveActiveShelf() {
  const shelf = shelves.find((s) => s.id === activeShelfId);
  if (!shelf) throw new Error("対象の棚が見つかりません。");
  await dbPut(STORE_SHELVES, shelf);
  applyShelfWallpaper();
}

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ image, close: () => {} });
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("画像を読み込めませんでした。"));
    };
    image.src = objectUrl;
  });
}

async function imageFileToWallpaperDataUrl(file) {
  let source = null;
  let closeSource = () => {};
  try {
    if (typeof createImageBitmap === "function") {
      try {
        source = await createImageBitmap(file);
        closeSource = () => source?.close?.();
      } catch {
        // Safariや一部形式でcreateImageBitmapが使えない場合はImage要素にフォールバック。
      }
    }
    if (!source) {
      const loaded = await loadImageFile(file);
      source = loaded.image;
      closeSource = loaded.close;
    }

    const width = Number(source.width || source.naturalWidth);
    const height = Number(source.height || source.naturalHeight);
    if (!width || !height) throw new Error("画像サイズを取得できません。");
    const scale = Math.min(1, 1800 / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("画像処理を開始できません。");
    context.drawImage(source, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
    if (!dataUrl || dataUrl === "data:,") throw new Error("画像を変換できません。");
    return dataUrl;
  } finally {
    closeSource();
  }
}

function openWallpaperPicker() {
  if (!shelves.some((s) => s.id === activeShelfId)) {
    alert("壁紙を設定する棚がありません。");
    return;
  }
  wallpaperFileInput.click();
}

wallpaperBtn.addEventListener("click", openWallpaperPicker);

wallpaperFileInput.addEventListener("change", async () => {
  const file = wallpaperFileInput.files?.[0];
  wallpaperFileInput.value = "";
  if (!file) return;
  if (file.type && !file.type.startsWith("image/")) {
    alert("画像ファイルを選択してください。");
    return;
  }
  const shelf = shelves.find((s) => s.id === activeShelfId);
  if (!shelf) return;

  const previousData = shelf.wallpaperDataUrl;
  const previousMode = shelf.wallpaperMode;
  try {
    const dataUrl = await imageFileToWallpaperDataUrl(file);
    shelf.wallpaperDataUrl = dataUrl;
    shelf.wallpaperMode = wallpaperModeSelect.value === "repeat" ? "repeat" : "fit";
    await saveActiveShelf();
  } catch (err) {
    shelf.wallpaperDataUrl = previousData;
    shelf.wallpaperMode = previousMode;
    applyShelfWallpaper();
    console.error("Wallpaper save failed:", err);
    alert("壁紙を保存できませんでした。画像サイズを小さくするか、別の画像をお試しください。既存の壁紙は変更していません。");
  }
});

wallpaperModeSelect.addEventListener("change", async () => {
  const shelf = shelves.find((s) => s.id === activeShelfId);
  if (!shelf || !shelf.wallpaperDataUrl) return;
  const previousMode = shelf.wallpaperMode;
  shelf.wallpaperMode = wallpaperModeSelect.value === "repeat" ? "repeat" : "fit";
  try {
    await saveActiveShelf();
  } catch (err) {
    shelf.wallpaperMode = previousMode;
    applyShelfWallpaper();
    alert("表示方法を保存できませんでした。もう一度お試しください。");
  }
});

clearWallpaperBtn.addEventListener("click", async () => {
  const shelf = shelves.find((s) => s.id === activeShelfId);
  if (!shelf?.wallpaperDataUrl) return;
  if (!confirm("この棚の壁紙を解除しますか？")) return;
  const previousData = shelf.wallpaperDataUrl;
  shelf.wallpaperDataUrl = null;
  try {
    await saveActiveShelf();
  } catch (err) {
    shelf.wallpaperDataUrl = previousData;
    applyShelfWallpaper();
    alert("壁紙を解除できませんでした。もう一度お試しください。");
  }
});

moveShelfPrevBtn.addEventListener("click", () => moveActiveShelfBy(-1));
moveShelfNextBtn.addEventListener("click", () => moveActiveShelfBy(1));

addShelfBtn.addEventListener("click", createNewShelfFlow);
spAddShelfBtn.addEventListener("click", async () => {
  closeSpMenuModal();
  await createNewShelfFlow();
});

renameShelfBtn.addEventListener("click", async () => {
  const target = shelves.find((s) => s.id === activeShelfId);
  if (!target) return;
  const newName = prompt("新しい棚名を入力してください:", target.name);
  if (!newName || !newName.trim()) return;

  const previousName = target.name;
  target.name = newName.trim();
  try {
    await dbPut(STORE_SHELVES, target);
    renderTabs();
  } catch (err) {
    target.name = previousName;
    renderTabs();
    console.error("Shelf rename failed:", err);
    alert("棚名を保存できませんでした。もう一度お試しください。");
  }
});

deleteShelfBtn.addEventListener("click", async () => {
  if (shelves.length <= 1) return;
  const target = shelves.find((s) => s.id === activeShelfId);
  if (!target) return;

  if (!confirm(`棚「${target.name}」と中のジャケットをすべて削除しますか？`)) return;

  try {
    await dbDeleteShelfWithItems(target.id);
  } catch (err) {
    console.error("Shelf deletion failed:", err);
    alert("棚を削除できませんでした。データは変更していません。");
    return;
  }

  shelves = shelves.filter((s) => s.id !== target.id);
  activeShelfId = shelves[0].id;
  safeStorageSet(STORAGE_KEY_ACTIVE_SHELF, activeShelfId);
  renderTabs();
  await loadAndRenderShelf();
  renderSearchResults();
});

// =========================================
// Apple Search API（作品・アーティスト検索） + MusicBrainz / Cover Art Archive（画像）
// Apple由来の画像・プレビューは利用せず、画像は従来のCAAのみ参照する。
// =========================================
function escapeMusicBrainzQuery(value) {
  return String(value || "")
    .replace(/([+\-!(){}\[\]^"~*?:\\/])/g, "\\$1")
    .replace(/&&|\|\|/g, (match) => `\\${match}`);
}

function buildMusicBrainzQuery(rawQuery, mode) {
  const raw = String(rawQuery || "").trim();
  const phrase = escapeMusicBrainzQuery(raw);
  const words = raw.split(/\s+/u).filter(Boolean).map(escapeMusicBrainzQuery);
  const artistWords = words.length > 1 ? ` OR (artist:${words.join(" AND artist:")}) OR (alias:${words.join(" AND alias:")})` : "";
  const titleWords = words.length > 1 ? ` OR (releasegroup:${words.join(" AND releasegroup:")}) OR (alias:${words.join(" AND alias:")})` : "";
  if (mode === "artist") return `artist:"${phrase}" OR alias:"${phrase}"${artistWords}`;
  if (mode === "title") return `releasegroup:"${phrase}" OR alias:"${phrase}"${titleWords}`;
  return `releasegroup:"${phrase}" OR alias:"${phrase}" OR artist:"${phrase}"${titleWords}${artistWords}`;
}

// MusicBrainzの公開API利用条件（最大1リクエスト/秒）を守るため、全リクエストを直列化する。
async function fetchMusicBrainzJson(url) {
  const run = async () => {
    const waitMs = Math.max(0, 1100 - (Date.now() - musicBrainzLastRequestAt));
    if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));
    musicBrainzLastRequestAt = Date.now();
    const response = await fetch(url, {
      headers: { "Accept": "application/json" },
      cache: "no-store"
    });
    if (!response.ok) throw new Error(`MusicBrainz API HTTP ${response.status}`);
    return response.json();
  };
  const task = musicBrainzRequestQueue.then(run, run);
  musicBrainzRequestQueue = task.then(() => undefined, () => undefined);
  return task;
}

async function fetchMusicBrainzArtists(query) {
  const mbQuery = buildMusicBrainzQuery(query, "artist");
  const url = `https://musicbrainz.org/ws/2/artist/?query=${encodeURIComponent(mbQuery)}&fmt=json&limit=25`;
  const data = await fetchMusicBrainzJson(url);
  return (data.artists || []).sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
}

async function fetchMusicBrainzArtistReleaseGroups(artistId, offset = 0) {
  const params = new URLSearchParams({ artist: artistId, fmt: "json", inc: "artist-credits", limit: "100", offset: String(offset) });
  const data = await fetchMusicBrainzJson(`https://musicbrainz.org/ws/2/release-group/?${params.toString()}`);
  return {
    groups: data["release-groups"] || [],
    count: Number(data["release-group-count"] ?? data.count ?? 0),
    offset: Number(data.offset ?? offset)
  };
}

function requestAppleAlbumSearch(query, mode, attributeOverride = null) {
  return new Promise((resolve, reject) => {
    const callbackName = `__mrsAppleSearch_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const params = new URLSearchParams({
      term: query,
      country: "jp", // 日本向けAppleカタログに限定
      entity: "album",
      limit: "200",
      lang: "ja_jp",
      callback: callbackName,
      _mrs: String(Date.now())
    });
    const attribute = attributeOverride || (mode === "artist" ? "artistTerm" : mode === "title" ? "albumTerm" : null);
    if (attribute) params.set("attribute", attribute);

    const script = document.createElement("script");
    let settled = false;
    const cleanup = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      script.remove();
      try { delete window[callbackName]; } catch { window[callbackName] = undefined; }
    };
    const timeoutId = setTimeout(() => {
      cleanup();
      reject(new Error("Apple Search API timed out"));
    }, 18000);

    window[callbackName] = (data) => {
      if (settled) return;
      cleanup();
      resolve(data || { results: [] });
    };
    script.onerror = () => {
      cleanup();
      reject(new Error("Apple Search API request failed"));
    };
    script.src = `https://itunes.apple.com/search?${params.toString()}`;
    document.head.appendChild(script);
  });
}

async function fetchMusicBrainzMatches(query, mode) {
  try {
    const mbQuery = buildMusicBrainzQuery(query, mode);
    const url = `https://musicbrainz.org/ws/2/release-group/?query=${encodeURIComponent(mbQuery)}&fmt=json&limit=100`;
    const data = await fetchMusicBrainzJson(url);
    const groups = data["release-groups"] || [];
    if (mode !== "artist" && hasJapaneseText(query)) {
      groups.forEach((group) => { group._mrsPreferredTitle = query.trim(); });
    }
    return groups;
  } catch (error) {
    musicBrainzSearchWarning = error?.message || "MusicBrainzへの接続に失敗しました。";
    console.warn("MusicBrainz search failed:", error);
    return [];
  }
}

// 「アーティスト名 アルバム名」の複合検索候補を作る。
// すべての空白位置を試すことで、アーティスト名自体に空白がある場合も拾う。
function splitArtistAlbumQuery(query) {
  const words = String(query || "").trim().split(/\s+/u).filter(Boolean);
  if (words.length < 2) return [];
  const candidates = [];
  for (let i = 1; i < words.length; i++) {
    const artist = words.slice(0, i).join(" ");
    const title = words.slice(i).join(" ");
    if (artist && title) candidates.push({ artist, title });
  }
  // 短すぎる断片を避け、候補数を抑えてAPI負荷を制限する。
  return candidates
    .filter((item) => normalizeMatchText(item.artist).length >= 2 && normalizeMatchText(item.title).length >= 2)
    .slice(0, 4);
}

async function fetchMusicBrainzCombinedMatches(query) {
  const candidates = splitArtistAlbumQuery(query);
  if (!candidates.length) return [];
  const quote = escapeMusicBrainzQuery;
  const clauses = candidates.map(({ artist, title }) =>
    `(artist:"${quote(artist)}" AND (releasegroup:"${quote(title)}" OR alias:"${quote(title)}"))`
  );
  try {
    const url = `https://musicbrainz.org/ws/2/release-group/?query=${encodeURIComponent(clauses.join(" OR "))}&fmt=json&limit=100`;
    const data = await fetchMusicBrainzJson(url);
    const groups = data["release-groups"] || [];
    groups.forEach((group) => {
      const candidate = candidates.find(({ artist, title }) =>
        hasJapaneseText(title) && musicBrainzGroupMatchesArtistQuery(group, artist)
      );
      if (candidate) group._mrsPreferredTitle = candidate.title;
    });
    return groups;
  } catch (error) {
    musicBrainzSearchWarning = error?.message || "MusicBrainzへの接続に失敗しました。";
    console.warn("MusicBrainz combined search failed:", error);
    return [];
  }
}

function releaseGroupMatchesAlbumTitle(rg, query) {
  const q = normalizeMatchText(query);
  if (!q) return false;
  const titles = [rg?._mrsPreferredTitle, rg?.title, ...(Array.isArray(rg?.aliases) ? rg.aliases.map((alias) => alias?.name) : [])]
    .filter(Boolean).map(normalizeMatchText);
  return titles.some((title) => title === q || title.includes(q) || q.includes(title));
}

// 日本語検索ではMusicBrainzの日本語別名を優先して表示する。
// localeだけに依存せず、実際に日本語文字を含む別名も拾う。
function getPreferredJapaneseTitle(rg, fallback = "") {
  if (hasJapaneseText(rg?._mrsPreferredTitle)) return rg._mrsPreferredTitle;
  const aliases = Array.isArray(rg?.aliases) ? rg.aliases.filter((alias) => alias?.name) : [];
  const japaneseAliases = aliases.filter((alias) =>
    alias.locale === "ja" || hasJapaneseText(alias.name)
  );
  japaneseAliases.sort((a, b) => {
    const aHasJapanese = hasJapaneseText(a.name) ? 1 : 0;
    const bHasJapanese = hasJapaneseText(b.name) ? 1 : 0;
    if (aHasJapanese !== bHasJapanese) return bHasJapanese - aHasJapanese;
    const aLocale = a.locale === "ja" ? 1 : 0;
    const bLocale = b.locale === "ja" ? 1 : 0;
    if (aLocale !== bLocale) return bLocale - aLocale;
    return Number(Boolean(b.primary)) - Number(Boolean(a.primary));
  });
  return japaneseAliases[0]?.name || rg?.title || fallback || "（タイトル不明）";
}

function mapMusicBrainzGroupToResult(rg) {
  const credits = Array.isArray(rg["artist-credit"]) ? rg["artist-credit"] : [];
  const japaneseCredit = credits.map((credit) => credit?.name || "").find(hasJapaneseText);
  return {
    ...rg,
    id: rg.id,
    musicBrainzId: rg.id,
    title: getPreferredJapaneseTitle(rg),
    "artist-credit": japaneseCredit
      ? [{ name: japaneseCredit, joinphrase: "" }]
      : credits,
    "first-release-date": rg["first-release-date"] || "",
    "primary-type": rg["primary-type"] || "Album",
    "secondary-types": rg["secondary-types"] || []
  };
}

function normalizeMatchText(value) {
  return String(value || "").normalize("NFKC").toLocaleLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");
}

// アーティスト検索は無関係な名前を部分一致で拾わない。
// 日本語の先頭一致と、欧文の完全な単語一致（または5文字以上の単語prefix）のみ許容する。
function artistQueryScore(candidate, query) {
  const q = String(query || "").normalize("NFKC").trim().toLocaleLowerCase();
  const c = String(candidate || "").normalize("NFKC").trim().toLocaleLowerCase();
  const qCompact = normalizeMatchText(q);
  const cCompact = normalizeMatchText(c);
  if (!qCompact || !cCompact) return 0;
  if (qCompact === cCompact) return 3;

  const hasJapanese = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(q);
  if (hasJapanese && cCompact.startsWith(qCompact) && qCompact.length >= 2) return 2;

  const splitNames = (value) => value.split(/\s*(?:&|\+|、|,|;|\/|\||×|\b(?:feat(?:uring)?|ft|with|vs)\b)\s*/iu)
    .map((part) => part.trim()).filter(Boolean);
  const queryTokens = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const nameTokens = splitNames(c).flatMap((part) => part.split(/[^\p{L}\p{N}]+/u)).filter(Boolean);
  const tokenCompact = nameTokens.map(normalizeMatchText);
  if (queryTokens.length > 1) {
    const normalizedQueryTokens = queryTokens.map(normalizeMatchText);
    if (normalizedQueryTokens.every((token) => tokenCompact.includes(token))) return 2;
  } else {
    const token = qCompact;
    if (tokenCompact.includes(token)) return 2;
    if (/^[a-z0-9]+$/i.test(q) && token.length >= 5 && tokenCompact.some((name) => name.startsWith(token))) return 1;
  }
  return 0;
}

function musicBrainzGroupMatchesArtistQuery(group, query) {
  const credits = Array.isArray(group?.["artist-credit"]) ? group["artist-credit"] : [];
  const names = credits.flatMap((credit) => [credit?.name, credit?.artist?.name]).filter(Boolean);
  const fullCredit = credits.map((credit) => `${credit?.name || ""}${credit?.joinphrase || ""}`).join("");
  return [fullCredit, ...names].some((name) => artistQueryScore(name, query) > 0);
}

function normalizeReleaseTitle(value) {
  return normalizeMatchText(value)
    .replace(/(deluxeedition|deluxeversion|expandededition|expandedversion|remastered|remaster|anniversaryedition|specialedition|limitededition|bonusedition|edition|version|通常盤|初回限定盤|限定盤|デラックス盤|デラックスエディション|リマスター版)$/u, "");
}

function getMusicBrainzArtistNames(rg) {
  const credits = Array.isArray(rg["artist-credit"]) ? rg["artist-credit"] : [];
  return credits.flatMap((ac) => [ac?.name, ac?.artist?.name]).filter(Boolean).map(normalizeMatchText);
}

function matchMusicBrainzRelease(appleResult, musicBrainzGroups, preferredQueryTitle = "") {
  const title = normalizeMatchText(appleResult.collectionName);
  const baseTitle = normalizeReleaseTitle(appleResult.collectionName);
  const artist = normalizeMatchText(appleResult.artistName);
  if (!title || !artist) return null;

  let best = null;
  let bestScore = 0;
  for (const rg of musicBrainzGroups) {
    const mbTitles = [rg._mrsPreferredTitle, rg.title, ...(Array.isArray(rg.aliases) ? rg.aliases.map((alias) => alias?.name) : [])]
      .filter(Boolean).map((value) => ({ exact: normalizeMatchText(value), base: normalizeReleaseTitle(value) }));
    const artistNames = getMusicBrainzArtistNames(rg);

    // MusicBrainzの別名も照合し、日本語題・英語題が同じRelease Groupへ結び付くようにする。
    // 曖昧な部分一致では統合せず、別名を含む完全一致を基本とする。
    let titleScore = 0;
    if (mbTitles.some((candidate) => candidate.exact === title)) titleScore = 4;
    else if (baseTitle && mbTitles.some((candidate) => candidate.base === baseTitle)) titleScore = 3;
    else if (preferredQueryTitle && mbTitles.some((candidate) => candidate.exact === normalizeMatchText(preferredQueryTitle))) titleScore = 3;
    if (!titleScore) continue;

    // アーティストはクレジット全体の完全一致に加え、複数名義・表記差を許容。
    let artistScore = 0;
    if (artistNames.includes(artist)) artistScore = 4;
    if (!artistScore) continue;

    const score = titleScore + artistScore;
    if (score > bestScore) {
      best = rg;
      bestScore = score;
    }
  }
  return best;
}

async function fetchMusicBrainzMatchesForAppleResults(appleResults) {
  const targets = appleResults.slice(0, 24).filter((item) => item.collectionName && item.artistName);
  if (!targets.length) return [];
  const clauses = targets.map((item) =>
    `(releasegroup:"${escapeMusicBrainzQuery(item.collectionName)}" AND artist:"${escapeMusicBrainzQuery(item.artistName)}")`
  );
  try {
    const url = `https://musicbrainz.org/ws/2/release-group/?query=${encodeURIComponent(clauses.join(" OR "))}&fmt=json&limit=100`;
    const data = await fetchMusicBrainzJson(url);
    return data["release-groups"] || [];
  } catch (error) {
    musicBrainzSearchWarning = error?.message || "MusicBrainzへの接続に失敗しました。";
    console.warn("MusicBrainz Apple-result matching failed:", error);
    return [];
  }
}

function getReleaseTypeLabel(rg) {
  const primary = rg["primary-type"] || "Album";
  const secondary = Array.isArray(rg["secondary-types"]) ? rg["secondary-types"] : [];
  if (secondary.length > 0) return `${primary} (${secondary[0]})`;
  return primary;
}

function getReleaseTypeCategory(rg) {
  const primary = (rg["primary-type"] || "ALBUM").toUpperCase();
  if (primary === "ALBUM") return "ALBUM";
  if (primary === "EP") return "EP";
  if (primary === "SINGLE") return "SINGLE";
  return "OTHER";
}

function isAlreadyInCurrentShelf(rgId, title, artist) {
  return currentItems.some((item) => {
    if (rgId && item.releaseGroupId === rgId) return true;
    return (
      item.title.trim().toLowerCase() === title.trim().toLowerCase() &&
      item.artist.trim().toLowerCase() === artist.trim().toLowerCase()
    );
  });
}

function hasJapaneseText(value) {
  return /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(String(value || ""));
}

// 同一MusicBrainz Release Groupは国・言語違いのAppleカタログ結果を1件にまとめる。
// IDがない結果は、タイトルとアーティストが正規化後に完全一致する場合だけ統合する。
function collapseDuplicateSearchResults(groups) {
  const byKey = new Map();
  for (const group of groups) {
    const artist = (group["artist-credit"] || []).map((credit) => credit?.name || "").join("");
    const key = group.musicBrainzId
      ? `mb:${group.musicBrainzId}`
      : `exact:${normalizeMatchText(artist)}::${normalizeMatchText(group.title)}`;
    const current = byKey.get(key);
    if (!current) {
      byKey.set(key, group);
      continue;
    }
    const currentJapanese = hasJapaneseText(current.title);
    const candidateJapanese = hasJapaneseText(group.title);
    if ((!currentJapanese && candidateJapanese) ||
        (currentJapanese === candidateJapanese &&
          String(group["first-release-date"] || "9999") < String(current["first-release-date"] || "9999"))) {
      byKey.set(key, group);
    }
  }
  return [...byKey.values()];
}

async function startNewSearch() {
  const q = searchInput.value.trim();
  if (!q) return;

  lastQuery = q;
  lastSearchMode = searchModeSelect.value;
  const requestId = ++searchRequestId;
  fetchedGroups = [];
  selectedTypeFilter = "ALL";
  selectedSortOrder = "relevance";
  selectedArtist = null;
  artistCandidates = [];
  artistReleaseCount = 0;
  artistReleaseOffset = 0;
  searchSortSelect.value = "relevance";
  searchResults.innerHTML = "";
  filterBar.classList.add("hidden");
  await fetchSearchPage(requestId);
}

function artistMetaText(artist) {
  const parts = [];
  if (artist.type) parts.push(artist.type === "Person" ? "個人" : artist.type === "Group" ? "グループ" : artist.type);
  if (artist.area?.name) parts.push(artist.area.name);
  else if (artist.country) parts.push(artist.country);
  if (artist["life-span"]?.begin) parts.push(String(artist["life-span"].begin).slice(0, 4));
  return parts.join(" / ");
}

function renderArtistCandidates() {
  searchResults.innerHTML = "";
  const intro = document.createElement("p");
  intro.className = "artist-search-intro";
  intro.textContent = "アーティストを選択すると、その人・グループの作品一覧を表示します。";
  searchResults.appendChild(intro);

  if (!artistCandidates.length) return;
  artistCandidates.forEach((artist) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "artist-candidate-card";
    const name = document.createElement("strong");
    name.textContent = artist.name || "名称不明";
    const detail = document.createElement("span");
    detail.textContent = [artist.disambiguation, artistMetaText(artist)].filter(Boolean).join(" · ") || "追加情報なし";
    button.append(name, detail);
    button.addEventListener("click", () => selectArtist(artist));
    searchResults.appendChild(button);
  });
}

async function selectArtist(artist) {
  selectedArtist = artist;
  fetchedGroups = [];
  artistReleaseCount = 0;
  artistReleaseOffset = 0;
  const requestId = ++searchRequestId;
  searchResults.innerHTML = "";
  filterBar.classList.add("hidden");
  statusText.textContent = `${artist.name} の作品を取得しています...`;
  await fetchArtistReleasePage(requestId, 0, true);
}

async function fetchArtistReleasePage(requestId, offset = 0, replace = false) {
  if (!selectedArtist?.id) return;
  artistReleaseLoading = true;
  try {
    const page = await fetchMusicBrainzArtistReleaseGroups(selectedArtist.id, offset);
    if (requestId !== searchRequestId) return;
    const mapped = page.groups.map(mapMusicBrainzGroupToResult);
    if (replace) fetchedGroups = mapped;
    else fetchedGroups = collapseDuplicateSearchResults([...fetchedGroups, ...mapped]);
    artistReleaseCount = page.count || (offset + page.groups.length);
    artistReleaseOffset = offset + page.groups.length;
    selectedTypeFilter = "ALL";
    renderFilterButtons();
    renderSearchResults();
    statusText.textContent = `${selectedArtist.name}：${fetchedGroups.length}作品を表示中${artistReleaseCount > artistReleaseOffset ? `（全${artistReleaseCount}作品）` : ""}`;
  } catch (error) {
    if (requestId !== searchRequestId) return;
    console.error("Artist discography fetch failed:", error);
    statusText.textContent = `作品一覧を取得できませんでした。${error?.message || "時間をおいて再試行してください。"}`;
  } finally {
    artistReleaseLoading = false;
  }
}

async function loadMoreArtistReleases(button) {
  if (artistReleaseLoading || !selectedArtist || artistReleaseOffset >= artistReleaseCount) return;
  const requestId = searchRequestId;
  button.disabled = true;
  button.textContent = "読み込み中...";
  await fetchArtistReleasePage(requestId, artistReleaseOffset, false);
}

async function fetchSearchPage(requestId = searchRequestId) {
  if (!lastQuery) return;
  statusText.textContent = "検索中...";
  musicBrainzSearchWarning = "";

  try {
    // アーティストモードは必ずアーティスト候補を先に表示し、選択後にMBIDで作品を取得する。
    if (lastSearchMode === "artist") {
      artistCandidates = await fetchMusicBrainzArtists(lastQuery);
      if (requestId !== searchRequestId) return;
      renderArtistCandidates();
      statusText.textContent = artistCandidates.length
        ? `${artistCandidates.length}件のアーティスト候補が見つかりました。該当するアーティストを選択してください。`
        : (musicBrainzSearchWarning ? `検索に失敗しました。${musicBrainzSearchWarning}` : "アーティストが見つかりませんでした。");
      return;
    }

    let appleResults = [];
    let mbGroups = [];
    try {
      const appleData = await requestAppleAlbumSearch(lastQuery, lastSearchMode);
      if (requestId !== searchRequestId) return;
      appleResults = (appleData.results || []).filter((item) => item.collectionName && item.artistName);
    } catch (error) {
      console.warn("Primary Apple search failed:", error);
    }

    if (lastSearchMode === "title") {
      mbGroups = await fetchMusicBrainzMatches(lastQuery, "title");
    } else {
      const candidates = splitArtistAlbumQuery(lastQuery);
      if (candidates.length) {
        const titleSearches = await Promise.all(candidates.map(async ({ artist, title }) => {
          try {
            const data = await requestAppleAlbumSearch(title, "title", "albumTerm");
            return (data.results || []).filter((item) => item.collectionName && item.artistName && artistQueryScore(item.artistName, artist) > 0);
          } catch (error) {
            console.warn("Split Apple album search failed:", error);
            return [];
          }
        }));
        appleResults.push(...titleSearches.flat());
        mbGroups = await fetchMusicBrainzCombinedMatches(lastQuery);
      } else {
        mbGroups = await fetchMusicBrainzMatches(lastQuery, "all");
      }
    }
    if (requestId !== searchRequestId) return;

    const initialMatches = appleResults.reduce((count, item) => count + (matchMusicBrainzRelease(item, mbGroups) ? 1 : 0), 0);
    if (appleResults.length && initialMatches < Math.min(appleResults.length, 8)) {
      const targetedGroups = await fetchMusicBrainzMatchesForAppleResults(appleResults);
      if (requestId !== searchRequestId) return;
      const seen = new Set(mbGroups.map((rg) => rg.id));
      mbGroups = mbGroups.concat(targetedGroups.filter((rg) => !seen.has(rg.id)));
    }

    const queryCandidates = lastSearchMode === "all" ? splitArtistAlbumQuery(lastQuery) : [];
    const titleQueryGroups = lastSearchMode === "title"
      ? mbGroups.filter((rg) => releaseGroupMatchesAlbumTitle(rg, lastQuery)) : [];
    const mappedAppleResults = appleResults.map((item) => {
      const matchedCandidate = queryCandidates.find(({ artist, title }) =>
        artistQueryScore(item.artistName, artist) > 0 && mbGroups.some((rg) => musicBrainzGroupMatchesArtistQuery(rg, artist) && releaseGroupMatchesAlbumTitle(rg, title))
      );
      const uniqueTitleMatch = titleQueryGroups.length === 1 ? titleQueryGroups[0] : null;
      const mb = matchMusicBrainzRelease(item, mbGroups, matchedCandidate?.title || (lastSearchMode === "title" ? lastQuery : "")) ||
        (matchedCandidate ? mbGroups.find((rg) => musicBrainzGroupMatchesArtistQuery(rg, matchedCandidate.artist) && releaseGroupMatchesAlbumTitle(rg, matchedCandidate.title)) : null) || uniqueTitleMatch;
      const localizedArtist = mb?.["artist-credit"]?.map((credit) => credit?.name || "").find(hasJapaneseText);
      return {
        id: mb?.id || `apple-${item.collectionId || item.trackId || normalizeMatchText(item.collectionName + item.artistName)}`,
        musicBrainzId: mb?.id || null,
        title: mb ? getPreferredJapaneseTitle(mb, item.collectionName) : item.collectionName,
        "artist-credit": [{ name: localizedArtist || item.artistName, joinphrase: "" }],
        "first-release-date": item.releaseDate ? item.releaseDate.slice(0, 10) : "",
        "primary-type": mb?.["primary-type"] || "Album",
        "secondary-types": mb?.["secondary-types"] || [],
        appleCollectionId: item.collectionId || null
      };
    });

    let directMbResults = [];
    if (lastSearchMode === "all" && queryCandidates.length) {
      directMbResults = mbGroups.filter((rg) => queryCandidates.some(({ artist, title }) => musicBrainzGroupMatchesArtistQuery(rg, artist) && releaseGroupMatchesAlbumTitle(rg, title))).map(mapMusicBrainzGroupToResult);
    } else if (lastSearchMode === "title") {
      directMbResults = titleQueryGroups.map(mapMusicBrainzGroupToResult);
    } else if (lastSearchMode === "all") {
      directMbResults = mbGroups.filter((rg) => releaseGroupMatchesAlbumTitle(rg, lastQuery)).map(mapMusicBrainzGroupToResult);
    }

    const combined = [...mappedAppleResults, ...directMbResults];
    const byId = new Map();
    for (const item of combined) {
      const key = item.musicBrainzId ? `mb:${item.musicBrainzId}` : `apple:${item.id}`;
      if (!byId.has(key)) byId.set(key, item);
    }
    fetchedGroups = collapseDuplicateSearchResults([...byId.values()]);

    if (requestId !== searchRequestId) return;
    if (!fetchedGroups.length) {
      filterBar.classList.add("hidden");
      searchResults.innerHTML = "";
      statusText.textContent = musicBrainzSearchWarning
        ? `見つかりませんでした。MusicBrainz: ${musicBrainzSearchWarning}`
        : "見つかりませんでした。検索語を変えてお試しください。";
      return;
    }
    renderFilterButtons();
    renderSearchResults();
    statusText.textContent = `${fetchedGroups.length}件を表示中。`;
  } catch (err) {
    if (requestId !== searchRequestId) return;
    console.error("Search failed:", err);
    statusText.textContent = `検索中にエラーが発生しました。${err?.message || "時間をおいて再試行してください。"}`;
  }
}

function renderFilterButtons() {
  if (fetchedGroups.length === 0) {
    filterBar.classList.add("hidden");
    return;
  }
  filterBar.classList.remove("hidden");

  const counts = { ALL: fetchedGroups.length, ALBUM: 0, EP: 0, SINGLE: 0, OTHER: 0 };
  fetchedGroups.forEach((rg) => {
    const cat = getReleaseTypeCategory(rg);
    counts[cat] = (counts[cat] || 0) + 1;
  });

  const filters = [
    { key: "ALL", label: `すべて (${counts.ALL})` },
    { key: "ALBUM", label: `Album (${counts.ALBUM})` },
    { key: "EP", label: `EP (${counts.EP})` },
    { key: "SINGLE", label: `Single (${counts.SINGLE})` },
    { key: "OTHER", label: `その他 (${counts.OTHER})` }
  ];

  typeFilterButtons.innerHTML = "";
  filters.forEach((f) => {
    if (f.key !== "ALL" && counts[f.key] === 0) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip" + (selectedTypeFilter === f.key ? " active" : "");
    btn.textContent = f.label;
    btn.addEventListener("click", () => {
      selectedTypeFilter = f.key;
      renderFilterButtons();
      renderSearchResults();
    });
    typeFilterButtons.appendChild(btn);
  });
}

function getSortedGroups(list) {
  const arr = [...list];
  if (selectedSortOrder === "year_desc") {
    arr.sort((a, b) => (b["first-release-date"] || "").localeCompare(a["first-release-date"] || ""));
  } else if (selectedSortOrder === "year_asc") {
    arr.sort((a, b) => {
      const da = a["first-release-date"] || "9999";
      const db = b["first-release-date"] || "9999";
      return da.localeCompare(db);
    });
  } else if (selectedSortOrder === "title_asc") {
    arr.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "ja"));
  }
  return arr;
}

async function openCoverPicker(rg, title, artist, previewImage) {
  coverPickerModal.classList.remove("hidden");
  coverPickerGrid.innerHTML = "";
  coverPickerStatus.textContent = "画像候補を取得しています...";
  const id = rg.musicBrainzId || rg.id;
  if (!id || String(id).startsWith("apple-")) {
    coverPickerStatus.textContent = "この作品はMusicBrainzと照合できていないため、候補画像を取得できません。手動・画像登録をご利用ください。";
    return;
  }
  try {
    const res = await fetch(`https://coverartarchive.org/release-group/${encodeURIComponent(id)}`, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("not found");
    const data = await res.json();
    const images = (data.images || []).filter((im) => im.front || im.types?.includes("Front"));
    if (!images.length) {
      coverPickerStatus.textContent = "Cover Art Archiveに画像候補がありません。";
      return;
    }
    coverPickerStatus.textContent = `${images.length}件の候補が見つかりました。画像を選択すると、棚に登録済みの作品のジャケットも更新します。`;
    images.forEach((im, index) => {
      const imageUrl = sanitizeHttpUrl(im.thumbnails?.large || im.thumbnails?.small || im.image);
      if (!imageUrl) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cover-candidate";
      const image = document.createElement("img");
      image.src = imageUrl; image.alt = `${title} ジャケット候補 ${index + 1}`;
      const caption = document.createElement("span");
      caption.textContent = `候補 ${index + 1}${im.comment ? `：${im.comment}` : ""}`;
      button.append(image, caption);
      button.addEventListener("click", async () => {
        const matching = await dbGetItemsByShelf(activeShelfId);
        const item = matching.find((it) => (it.releaseGroupId && it.releaseGroupId === id) || (it.title === title && it.artist === artist));
        if (item) {
          item.coverUrl = sanitizeHttpUrl(imageUrl);
          item.imageBlob = null;
          await dbPut(STORE_ITEMS, item);
          await loadAndRenderShelf();
        }
        // 検索結果の一時選択も保持し、以後の追加に反映
        rg.selectedCoverUrl = imageUrl;
        renderSearchResults();
        coverPickerModal.classList.add("hidden");
        statusText.textContent = item ? `「${title}」のジャケットを更新しました。` : `「${title}」の候補画像を選択しました。次回追加時に使用します。`;
      });
      coverPickerGrid.appendChild(button);
    });
  } catch {
    coverPickerStatus.textContent = "画像候補を取得できませんでした。時間をおいて再試行してください。";
  }
}
closeCoverPickerBackdrop.addEventListener("click", () => coverPickerModal.classList.add("hidden"));
closeCoverPickerBtn.addEventListener("click", () => coverPickerModal.classList.add("hidden"));

function renderSearchResults() {
  searchResults.innerHTML = "";
  if (selectedArtist) {
    const heading = document.createElement("div");
    heading.className = "selected-artist-heading";
    const label = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = selectedArtist.name || "選択したアーティスト";
    const detail = document.createElement("span");
    detail.textContent = [selectedArtist.disambiguation, artistMetaText(selectedArtist)].filter(Boolean).join(" · ");
    label.append(name, detail);
    const back = document.createElement("button");
    back.type = "button";
    back.className = "btn-ghost btn-small";
    back.textContent = "アーティストを選び直す";
    back.addEventListener("click", () => {
      selectedArtist = null;
      fetchedGroups = [];
      artistReleaseOffset = 0;
      artistReleaseCount = 0;
      renderArtistCandidates();
      filterBar.classList.add("hidden");
      statusText.textContent = `${artistCandidates.length}件のアーティスト候補から選択してください。`;
    });
    heading.append(label, back);
    searchResults.appendChild(heading);
  }
  if (fetchedGroups.length === 0) return;

  const filtered = fetchedGroups.filter((rg) => {
    if (selectedTypeFilter === "ALL") return true;
    return getReleaseTypeCategory(rg) === selectedTypeFilter;
  });

  const sorted = getSortedGroups(filtered);

  sorted.forEach((rg) => {
    const title = rg.title;
    const artist = (Array.isArray(rg["artist-credit"]) && rg["artist-credit"].length
      ? rg["artist-credit"].map((credit) => typeof credit === "string"
        ? credit
        : `${credit?.name || credit?.artist?.name || ""}${credit?.joinphrase || ""}`).join("").trim()
      : "") || "Unknown Artist";
    const coverUrl = rg.selectedCoverUrl || (rg.musicBrainzId ? `https://coverartarchive.org/release-group/${encodeURIComponent(rg.musicBrainzId)}/front-250` : null);
    const typeLabel = getReleaseTypeLabel(rg);
    const typeCat = getReleaseTypeCategory(rg).toLowerCase();
    const releaseYear = rg["first-release-date"] ? rg["first-release-date"].slice(0, 4) : "";

    const card = document.createElement("div");
    card.className = "result-card";

    let thumbElement;
    if (coverUrl) {
      const thumbImg = document.createElement("img");
      thumbImg.className = "result-thumb";
      thumbImg.src = coverUrl;
      thumbImg.alt = title;
      thumbImg.onerror = () => {
        const fallbackThumb = document.createElement("div");
        fallbackThumb.className = "result-thumb";
        fallbackThumb.textContent = "NO IMAGE";
        thumbImg.replaceWith(fallbackThumb);
      };
      thumbElement = thumbImg;
    } else {
      const fallbackThumb = document.createElement("div");
      fallbackThumb.className = "result-thumb";
      fallbackThumb.textContent = "NO IMAGE";
      thumbElement = fallbackThumb;
    }

    const meta = document.createElement("div");
    meta.className = "result-meta";
    meta.innerHTML = `
      <div class="result-badges">
        <span class="type-badge type-${typeCat}">${escapeHtml(typeLabel)}</span>
        ${releaseYear ? `<span class="year-badge">${escapeHtml(releaseYear)}</span>` : ""}
      </div>
      <div class="result-title" title="${escapeHtml(title)}">${escapeHtml(title)}</div>
      <div class="result-artist" title="${escapeHtml(artist)}">${escapeHtml(artist)}</div>
    `;

    const alreadyAdded = isAlreadyInCurrentShelf(rg.musicBrainzId || null, title, artist);
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "result-add-btn" + (alreadyAdded ? " added" : "");
    addBtn.textContent = alreadyAdded ? "追加済み" : "追加";
    addBtn.disabled = alreadyAdded;

    addBtn.addEventListener("click", async () => {
      if (isAlreadyInCurrentShelf(rg.musicBrainzId || null, title, artist)) return;

      const updatedExisting = currentItems.map((it, idx) => ({
        ...it,
        order: idx + 1
      }));
      const newItem = {
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        shelfId: activeShelfId,
        releaseGroupId: rg.musicBrainzId || null,
        title,
        artist,
        coverUrl: sanitizeHttpUrl(coverUrl),
        customUrl: null,
        aspectRatio: "auto",
        imageBlob: null,
        order: 0,
        createdAt: Date.now()
      };
      try {
        await dbPutMany(STORE_ITEMS, [...updatedExisting, newItem]);
      } catch (err) {
        console.error("Search result add failed:", err);
        alert("ジャケットを保存できませんでした。ブラウザの保存容量を確認してください。");
        return;
      }

      await loadAndRenderShelf();
      renderSearchResults();
      statusText.textContent = `「${title}」を現在の棚に追加しました。`;
    });

    const coverChoiceBtn = document.createElement("button");
    coverChoiceBtn.type = "button";
    coverChoiceBtn.className = "btn-ghost result-cover-choice";
    coverChoiceBtn.textContent = "画像候補";
    coverChoiceBtn.disabled = !(rg.musicBrainzId || rg.id && !String(rg.id).startsWith("apple-"));
    coverChoiceBtn.title = coverChoiceBtn.disabled ? "MusicBrainzと照合できた作品のみ画像候補を取得できます" : "ジャケット画像の候補を選択";
    coverChoiceBtn.addEventListener("click", () => openCoverPicker(rg, title, artist, coverUrl));

    card.appendChild(thumbElement);
    card.appendChild(meta);
    card.appendChild(addBtn);
    card.appendChild(coverChoiceBtn);
    searchResults.appendChild(card);
  });

  if (selectedArtist && artistReleaseOffset < artistReleaseCount) {
    const more = document.createElement("button");
    more.type = "button";
    more.className = "artist-load-more";
    more.textContent = `さらに作品を読み込む（残り ${artistReleaseCount - artistReleaseOffset} 件）`;
    more.addEventListener("click", () => loadMoreArtistReleases(more));
    searchResults.appendChild(more);
  }
}

searchBtn.addEventListener("click", startNewSearch);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") startNewSearch();
});
searchSortSelect.addEventListener("change", () => {
  selectedSortOrder = searchSortSelect.value;
  renderSearchResults();
});

// =========================================
// 手動・新規登録モーダル制御
// =========================================
function openCustomModal() {
  if (customPreviewUrl) URL.revokeObjectURL(customPreviewUrl);
  customPreviewUrl = null;
  customForm.reset();
  customAspectSelect.value = "auto";
  customPreview.textContent = "画像未選択（テキストジャケットになります）";
  customModal.classList.remove("hidden");
}

function closeCustomModal() {
  customModal.classList.add("hidden");
  if (customPreviewUrl) URL.revokeObjectURL(customPreviewUrl);
  customPreviewUrl = null;
}

openCustomModalBtn.addEventListener("click", openCustomModal);
closeCustomBackdrop.addEventListener("click", closeCustomModal);
cancelCustomBtn.addEventListener("click", closeCustomModal);

customImageInput.addEventListener("change", () => {
  const file = customImageInput.files[0];
  if (customPreviewUrl) URL.revokeObjectURL(customPreviewUrl);
  customPreviewUrl = null;
  if (!file) {
    customPreview.textContent = "画像未選択（テキストジャケットになります）";
    return;
  }
  if (file.type && !file.type.startsWith("image/")) {
    customPreview.textContent = "画像ファイルを選択してください。";
    customImageInput.value = "";
    return;
  }
  customPreviewUrl = URL.createObjectURL(file);
  const previewImage = document.createElement("img");
  previewImage.src = customPreviewUrl;
  previewImage.alt = "プレビュー";
  customPreview.replaceChildren(previewImage);
});

customForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = customTitleInput.value.trim();
  const artist = customArtistInput.value.trim();
  if (!title || !artist) return;

  const rawUrl = customUrlInput.value.trim();
  const validCustomUrl = sanitizeHttpUrl(rawUrl);
  if (rawUrl && !validCustomUrl) {
    alert("リンク先URLは http:// または https:// で始まるURLを指定してください。");
    return;
  }

  if (isAlreadyInCurrentShelf(null, title, artist)) {
    if (!confirm(`同じタイトル・アーティストの「${title}」が既にこの棚にあります。それでも追加しますか？`)) {
      return;
    }
  }

  const file = customImageInput.files[0] || null;
  const aspectRatio = sanitizeAspectRatio(customAspectSelect.value);
  const detectedAspect = file ? await detectImageAspectFromFile(file) : "1/1";

  const updatedExisting = currentItems.map((it, idx) => ({
    ...it,
    order: idx + 1
  }));
  const newItem = {
    id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    shelfId: activeShelfId,
    releaseGroupId: null,
    title,
    artist,
    coverUrl: null,
    customUrl: validCustomUrl,
    aspectRatio,
    detectedAspect,
    imageBlob: file,
    order: 0,
    createdAt: Date.now()
  };
  try {
    await dbPutMany(STORE_ITEMS, [...updatedExisting, newItem]);
  } catch (err) {
    console.error("Manual item add failed:", err);
    alert("ジャケットを保存できませんでした。画像サイズを小さくするか、保存容量を確認してください。");
    return;
  }

  closeCustomModal();
  await loadAndRenderShelf();
  statusText.textContent = `「${title}」を手動で棚に追加しました。`;
});

// =========================================
// 既存アイテム編集・画像追加・カスタムURL・棚移動モーダル制御
// =========================================
function openEditModal(item) {
  if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
  editPreviewUrl = null;
  editForm.reset();
  clearLocalImageFlag = false;
  editItemIdInput.value = item.id;
  editTitleInput.value = item.title;
  editArtistInput.value = item.artist;
  editCustomUrlInput.value = item.customUrl || "";
  editAspectSelect.value = sanitizeAspectRatio(item.aspectRatio);

  if (shelves.length > 1) {
    editShelfGroup.classList.remove("hidden");
    editShelfSelect.innerHTML = "";
    shelves.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.name;
      if (s.id === item.shelfId) opt.selected = true;
      editShelfSelect.appendChild(opt);
    });
  } else {
    editShelfGroup.classList.add("hidden");
  }

  if (item.imageBlob instanceof Blob) {
    editPreviewUrl = URL.createObjectURL(item.imageBlob);
    const previewImage = document.createElement("img");
    previewImage.src = editPreviewUrl;
    previewImage.alt = "現在の画像";
    editPreview.replaceChildren(previewImage);
    clearEditImageBtn.classList.remove("hidden");
  } else if (sanitizeHttpUrl(item.coverUrl)) {
    const previewImage = document.createElement("img");
    previewImage.src = sanitizeHttpUrl(item.coverUrl);
    previewImage.alt = "現在の画像";
    previewImage.onerror = () => { editPreview.textContent = "現在画像なし（NO IMAGE）"; };
    editPreview.replaceChildren(previewImage);
    clearEditImageBtn.classList.add("hidden");
  } else {
    editPreview.textContent = "現在画像なし（画像ファイルを選択するとジャケットを設定できます）";
    clearEditImageBtn.classList.add("hidden");
  }

  editModal.classList.remove("hidden");
}

function closeEditModal() {
  editModal.classList.add("hidden");
  if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
  editPreviewUrl = null;
}

closeEditBackdrop.addEventListener("click", closeEditModal);
cancelEditBtn.addEventListener("click", closeEditModal);

editImageInput.addEventListener("change", () => {
  const file = editImageInput.files[0];
  if (!file) return;
  if (file.type && !file.type.startsWith("image/")) {
    editImageInput.value = "";
    alert("画像ファイルを選択してください。");
    return;
  }
  clearLocalImageFlag = false;
  if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
  editPreviewUrl = URL.createObjectURL(file);
  const previewImage = document.createElement("img");
  previewImage.src = editPreviewUrl;
  previewImage.alt = "新しい画像プレビュー";
  editPreview.replaceChildren(previewImage);
  clearEditImageBtn.classList.remove("hidden");
});

clearEditImageBtn.addEventListener("click", () => {
  editImageInput.value = "";
  clearLocalImageFlag = true;
  editPreview.textContent = "ローカル画像を削除予定です（保存すると削除されます）";
  clearEditImageBtn.classList.add("hidden");
});

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const itemId = editItemIdInput.value;
  const targetItem = await dbGet(STORE_ITEMS, itemId);
  if (!targetItem) return;

  const newTitle = editTitleInput.value.trim();
  const newArtist = editArtistInput.value.trim();
  if (!newTitle || !newArtist) return;

  const rawUrl = editCustomUrlInput.value.trim();
  const validCustomUrl = sanitizeHttpUrl(rawUrl);
  if (rawUrl && !validCustomUrl) {
    alert("リンク先URLは http:// または https:// で始まるURLを指定してください。");
    return;
  }

  const targetShelfId = shelves.length > 1 ? editShelfSelect.value : targetItem.shelfId;
  const isMovingShelf = targetShelfId !== targetItem.shelfId;

  if (isMovingShelf) {
    const destItems = await dbGetItemsByShelf(targetShelfId);
    const dup = destItems.some((it) => {
      if (targetItem.releaseGroupId && it.releaseGroupId === targetItem.releaseGroupId) return true;
      return (
        it.title.trim().toLowerCase() === newTitle.toLowerCase() &&
        it.artist.trim().toLowerCase() === newArtist.toLowerCase()
      );
    });
    if (dup) {
      alert("移動先の棚に既に同じ作品が登録されています。");
      return;
    }
    targetItem.order = destItems.length;
  }

  targetItem.title = newTitle;
  targetItem.artist = newArtist;
  targetItem.customUrl = validCustomUrl;
  targetItem.aspectRatio = sanitizeAspectRatio(editAspectSelect.value);
  targetItem.shelfId = targetShelfId;

  const newFile = editImageInput.files[0];
  if (newFile) {
    targetItem.imageBlob = newFile;
    targetItem.detectedAspect = await detectImageAspectFromFile(newFile);
  } else if (clearLocalImageFlag) {
    targetItem.imageBlob = null;
    targetItem.detectedAspect = "1/1";
  }

  try {
    await dbPut(STORE_ITEMS, targetItem);
  } catch (err) {
    console.error("Item update failed:", err);
    alert("変更を保存できませんでした。データは更新されていません。");
    return;
  }
  closeEditModal();
  await loadAndRenderShelf();
  renderSearchResults();

  if (isMovingShelf) {
    const destShelf = shelves.find((s) => s.id === targetShelfId);
    statusText.textContent = `「${newTitle}」を棚「${destShelf ? destShelf.name : ""}」へ移動しました。`;
  } else {
    statusText.textContent = `「${newTitle}」を更新しました。`;
  }
});

// =========================================
// 再生先サブスク追加・管理モーダル制御
// =========================================
function openServiceModal() {
  addServiceForm.reset();
  renderCustomServiceList();
  serviceModal.classList.remove("hidden");
}

function closeServiceModal() {
  serviceModal.classList.add("hidden");
}

openServiceModalBtn.addEventListener("click", openServiceModal);
spOpenServiceModalBtn.addEventListener("click", () => {
  closeSpMenuModal();
  openServiceModal();
});
closeServiceBackdrop.addEventListener("click", closeServiceModal);
closeServiceBtn.addEventListener("click", closeServiceModal);

addServiceForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = newServiceNameInput.value.trim();
  const template = newServiceTemplateInput.value.trim();
  const testUrl = template.replaceAll("{query}", "test");
  if (!name || !sanitizeHttpUrl(testUrl)) {
    alert("有効な http:// または https:// の検索URLテンプレートを入力してください。");
    return;
  }

  const newService = {
    id: makeBackupId("custom-srv"),
    name,
    template
  };
  customServices.push(newService);
  saveCustomServices();
  renderServiceSelect();
  serviceSelect.value = newService.id;
  spServiceSelect.value = newService.id;
  safeStorageSet(STORAGE_KEY_SERVICE, newService.id);
  renderCustomServiceList();
  addServiceForm.reset();
});

// =========================================
// データ書き出し・読み込み・ローカルDB削除モーダル制御
// =========================================
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl) {
  if (!isSafeImageDataUrl(dataUrl)) {
    throw new Error("バックアップ内に無効な画像データがあります。");
  }
  const response = await fetch(dataUrl.replace(/\s/g, ""));
  if (!response.ok) throw new Error("画像データを読み込めません。");
  const blob = await response.blob();
  if (!blob.type.startsWith("image/") || blob.size === 0) {
    throw new Error("画像データの形式が正しくありません。");
  }
  // MIMEとBase64の形だけでなく、実際にブラウザが画像として展開できるか検証する。
  let verified = false;
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(blob);
      bitmap.close?.();
      verified = true;
    } catch {
      // HEIC/SVG等、一部形式ではImage要素の方が互換性が高い場合がある。
    }
  }
  if (!verified) {
    const objectUrl = URL.createObjectURL(blob);
    try {
      await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = () => reject(new Error("画像データを展開できません。"));
        image.src = objectUrl;
      });
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }
  return blob;
}

function makeBackupId(prefix, index = 0) {
  const random = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${random}`;
}

function normalizeBackupShelf(rawShelf, index, usedIds) {
  if (!rawShelf || typeof rawShelf !== "object" || Array.isArray(rawShelf)) {
    throw new Error(`棚データ（${index + 1}件目）の形式が正しくありません。`);
  }
  const oldId = typeof rawShelf.id === "string" ? rawShelf.id : "";
  let id = oldId.trim() || makeBackupId("shelf", index);
  if (usedIds.has(id)) throw new Error("バックアップ内に重複した棚IDがあります。");
  usedIds.add(id);

  const wallpaperDataUrl = typeof rawShelf.wallpaperDataUrl === "string" && rawShelf.wallpaperDataUrl
    ? rawShelf.wallpaperDataUrl.replace(/\s/g, "")
    : null;
  if (wallpaperDataUrl) {
    // 形式だけでなくData URLとしてデコード可能かも事前に確認する。
    // ここで失敗してもDBには一切触れていない。
    // 呼び出し元で非同期検証するため、文字列はここでは保持する。
    if (!isSafeImageDataUrl(wallpaperDataUrl)) {
      throw new Error(`棚「${String(rawShelf.name || index + 1)}」の壁紙データが壊れています。`);
    }
  }

  return {
    oldId,
    record: {
      id,
      name: String(rawShelf.name || `棚 ${index + 1}`).trim().slice(0, 100) || `棚 ${index + 1}`,
      createdAt: Number.isFinite(Number(rawShelf.createdAt)) ? Number(rawShelf.createdAt) : Date.now() + index,
      order: Number.isFinite(Number(rawShelf.order)) ? Number(rawShelf.order) : index,
      wallpaperDataUrl,
      wallpaperMode: rawShelf.wallpaperMode === "repeat" ? "repeat" : "fit"
    }
  };
}

async function normalizeBackupItems(rawItems, shelfIdMap, fallbackShelfId) {
  const usedIds = new Set();
  const normalized = [];
  for (let index = 0; index < rawItems.length; index++) {
    const rawItem = rawItems[index];
    if (!rawItem || typeof rawItem !== "object" || Array.isArray(rawItem)) {
      throw new Error(`ジャケットデータ（${index + 1}件目）の形式が正しくありません。`);
    }
    const oldId = typeof rawItem.id === "string" ? rawItem.id.trim() : "";
    let id = oldId || makeBackupId("item", index);
    if (usedIds.has(id)) throw new Error("バックアップ内に重複したジャケットIDがあります。");
    usedIds.add(id);

    let imageBlob = null;
    if (rawItem.imageDataUrl) imageBlob = await dataUrlToBlob(rawItem.imageDataUrl);
    const shelfId = shelfIdMap.get(rawItem.shelfId) || fallbackShelfId;
    if (!shelfId) throw new Error("ジャケットの保存先となる棚がありません。");

    normalized.push({
      id,
      shelfId,
      releaseGroupId: typeof rawItem.releaseGroupId === "string" ? rawItem.releaseGroupId : null,
      title: String(rawItem.title || "Untitled").trim().slice(0, 500) || "Untitled",
      artist: String(rawItem.artist || "Unknown Artist").trim().slice(0, 500) || "Unknown Artist",
      coverUrl: sanitizeHttpUrl(rawItem.coverUrl),
      customUrl: sanitizeHttpUrl(rawItem.customUrl),
      aspectRatio: sanitizeAspectRatio(rawItem.aspectRatio),
      detectedAspect: sanitizeAspectRatio(rawItem.detectedAspect),
      imageBlob,
      order: Number.isFinite(Number(rawItem.order)) ? Number(rawItem.order) : index,
      createdAt: Number.isFinite(Number(rawItem.createdAt)) ? Number(rawItem.createdAt) : Date.now() + index
    });
  }
  return normalized;
}

function normalizeImportedServices(rawServices) {
  if (!Array.isArray(rawServices)) return [];
  return rawServices.filter((service) => {
    if (!service || typeof service !== "object") return false;
    const name = String(service.name || "").trim();
    const template = String(service.template || "").trim();
    return Boolean(name && sanitizeHttpUrl(template.replaceAll("{query}", "test")));
  }).map((service, index) => ({
    id: String(service.id || makeBackupId("custom-srv", index)),
    name: String(service.name).trim().slice(0, 60),
    template: String(service.template).trim()
  }));
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

async function refreshBackupStats() {
  const allShelves = await dbGetAll(STORE_SHELVES);
  const allItems = await dbGetAll(STORE_ITEMS);
  let customImgCount = 0;
  let customImgBytes = 0;

  allItems.forEach((it) => {
    if (it.imageBlob instanceof Blob) {
      customImgCount += 1;
      customImgBytes += it.imageBlob.size || 0;
    }
  });

  backupStats.textContent =
    `棚: ${allShelves.length}件 / ジャケット: ${allItems.length}件 / 自前画像: ${customImgCount}枚（元サイズ合計 約${formatBytes(customImgBytes)}）`;
}

async function openBackupModal() {
  importJsonInput.value = "";
  importStatus.textContent = "";
  await refreshBackupStats();
  backupModal.classList.remove("hidden");
}

function closeBackupModal() {
  backupModal.classList.add("hidden");
}

openBackupModalBtn.addEventListener("click", openBackupModal);
spOpenBackupModalBtn.addEventListener("click", async () => {
  closeSpMenuModal();
  await openBackupModal();
});
closeBackupBackdrop.addEventListener("click", closeBackupModal);
closeBackupBtn.addEventListener("click", closeBackupModal);

exportJsonBtn.addEventListener("click", async () => {
  exportJsonBtn.disabled = true;
  const prevLabel = exportJsonBtn.textContent;
  exportJsonBtn.textContent = "書き出し中...";

  try {
    const allShelves = await dbGetAll(STORE_SHELVES);
    const allItems = await dbGetAll(STORE_ITEMS);

    let customImgCount = 0;
    const serializedItems = [];

    for (const item of allItems) {
      let imageDataUrl = null;
      if (item.imageBlob instanceof Blob) {
        customImgCount += 1;
        imageDataUrl = await blobToDataUrl(item.imageBlob);
      }
      serializedItems.push({
        id: item.id,
        shelfId: item.shelfId,
        releaseGroupId: item.releaseGroupId || null,
        title: item.title,
        artist: item.artist,
        coverUrl: item.coverUrl || null,
        customUrl: sanitizeHttpUrl(item.customUrl),
        aspectRatio: sanitizeAspectRatio(item.aspectRatio),
        detectedAspect: item.detectedAspect || null,
        imageDataUrl,
        order: typeof item.order === "number" ? item.order : 0,
        createdAt: item.createdAt || Date.now()
      });
    }

    const payload = {
      app: "MyRecordShelf",
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      preferences: {
        theme: safeStorageGet(STORAGE_KEY_THEME) || "system",
        service: safeStorageGet(STORAGE_KEY_SERVICE) || "spotify",
        customServices
      },
      shelves: allShelves,
      items: serializedItems
    };

    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    if (blob.size > 150 * 1024 * 1024) {
      throw new Error("バックアップが150MBを超えています。画像サイズを小さくしてから再度お試しください。");
    }

    if (customImgCount > 0 && blob.size >= 3 * 1024 * 1024) {
      const ok = confirm(
        `自前画像（${customImgCount}枚）が含まれるため、書き出しJSONは約 ${formatBytes(blob.size)} になります。
このままJSONファイルをダウンロードしますか？`
      );
      if (!ok) return;
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `my-record-shelf-${APP_VERSION}-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    importStatus.textContent = `書き出しが完了しました（ファイルサイズ: ${formatBytes(blob.size)}）。`;
  } catch (err) {
    console.error("Backup export failed:", err);
    importStatus.textContent = err?.message || "書き出し中にエラーが発生しました。";
  } finally {
    exportJsonBtn.disabled = false;
    exportJsonBtn.textContent = prevLabel;
  }
});

importJsonInput.addEventListener("change", async () => {
  const file = importJsonInput.files?.[0];
  if (!file) return;
  importStatus.textContent = "ファイルを読み込み中...";
  let databaseCommitted = false;

  try {
    if (file.size > 150 * 1024 * 1024) {
      throw new Error("バックアップファイルが大きすぎます（150MB以下のJSONを選択してください）。");
    }
    const data = JSON.parse(await file.text());
    if (!data || (data.app && data.app !== "MyRecordShelf") || !Array.isArray(data.shelves) || !Array.isArray(data.items)) {
      throw new Error("有効なバックアップJSON形式ではありません。");
    }
    if (data.shelves.length > 5000 || data.items.length > 50000) {
      throw new Error("バックアップ内のデータ件数が上限を超えています。");
    }

    // 既存DBを変更する前に、棚・壁紙・画像・作品データをすべて検証・変換する。
    const usedShelfIds = new Set();
    const shelfIdMap = new Map();
    const normalizedShelves = data.shelves.map((rawShelf, index) => {
      const normalized = normalizeBackupShelf(rawShelf, index, usedShelfIds);
      if (normalized.oldId) shelfIdMap.set(normalized.oldId, normalized.record.id);
      return normalized.record;
    });
    if (normalizedShelves.length === 0) {
      normalizedShelves.push({
        id: makeBackupId("shelf"),
        name: "マイコレクション",
        createdAt: Date.now(),
        wallpaperDataUrl: null,
        wallpaperMode: "fit"
      });
    }

    // 壁紙Data URLも画像Blobとして事前にデコードし、壊れたバックアップを早期検出する。
    for (const shelf of normalizedShelves) {
      if (shelf.wallpaperDataUrl) await dataUrlToBlob(shelf.wallpaperDataUrl);
    }
    const normalizedItems = await normalizeBackupItems(data.items, shelfIdMap, normalizedShelves[0].id);
    const mode = importModeSelect.value;
    let importedNewItemCount = normalizedItems.length;

    if (mode === "replace") {
      const confirmed = confirm(
        `現在の棚・ジャケットデータを、バックアップの内容（棚 ${normalizedShelves.length}件／ジャケット ${normalizedItems.length}件）で置き換えます。\n\n実行前にバックアップ内容の検証は完了しています。よろしいですか？`
      );
      if (!confirmed) {
        importStatus.textContent = "読み込みをキャンセルしました。現在のデータは変更していません。";
        return;
      }

      // 2つのObject Storeを単一トランザクションで置換。失敗時は両方とも元に戻る。
      await dbReplaceAll(normalizedShelves, normalizedItems);
      databaseCommitted = true;
      shelves = normalizedShelves;
      activeShelfId = shelves[0].id;
      safeStorageSet(STORAGE_KEY_ACTIVE_SHELF, activeShelfId);
    } else {
      const existingShelves = await dbGetAll(STORE_SHELVES);
      const existingItems = await dbGetAll(STORE_ITEMS);
      const shelvesToWrite = [];
      existingShelves.sort(compareShelfOrder);
      existingShelves.forEach((shelf, index) => {
        if (!Number.isFinite(Number(shelf.order))) {
          shelf.order = index;
          shelvesToWrite.push(shelf);
        }
      });
      const shelfNameKey = (name) => String(name || "").normalize("NFKC").trim().toLocaleLowerCase();
      const shelfMap = new Map();

      for (let index = 0; index < normalizedShelves.length; index++) {
        const importedShelf = normalizedShelves[index];
        const matched = existingShelves.find((existing) => shelfNameKey(existing.name) === shelfNameKey(importedShelf.name));
        if (matched) {
          shelfMap.set(importedShelf.id, matched.id);
          // 同名棚の壁紙は既存設定を優先し、未設定の場合だけバックアップから補完する。
          if (!matched.wallpaperDataUrl && importedShelf.wallpaperDataUrl) {
            matched.wallpaperDataUrl = importedShelf.wallpaperDataUrl;
            matched.wallpaperMode = importedShelf.wallpaperMode || "fit";
            shelvesToWrite.push(matched);
          }
        } else {
          const created = { ...importedShelf, id: makeBackupId("shelf", index), order: existingShelves.length };
          existingShelves.push(created);
          shelvesToWrite.push(created);
          shelfMap.set(importedShelf.id, created.id);
        }
      }

      const fallbackShelfId = existingShelves[0]?.id || makeBackupId("shelf");
      if (existingShelves.length === 0) {
        const fallbackShelf = {
          id: fallbackShelfId,
          name: "マイコレクション",
          createdAt: Date.now(),
          wallpaperDataUrl: null,
          wallpaperMode: "fit"
        };
        existingShelves.push(fallbackShelf);
        shelvesToWrite.push(fallbackShelf);
      }

      const combinedItems = [...existingItems];
      const itemsToAdd = [];
      for (const importedItem of normalizedItems) {
        const targetShelfId = shelfMap.get(importedItem.shelfId) || fallbackShelfId;
        const isDuplicate = combinedItems.some((existing) => {
          if (existing.shelfId !== targetShelfId) return false;
          if (importedItem.releaseGroupId && existing.releaseGroupId === importedItem.releaseGroupId) return true;
          return normalizeMatchText(existing.title) === normalizeMatchText(importedItem.title) &&
            normalizeMatchText(existing.artist) === normalizeMatchText(importedItem.artist);
        });
        if (isDuplicate) continue;

        const newItem = {
          ...importedItem,
          id: makeBackupId("item", itemsToAdd.length),
          shelfId: targetShelfId,
          order: combinedItems.filter((item) => item.shelfId === targetShelfId).length
        };
        itemsToAdd.push(newItem);
        combinedItems.push(newItem);
      }

      // 棚追加・壁紙補完・作品追加を一括コミットする。
      await dbWriteBatch(shelvesToWrite, itemsToAdd);
      databaseCommitted = true;
      importedNewItemCount = itemsToAdd.length;
      shelves = existingShelves.sort(compareShelfOrder);
    }

    if (data.preferences && typeof data.preferences === "object") {
      if (Array.isArray(data.preferences.customServices)) {
        customServices = normalizeImportedServices(data.preferences.customServices);
        saveCustomServices();
        renderServiceSelect();
      }
      if (["system", "light", "dark"].includes(data.preferences.theme)) {
        safeStorageSet(STORAGE_KEY_THEME, data.preferences.theme);
        applyTheme(data.preferences.theme);
      }
      if (typeof data.preferences.service === "string") {
        safeStorageSet(STORAGE_KEY_SERVICE, data.preferences.service);
        renderServiceSelect();
      }
    }

    if (!shelves.some((shelf) => shelf.id === activeShelfId)) activeShelfId = shelves[0]?.id || null;
    if (activeShelfId) safeStorageSet(STORAGE_KEY_ACTIVE_SHELF, activeShelfId);
    renderTabs();
    await loadAndRenderShelf();
    renderSearchResults();
    await refreshBackupStats();
    importStatus.textContent = mode === "replace"
      ? `復元が完了しました（棚 ${shelves.length}件／ジャケット ${normalizedItems.length}件）。`
      : `追加・統合が完了しました（棚 ${shelves.length}件／新規ジャケット ${importedNewItemCount}件）。既存の同名棚の壁紙は、未設定の場合のみ補完しました。`;
  } catch (err) {
    console.error("Backup import failed:", err);
    importStatus.textContent = databaseCommitted
      ? `データの保存後に画面更新で問題が発生しました。ページを再読み込みしてください。${err?.message ? ` (${err.message})` : ""}`
      : `読み込みに失敗しました。現在のデータは変更されていません。${err?.message ? ` (${err.message})` : " JSONファイルの内容を確認してください。"}`;
  } finally {
    importJsonInput.value = "";
  }
});

// ローカルDBの削除（初期化）
resetDbBtn.addEventListener("click", async () => {
  const confirmed = confirm(
    "ローカルDB（棚・ジャケット・自前画像）をすべて削除して初期状態に戻します。\nこの操作は取り消せません。よろしいですか？"
  );
  if (!confirmed) return;

  try {
    await dbReplaceAll([], []);
    safeStorageRemove(STORAGE_KEY_ACTIVE_SHELF);
    fetchedGroups = [];
    searchResults.innerHTML = "";
    filterBar.classList.add("hidden");

    await seedInitialDataIfEmpty();
    renderTabs();
    await loadAndRenderShelf();
    await refreshBackupStats();
    importStatus.textContent = "ローカルDBを削除し、初期状態にリセットしました。";
  } catch (err) {
    importStatus.textContent = "DBの削除中にエラーが発生しました。";
  }
});

init().catch((err) => {
  console.error("Application initialization failed:", err);
  statusText.textContent = "アプリの初期化に失敗しました。ページを再読み込みしてください。ローカルデータは削除していません。";
});
