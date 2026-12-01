(() => {
  const RAW_PREFIX = "https://raw.githubusercontent.com/Valiumlove/lanxu-icons/main/";
  const CDN_PREFIX = "https://cdn.jsdelivr.net/gh/Valiumlove/lanxu-icons@main/";
  const INDEX_URLS = [CDN_PREFIX + "index.json", RAW_PREFIX + "index.json"];
  const INDEX_CACHE_MS = 600000, SET_CACHE_MS = 3600000, PREVIEW_SIZE = 8;
  const setCache = new Map();
  let indexCache = null, indexRequest = null, root = null, dialog = null;
  let statsElement = null, searchElement = null, gridElement = null;
  let onToast = () => {}, text = (zh) => zh;
  let formatNumber = (value) => new Intl.NumberFormat().format(value);
  let icon = () => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>';
  let observer = null, activeSetId = null, boundRoot = null, boundDialog = null, boundSearch = null, fallbackScrollBound = false;

  function localized(zh, en, params) { try { return text(zh, en, params); } catch { return zh; } }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character]);
  }
  function safeWebUrl(value) {
    if (typeof value !== "string") return null;
    try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : null; }
    catch { return null; }
  }
  function validSetId(value) { return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(value); }
  function normalizeIndex(index) {
    if (!index || !Array.isArray(index.sets) || !Number.isSafeInteger(index.totalSets) || index.totalSets < 0 || !Number.isSafeInteger(index.totalIcons) || index.totalIcons < 0) throw new Error("图标集目录格式不正确。");
    const seen = new Set();
    const sets = index.sets.map((entry) => {
      if (!entry || !validSetId(entry.id) || seen.has(entry.id) || typeof entry.name !== "string" || !entry.name.trim() || !Number.isSafeInteger(entry.iconCount) || entry.iconCount < 0 || !entry.subscribe || typeof entry.subscribe.raw !== "string") throw new Error("图标集目录包含无效条目。");
      const subscribeUrl = safeWebUrl(entry.subscribe.raw);
      const expectedUrl = "https://raw.githubusercontent.com/Valiumlove/lanxu-icons/main/sets/" + entry.id + ".json";
      if (!subscribeUrl || subscribeUrl !== expectedUrl) throw new Error("图标集订阅地址格式不正确。");
      seen.add(entry.id);
      return { id: entry.id, name: entry.name.trim(), author: typeof entry.author === "string" ? entry.author.trim() : "", repositoryUrl: safeWebUrl(entry.repositoryUrl), iconCount: entry.iconCount, dropped: Number.isSafeInteger(entry.dropped) && entry.dropped > 0 ? entry.dropped : 0, subscribeUrl };
    });
    return { totalSets: index.totalSets, totalIcons: index.totalIcons, sets };
  }
  async function fetchJson(url) {
    const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, { signal: controller.signal, cache: "no-cache", credentials: "omit" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response.json();
    } finally { clearTimeout(timeout); }
  }
  async function loadIndex() {
    if (indexCache && indexCache.expiresAt > Date.now()) return indexCache.value;
    if (indexRequest) return indexRequest;
    indexRequest = (async () => {
      try {
        const value = normalizeIndex(await Promise.any(INDEX_URLS.map((url) => fetchJson(url))));
        indexCache = { value, expiresAt: Date.now() + INDEX_CACHE_MS };
        return value;
      } catch { throw new Error(localized("图标集目录暂时无法加载，请稍后重试。", "The icon collection is temporarily unavailable. Please try again.")); }
    })().finally(() => { indexRequest = null; });
    return indexRequest;
  }
  function normalizeSet(data, expectedName) {
    if (!data || !Array.isArray(data.icons)) throw new Error("图标清单格式不正确。");
    const icons = data.icons.flatMap((entry) => {
      const url = safeWebUrl(entry?.url);
      if (!url || typeof entry?.name !== "string" || !entry.name.trim()) return [];
      return [{ name: entry.name.trim(), url }];
    });
    return { name: typeof data.name === "string" && data.name.trim() ? data.name.trim() : expectedName, icons };
  }
  async function loadSet(setOrId) {
    const index = await loadIndex(), set = typeof setOrId === "string" ? index.sets.find((entry) => entry.id === setOrId) : setOrId;
    if (!set || !validSetId(set.id)) throw new Error("找不到这个图标集。");
    const cached = setCache.get(set.id);
    if (cached && cached.expiresAt > Date.now()) return cached.promise;
    const record = { expiresAt: Date.now() + SET_CACHE_MS, promise: null };
    const setUrls = [CDN_PREFIX + "sets/" + set.id + ".json", set.subscribeUrl];
    record.promise = Promise.any(setUrls.map((url) => fetchJson(url))).then((data) => normalizeSet(data, set.name)).catch((error) => { if (setCache.get(set.id) === record) setCache.delete(set.id); throw error; });
    setCache.set(set.id, record);
    return record.promise;
  }
  function renderStats(index) {
    if (!statsElement) return;
    statsElement.textContent = localized("共 " + formatNumber(index.totalSets) + " 套 · " + formatNumber(index.totalIcons) + " 个图标", formatNumber(index.totalSets) + " sets · " + formatNumber(index.totalIcons) + " icons", { sets: formatNumber(index.totalSets), icons: formatNumber(index.totalIcons) });
  }
  function displayUrl(url) { return typeof url === "string" && url.startsWith(RAW_PREFIX) ? CDN_PREFIX + url.slice(RAW_PREFIX.length) : url; }
  function setPreviewMessage(card, message) {
    const preview = card.querySelector("[data-icon-preview]");
    if (preview) preview.innerHTML = '<span class="icon-set-preview-message">' + escapeHtml(message) + "</span>";
  }
  function renderPreview(card, data) {
    const preview = card.querySelector("[data-icon-preview]");
    if (!preview) return;
    preview.innerHTML = data.icons.slice(0, PREVIEW_SIZE).map((entry) => `
      <span class="icon-set-preview-item" title="${escapeHtml(entry.name)}">
        <img class="icon-preview-image" src="${escapeHtml(displayUrl(entry.url))}" alt="" loading="lazy" width="40" height="40">
      </span>`).join("") || '<span class="icon-set-preview-message">' + escapeHtml(localized("暂无预览图标", "No preview icons")) + "</span>";
    card.dataset.previewLoaded = "true";
  }
  async function loadPreview(card, set) {
    if (!card.isConnected || card.dataset.previewLoaded === "true" || card.dataset.previewLoading === "true") return;
    card.dataset.previewLoading = "true";
    setPreviewMessage(card, localized("正在加载预览…", "Loading preview…"));
    try { renderPreview(card, await loadSet(set)); } catch { setPreviewMessage(card, localized("预览暂时不可用", "Preview unavailable")); }
    finally { delete card.dataset.previewLoading; }
  }
  function checkFallbackVisible() {
    if (!gridElement) return;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    for (const card of gridElement.querySelectorAll("[data-icon-set-card]")) {
      if (card.dataset.previewLoaded === "true" || card.dataset.previewLoading === "true") continue;
      const bounds = card.getBoundingClientRect();
      if (bounds.top <= viewportHeight + 180 && bounds.bottom >= -180) {
        const set = indexCache?.value.sets.find((item) => item.id === card.dataset.iconSetCard);
        if (set) void loadPreview(card, set);
      }
    }
  }
  function observeCards() {
    observer?.disconnect(); observer = null;
    if (!gridElement) return;
    const cards = [...gridElement.querySelectorAll("[data-icon-set-card]")];
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const card = entry.target; observer.unobserve(card);
          const set = indexCache?.value.sets.find((item) => item.id === card.dataset.iconSetCard);
          if (set) void loadPreview(card, set);
        }
      }, { rootMargin: "180px 0px", threshold: 0.01 });
      cards.forEach((card) => observer.observe(card));
      return;
    }
    if (!fallbackScrollBound) { window.addEventListener("scroll", checkFallbackVisible, { passive: true }); window.addEventListener("resize", checkFallbackVisible, { passive: true }); fallbackScrollBound = true; }
    requestAnimationFrame(checkFallbackVisible);
  }
  function renderCards(index = indexCache?.value) {
    if (!gridElement || !index) return;
    const query = (searchElement?.value || "").trim().toLocaleLowerCase();
    const sets = index.sets.filter((set) => (set.name + " " + set.author).toLocaleLowerCase().includes(query));
    gridElement.innerHTML = sets.map((set) => {
      const repositoryLink = set.repositoryUrl
        ? `<a class="icon-set-author" href="${escapeHtml(set.repositoryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(set.author || localized("查看作者仓库", "Author repository"))} ↗</a>`
        : `<span class="icon-set-author">${escapeHtml(set.author)}</span>`;
      const dropped = set.dropped > 0
        ? `<p class="icon-set-dropped">${escapeHtml(localized("上游有 " + formatNumber(set.dropped) + " 个失效图标未收录", formatNumber(set.dropped) + " broken upstream icons omitted", { count: formatNumber(set.dropped) }))}</p>`
        : "";
      return `
        <article class="resource-card icon-set-card" data-icon-set-card="${escapeHtml(set.id)}">
          <div class="card-body">
            <button type="button" class="card-title-button icon-set-open icon-set-title" data-icon-open="${escapeHtml(set.id)}"><span class="card-title">${escapeHtml(set.name)}</span></button>
            <div class="icon-set-byline">${repositoryLink}</div>
            <div class="icon-set-preview" data-icon-preview aria-label="${escapeHtml(localized("图标预览", "Icon preview"))}"><span class="icon-set-preview-message">${escapeHtml(localized("滚动到此处加载预览", "Scroll here to load preview"))}</span></div>
            ${dropped}
          </div>
          <div class="card-footer">
            <span class="card-meta icon-set-count">${escapeHtml(localized(formatNumber(set.iconCount) + " 个图标", formatNumber(set.iconCount) + " icons", { count: formatNumber(set.iconCount) }))}</span>
            <div class="card-actions"><button type="button" class="copy-button icons-subscribe-button" data-icon-copy="${escapeHtml(set.id)}">${icon("copy")} ${escapeHtml(localized("复制订阅链接", "Copy subscription"))}</button></div>
          </div>
        </article>`;
    }).join("");
    if (!sets.length) gridElement.innerHTML = `<div class="empty-state"><div class="empty-icon">${icon("search")}</div><h3>${escapeHtml(localized("没有找到图标集", "No icon sets found"))}</h3><p>${escapeHtml(localized("试试其他名称或作者关键词。", "Try another name or author."))}</p></div>`;
    gridElement.setAttribute("aria-busy", "false");
    observeCards();
  }
  async function writeClipboard(value) {
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(value); return; }
    } catch { /* Try the compatibility path below. */ }
    const input = document.createElement("textarea"); input.value = value; input.setAttribute("readonly", ""); input.style.position = "fixed"; input.style.opacity = "0"; document.body.append(input); input.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { copied = false; }
    input.remove(); if (!copied) throw new Error("Clipboard unavailable");
  }
  async function copySubscription(setId) {
    try {
      const index = await loadIndex(), set = index.sets.find((entry) => entry.id === setId);
      if (!set) throw new Error("找不到这个图标集。");
      await writeClipboard(set.subscribeUrl); onToast(localized("订阅链接已复制", "Subscription link copied")); return true;
    } catch { onToast(localized("复制失败，请重试", "Copy failed. Please try again.")); return false; }
  }
  function renderDetail(set, data) {
    if (!dialog) return;
    activeSetId = set.id;
    const images = data.icons.map((entry) => `
      <figure class="icon-detail-item" title="${escapeHtml(entry.name)}"><img class="icon-detail-image" src="${escapeHtml(displayUrl(entry.url))}" alt="${escapeHtml(entry.name)}" loading="lazy" width="56" height="56"><figcaption class="icon-detail-name">${escapeHtml(entry.name)}</figcaption></figure>`).join("");
    const author = set.repositoryUrl
      ? `<a class="guide-link icon-set-detail-author" href="${escapeHtml(set.repositoryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(set.author || localized("查看作者仓库", "Author repository"))} ↗</a>`
      : `<span class="icon-set-detail-author">${escapeHtml(set.author)}</span>`;
    dialog.innerHTML = `
      <div class="dialog-top"><span class="type-label">${escapeHtml(localized("图标集", "Icon set"))}</span><button type="button" class="icon-button dialog-close" data-icons-close aria-label="${escapeHtml(localized("关闭详情", "Close details"))}">${icon("x")}</button></div>
      <div class="dialog-heading"><div class="resource-icon">${icon("image")}</div><div><h2>${escapeHtml(set.name)}</h2><p>${escapeHtml(localized(formatNumber(set.iconCount) + " 个图标", formatNumber(set.iconCount) + " icons", { count: formatNumber(set.iconCount) }))}</p></div></div>
      <div class="icon-set-detail-meta">${author}<button type="button" class="copy-button icons-subscribe-button" data-icon-copy="${escapeHtml(set.id)}">${icon("copy")} ${escapeHtml(localized("复制订阅链接", "Copy subscription"))}</button></div>
      <div class="icons-dialog-grid" aria-label="${escapeHtml(localized("图标列表", "Icon list"))}">${images || `<p class="icon-set-preview-message">${escapeHtml(localized("此图标集暂无图标", "This set has no icons"))}</p>`}</div>`;
    if (!dialog.open) { try { dialog.showModal(); } catch { dialog.setAttribute("open", ""); } }
  }
  async function open(setId) {
    activeSetId = setId;
    try {
      const index = await loadIndex(), set = index.sets.find((entry) => entry.id === setId);
      if (!set) throw new Error("找不到这个图标集。");
      if (dialog) {
        dialog.innerHTML = `<div class="dialog-top"><span class="type-label">${escapeHtml(localized("图标集", "Icon set"))}</span><button type="button" class="icon-button dialog-close" data-icons-close aria-label="${escapeHtml(localized("关闭详情", "Close details"))}">${icon("x")}</button></div><div class="dialog-heading"><div class="resource-icon">${icon("image")}</div><div><h2>${escapeHtml(set.name)}</h2><p>${escapeHtml(localized("正在加载图标…", "Loading icons…"))}</p></div></div>`;
        if (!dialog.open) { try { dialog.showModal(); } catch { dialog.setAttribute("open", ""); } }
      }
      const data = await loadSet(set);
      if (activeSetId === setId && dialog) renderDetail(set, data);
      return data;
    } catch {
      if (dialog && activeSetId === setId) { const status = dialog.querySelector(".dialog-heading p"); if (status) status.textContent = localized("图标清单暂时无法加载，请稍后重试。", "The icon list is temporarily unavailable. Please try again."); }
      onToast(localized("图标集加载失败，请稍后重试", "Could not load the icon set. Please try again.")); return null;
    }
  }
  function close() { activeSetId = null; if (dialog?.open) dialog.close(); else dialog?.removeAttribute("open"); }
  function onRootClick(event) {
    const copyButton = event.target.closest("[data-icon-copy]");
    if (copyButton && root.contains(copyButton)) { event.preventDefault(); event.stopPropagation(); void copySubscription(copyButton.dataset.iconCopy); return; }
    const openButton = event.target.closest("[data-icon-open]");
    if (openButton && root.contains(openButton)) { event.preventDefault(); void open(openButton.dataset.iconOpen); return; }
    const card = event.target.closest("[data-icon-set-card]");
    if (card && root.contains(card) && !event.target.closest("a, button")) void open(card.dataset.iconSetCard);
    if (event.target.closest("[data-icons-retry]")) { event.preventDefault(); void render(); }
  }
  function onDialogClick(event) {
    const copyButton = event.target.closest("[data-icon-copy]");
    if (copyButton && dialog.contains(copyButton)) { event.preventDefault(); void copySubscription(copyButton.dataset.iconCopy); return; }
    if (event.target.closest("[data-icons-close]")) { event.preventDefault(); close(); return; }
    if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close(); }
  }
  async function render() {
    if (!root) return null;
    try { const index = await loadIndex(); renderStats(index); renderCards(index); return index; }
    catch {
      if (statsElement) statsElement.textContent = localized("图标集目录暂时无法加载", "Icon collection unavailable");
      if (gridElement) {
        gridElement.innerHTML = `<div class="empty-state"><div class="empty-icon">${icon("info")}</div><h3>${escapeHtml(localized("暂时无法加载图标集", "Could not load icon sets"))}</h3><p>${escapeHtml(localized("请检查网络后重试。", "Check your connection and try again."))}</p><button type="button" class="button button-dark" data-icons-retry>${escapeHtml(localized("重新加载", "Retry"))}</button></div>`;
        gridElement.setAttribute("aria-busy", "false");
      }
      return null;
    }
  }
  function onSearchInput() { if (indexCache?.value) renderCards(indexCache.value); else void render(); }
  function init(options = {}) {
    root = typeof options.root === "string" ? document.querySelector(options.root) : options.root || root;
    dialog = typeof options.dialog === "string" ? document.querySelector(options.dialog) : options.dialog || dialog;
    if (!root) throw new Error("IconSource.init requires a root element.");
    statsElement = root.querySelector("[data-icon-stats]"); searchElement = root.querySelector("[data-icon-search]"); gridElement = root.querySelector("[data-icon-grid]");
    if (typeof options.onToast === "function") onToast = options.onToast;
    if (typeof options.text === "function") text = options.text;
    if (typeof options.formatNumber === "function") formatNumber = options.formatNumber;
    if (typeof options.icon === "function") icon = options.icon;
    if (boundRoot !== root) { boundRoot?.removeEventListener("click", onRootClick); root.addEventListener("click", onRootClick); boundRoot = root; }
    if (boundDialog !== dialog && dialog) { boundDialog?.removeEventListener("click", onDialogClick); dialog.addEventListener("click", onDialogClick); boundDialog = dialog; }
    if (boundSearch !== searchElement && searchElement) { boundSearch?.removeEventListener("input", onSearchInput); searchElement.addEventListener("input", onSearchInput); boundSearch = searchElement; }
    return { render, open, close, loadIndex, loadSet, copySubscription };
  }
  window.addEventListener("site-language-change", () => {
    if (root) void render();
    if (activeSetId) void open(activeSetId);
  });
  window.IconSource = Object.freeze({ init, loadIndex, loadSet });
})();

