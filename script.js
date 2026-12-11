// ========== DOM要素 ==========
const galleryBrainrot = document.getElementById('gallery-brainrot');
const gallerySecret = document.getElementById('gallery-secret');
const galleryEternal = document.getElementById('gallery-eternal');
const selectedWrappers = document.querySelectorAll('.selected-wrapper');
const totalBox = document.getElementById('total');
const totalTitle = document.getElementById('total-title');
const typeProbEl = document.getElementById('probability');
const monsterProbEl = document.getElementById('monster-probability');
const resetBtn = document.getElementById('reset-btn');

// ========== 状態 ==========
let selectedImages = [null, null, null, null, null];
let selectedColors = ['Default', 'Default', 'Default', 'Default', 'Default'];
let selectedHasBorder = [false, false, false, false, false];
const isEnglish = document.documentElement.lang === 'en';

// ========== フィルタ状態 ==========
const FILTER_STORAGE_KEY = 'brainrot_filter_state';
const defaultFilterState = {
  brainGot: true,
  secret: true,
  eternal: false,
  luckyrot: true,
  gousei: true,
  eventLimited: false,
  others: true,
};

function loadFilterState() {
  try {
    const saved = localStorage.getItem(FILTER_STORAGE_KEY);
    if (saved) return { ...defaultFilterState, ...JSON.parse(saved) };
  } catch (e) { /* ignore */ }
  return { ...defaultFilterState };
}

function saveFilterState() {
  try {
    localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filterState));
  } catch (e) { /* ignore */ }
}

let filterState = loadFilterState();

// ========== IDセット構築 ==========
function buildLuckyrotSet() {
  if (typeof luckyrotFilter === 'undefined') return new Set();
  const ids = new Set();
  ['normal', 'grande'].forEach(type => {
    if (!luckyrotFilter[type]) return;
    ['mythic', 'brainGot', 'secret'].forEach(cat => {
      if (luckyrotFilter[type][cat]) {
        luckyrotFilter[type][cat].forEach(id => ids.add(id));
      }
    });
  });
  return ids;
}

function buildGouseiSet() {
  const ids = new Set();
  if (typeof monsterProbabilityRules !== 'undefined') {
    monsterProbabilityRules.forEach(rule => {
      rule.monsters.forEach(m => ids.add(m.id));
    });
  }
  // 置換ルールの置換先IDも含める
  if (typeof monsterReplacementRules !== 'undefined') {
    monsterReplacementRules.forEach(rule => {
      Object.values(rule.replacements).forEach(id => ids.add(id));
    });
  }
  return ids;
}

const luckyrotIdSet = buildLuckyrotSet();
const gouseiIdSet = buildGouseiSet();

// ========== フィルタ判定 ==========
function shouldShowMonster(imgObj) {
  const rarity = imgObj.rarity;
  const id = imgObj.id;

  // Common は表示しない
  if (rarity === 'Common') return false;

  // BrainrotGot は常に非表示
  if (rarity.startsWith('BrainrotGot')) return false;

  // レアリティフィルタ（最優先：OFFなら絶対非表示）
  if (rarity.startsWith('Secret') && !filterState.secret) return false;
  if (rarity.startsWith('Eternal') && !filterState.eternal) return false;

  // クロスカテゴリフィルタ（絞り込みモード）
  // 1つでもONなら、アクティブなカテゴリに属するモンスターのみ表示
  // 全てOFFなら絞り込みなし＝レアリティを通過した全モンスター表示
  const isInLuckyrot = luckyrotIdSet.has(id);
  const isInGousei = gouseiIdSet.has(id);
  const isEventLimited = rarity.endsWith('-');
  const isOthers = !isInLuckyrot && !isInGousei && !isEventLimited;

  const anyCrossCuttingActive = filterState.luckyrot || filterState.gousei || filterState.eventLimited || filterState.others;

  if (anyCrossCuttingActive) {
    let matched = false;
    if (filterState.luckyrot && isInLuckyrot) matched = true;
    if (filterState.gousei && isInGousei) matched = true;
    if (filterState.eventLimited && isEventLimited) matched = true;
    if (filterState.others && isOthers) matched = true;
    if (!matched) return false;
  }

  return true;
}

// ========== 基本確率 ==========
const baseProb = { Default: 9.5, Gold: 10, Diamond: 5, Rainbow: 0.5, Toxic: 0, Galaxy: 0, Zombie: 0, Dreamy: 0, "ICE&FIRE": 0, Carnival: 0, Aqua: 0, Halloween: 0, Darkness: 0, Neon: 0, Christmas: 0, Chocolate: 0, Magical: 0, Other: 0 };

// ========== モンスターごとの確率ルール（rules.js で定義） ==========
// monsterProbabilityRules は rules.js から読み込まれます

// ========== ユーティリティ ==========
function formatSaleLabelM(valueM) {
  if (valueM >= 1000) {
    const b = valueM / 1000;
    return `$ ${trimNum(b)} B`;
  }
  return `$ ${trimNum(valueM)} M`;
}
function trimNum(n) {
  return Number.isInteger(n) ? String(n) : String(+parseFloat(n.toFixed(2)));
}

// ========== 次のしきい値までの差分 ==========
function getNextThresholdDiff(sumValue) {
  for (let i = 0; i < monsterProbabilityRules.length; i++) {
    const rule = monsterProbabilityRules[i];
    if (sumValue <= rule.threshold) {
      if (rule.threshold === Infinity) return null;
      return rule.threshold - sumValue;
    }
  }
  return null;
}

// ========== 前のしきい値からの差分 ==========
function getPrevThresholdDiff(sumValue) {
  for (let i = 0; i < monsterProbabilityRules.length; i++) {
    const rule = monsterProbabilityRules[i];
    if (sumValue <= rule.threshold) {
      if (i === 0) return sumValue;
      const prevMax = monsterProbabilityRules[i - 1].threshold;
      return sumValue - prevMax;
    }
  }
  return null;
}

// ========== セクション表示制御 ==========
function updateSectionVisibility() {
  // コンテンツの有無でセクションを表示/非表示
  const hasBrainGot = galleryBrainrot.children.length > 0;
  galleryBrainrot.style.display = hasBrainGot ? '' : 'none';

  const hasSecret = gallerySecret.children.length > 0;
  const secretHeader = document.getElementById('secret-section-header');
  // Secretセクション: タイトルは非表示、コンテンツのみ表示
  if (secretHeader) {
    secretHeader.style.display = hasSecret ? '' : 'none';
    const secretTitle = secretHeader.querySelector('.category-title');
    if (secretTitle) secretTitle.style.display = 'none';
  }
  gallerySecret.style.display = hasSecret ? '' : 'none';

  const hasEternal = galleryEternal && galleryEternal.children.length > 0;
  const eternalHeader = document.getElementById('eternal-section-header');
  if (eternalHeader) eternalHeader.style.display = hasEternal ? '' : 'none';
  if (galleryEternal) galleryEternal.style.display = hasEternal ? '' : 'none';

  // BrainrotGodタイトルは常に非表示
  const brainrotHeader = document.getElementById('brainrot-section-header');
  const brainrotTitle = document.getElementById('brainrot-section-title');
  const filterBtnContainer = document.getElementById('filter-btn-container');
  if (brainrotTitle) brainrotTitle.style.display = 'none';
  if (!filterBtnContainer) return;

  if (hasBrainGot) {
    // BrainrotGotが表示中 → フィルタボタンはBrainrotGodヘッダーに配置
    if (brainrotHeader && filterBtnContainer.parentNode !== brainrotHeader) {
      brainrotHeader.appendChild(filterBtnContainer);
    }
    if (brainrotHeader) brainrotHeader.style.display = '';
  } else {
    // BrainrotGotが非表示 → 最初に表示されるセクションヘッダーに移動
    const firstVisibleHeader = hasSecret ? secretHeader
      : hasEternal ? eternalHeader : null;
    if (firstVisibleHeader) {
      firstVisibleHeader.appendChild(filterBtnContainer);
      if (brainrotHeader) brainrotHeader.style.display = 'none';
    } else {
      // どのセクションも表示されない場合はBrainrotGodヘッダーにボタンだけ残す
      if (brainrotHeader) brainrotHeader.style.display = '';
    }
  }
}

// ========== ギャラリー生成 ==========
function renderGallery() {
  galleryBrainrot.innerHTML = '';
  gallerySecret.innerHTML = '';
  if (galleryEternal) galleryEternal.innerHTML = '';

  const processedIndices = new Set();
  const groupedImages = [];

  images.forEach((imgObj, index) => {
    if (processedIndices.has(index)) return;

    // フィルタチェック
    if (!shouldShowMonster(imgObj)) return;

    const group = [imgObj];
    processedIndices.add(index);
    for (let i = index + 1; i < images.length; i++) {
      if (processedIndices.has(i)) continue;
      const other = images[i];
      if (other.value === imgObj.value && other.rarity === imgObj.rarity) {
        group.push(other);
        processedIndices.add(i);
      }
    }
    groupedImages.push(group);
  });

  groupedImages.forEach((group) => {
    const box = document.createElement('div');
    box.className = 'imgbox imgbox--gallery';
    const firstObj = group[0];
    if (firstObj.rarity.endsWith('-')) {
      box.classList.add('imgbox--event');
    }
    if (group.length > 1) {
      box.classList.add('imgbox--split');
      group.forEach((imgObj, index) => {
        const isLeft = index === 0;
        const hitArea = document.createElement('div');
        hitArea.className = `split-hit-area ${isLeft ? 'split-hit-left' : 'split-hit-right'}`;
        hitArea.addEventListener('click', (e) => {
          e.stopPropagation();
          selectMonster(imgObj);
        });
        box.appendChild(hitArea);
        const img = document.createElement('img');
        img.src = imgObj.src;
        img.className = `gallery-img split-img ${isLeft ? 'split-img-left' : 'split-img-right'}`;
        img.style.objectFit = 'cover';
        box.appendChild(img);
      });
    } else {
      const imgObj = group[0];
      const img = document.createElement('img');
      img.src = imgObj.src;
      img.className = 'gallery-img';
      img.style.objectFit = 'cover';
      img.addEventListener('click', () => { selectMonster(imgObj); });
      box.appendChild(img);
    }
    const label = document.createElement('div');
    label.className = 'value-label';
    label.textContent = `${firstObj.value} K/s`;

    // Assign to correct gallery section
    if (firstObj.rarity.startsWith('BrainrotGot')) {
      galleryBrainrot.appendChild(box);
      const saleLabel = document.createElement('div');
      saleLabel.className = 'sale-label';
      saleLabel.textContent = formatSaleLabelM(0);
      box.appendChild(saleLabel);
    } else if (firstObj.rarity.startsWith('Secret')) {
      gallerySecret.appendChild(box);
      const saleLabel = document.createElement('div');
      saleLabel.className = 'sale-label';
      saleLabel.textContent = formatSaleLabelM(1);
      box.appendChild(saleLabel);
    } else if (firstObj.rarity.startsWith('Eternal')) {
      if (galleryEternal) {
        galleryEternal.appendChild(box);
        const saleLabel = document.createElement('div');
        saleLabel.className = 'sale-label';
        saleLabel.textContent = formatSaleLabelM(1);
        box.appendChild(saleLabel);
      }
    } else {
      return;
    }
    box.appendChild(label);
  });

  updateSectionVisibility();
}

// 初期描画
renderGallery();

// ========== フィルタポップアップ ==========
const indexFilterBtn = document.getElementById('index-filter-btn');
const filterPopupOverlay = document.getElementById('index-filter-popup-overlay');
const closeFilterPopup = document.getElementById('close-index-filter-popup');
const applyFilterBtn = document.getElementById('apply-index-filter');

if (indexFilterBtn && filterPopupOverlay) {
  const closePopup = () => filterPopupOverlay.classList.remove('active');

  indexFilterBtn.onclick = () => {
    // ポップアップ開く前に現在の状態をトグルに反映
    const ftEvent = document.getElementById('ft-event');
    if (ftEvent) ftEvent.checked = filterState.eventLimited;
    const ftEternal = document.getElementById('ft-eternal');
    if (ftEternal) ftEternal.checked = filterState.eternal;
    filterPopupOverlay.classList.add('active');
  };

  if (closeFilterPopup) closeFilterPopup.onclick = closePopup;
  filterPopupOverlay.onclick = (e) => {
    if (e.target === filterPopupOverlay) closePopup();
  };

  if (applyFilterBtn) {
    applyFilterBtn.onclick = () => {
      // 残っているトグルのみ読み取り、削除されたものはデフォルト値を維持
      filterState.brainGot = true;
      filterState.secret = true;
      const ftEternal = document.getElementById('ft-eternal');
      filterState.eternal = ftEternal ? ftEternal.checked : false;
      filterState.luckyrot = true;
      filterState.gousei = true;
      const ftEvent = document.getElementById('ft-event');
      filterState.eventLimited = ftEvent ? ftEvent.checked : false;
      filterState.others = true;
      saveFilterState();
      gtag('event', 'Filter_apply_click');
      closePopup();
      renderGallery();
    };
  }
}

function selectMonster(imgObj) {
  const emptyIndex = selectedImages.findIndex(v => v === null);
  if (emptyIndex === -1) return;
  selectedImages[emptyIndex] = { ...imgObj };
  selectedColors[emptyIndex] = 'Default';
  selectedHasBorder[emptyIndex] = true;
  renderSelected();
  updateAll();
}

function renderSelected() {
  selectedWrappers.forEach((wrapper, idx) => {
    wrapper.innerHTML = '';
    const imgObj = selectedImages[idx];
    if (imgObj) {
      const box = document.createElement('div');
      box.className = 'imgbox imgbox--selected';
      const group = images.filter(img => img.value === imgObj.value && img.rarity === imgObj.rarity);
      if (group.length > 1) {
        box.classList.add('imgbox--split');
        group.forEach((gImg, index) => {
          const isLeft = index === 0;
          const hitArea = document.createElement('div');
          hitArea.className = `split-hit-area ${isLeft ? 'split-hit-left' : 'split-hit-right'}`;
          hitArea.addEventListener('click', () => removeFromSelected(idx));
          box.appendChild(hitArea);
          const img = document.createElement('img');
          img.src = gImg.src;
          img.className = `selected-img split-img ${isLeft ? 'split-img-left' : 'split-img-right'}`;
          box.appendChild(img);
        });
      } else {
        const img = document.createElement('img');
        img.src = imgObj.src;
        img.className = 'selected-img';
        img.addEventListener('click', () => removeFromSelected(idx));
        box.appendChild(img);
      }
      const label = document.createElement('div');
      label.textContent = `${imgObj.value} K/s`;
      label.className = 'value-label';
      box.appendChild(label);
      const saleLabel = document.createElement('div');
      if (imgObj.rarity.startsWith('BrainrotGot')) {
        saleLabel.textContent = formatSaleLabelM(0);
      } else if (imgObj.rarity.startsWith('Secret') || imgObj.rarity.startsWith('Eternal')) {
        saleLabel.textContent = formatSaleLabelM(1);
      } else {
        saleLabel.textContent = '';
      }
      saleLabel.className = 'sale-label';
      box.appendChild(saleLabel);
      applyOutline(box, idx);
      wrapper.appendChild(box);
      /* 
      // 変異選択ボタン（一時的に無効化）
      const btnContainer = document.createElement('div');
      btnContainer.className = 'button-container';
      ['Default', 'Gold', 'Diamond', 'Rainbow', 'Toxic', 'Other'].forEach(type => {
        const btn = document.createElement('button');
        btn.textContent = type;
        btn.className = type;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedColors[idx] = type;
          selectedHasBorder[idx] = true;
          applyOutline(box, idx);
          updateAll();
        });
        btnContainer.appendChild(btn);
      });
      wrapper.appendChild(btnContainer);
      */
    } else {
      const ph = document.createElement('div');
      ph.className = 'imgbox imgbox--selected';
      ph.style.backgroundColor = '#555';
      wrapper.appendChild(ph);
    }
  });
}

function applyOutline(boxEl, idx) {
  const color = getButtonColor(selectedColors[idx] || 'Default');
  const bw = window.matchMedia('(max-width: 600px)').matches ? 3 : 5;
  if (selectedHasBorder[idx]) {
    boxEl.style.outline = `${bw}px solid ${color}`;
  } else {
    boxEl.style.outline = 'none';
  }
}

function removeFromSelected(index) {
  selectedImages.splice(index, 1);
  selectedImages.push(null);
  selectedColors.splice(index, 1);
  selectedColors.push('Default');
  selectedHasBorder.splice(index, 1);
  selectedHasBorder.push(false);
  renderSelected();
  updateAll();
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    selectedImages = [null, null, null, null, null];
    selectedColors = ['Default', 'Default', 'Default', 'Default', 'Default'];
    selectedHasBorder = [false, false, false, false, false];
    gtag('event', 'Reset_button_click');
    renderSelected();
    updateAll();
  });
}

function updateAll() {
  updateTotal();
  updateMonsterProbability();
  updateTypeProbability();
}

function updateTotal() {
  const sumValue = selectedImages.reduce((acc, img) => acc + Number(img?.value || 0), 0);

  // 1. Calculate Next and Next²
  let nextDiff = null;
  let nextNextDiff = null;
  let currentRangeIndex = -1;

  // Find current range index.
  // monsterProbabilityRules is sorted by threshold (ascending).
  for (let i = 0; i < monsterProbabilityRules.length; i++) {
    if (sumValue <= monsterProbabilityRules[i].threshold) {
      currentRangeIndex = i;
      break;
    }
  }

  // If sumValue is larger than the last threshold (should cover max range logic if rules are exhaustive),
  // or if it matches the last one exactly?
  // Let's assume the rules cover all ranges up to infinity or the last item is the max.
  // Actually, getNextThresholdDiff found the *next* threshold.
  // Here we want to find the current active range to determine "Next" (start of next range)
  // The "Next" threshold is simply the end of the current range + 1?
  // Or is it the *next* range's start?
  // Logic: "Next" means distance to the NEXT probability tier.
  // unique behavior: "Next²" means distance to the tier AFTER the next one.

  // Re-evaluating based on existing getNextThresholdDiff logic:
  // It returns (threshold - sumValue). So (threshold - sumValue + 1) is amount needed to reach Next Tier.

  let isMax = false;
  if (currentRangeIndex === -1) {
    // Falls through if rules are not exhaustive or sum > all thresholds?
    // In current data, last threshold might be valid.
    // Let's stick to using the found index.
    // If loop finished without break, we are above all defined thresholds?
    // Wait, getNextThresholdDiff handles "infinity".
    // Let's assume we are in range `currentRangeIndex`.
    // If we are at the last index, we are at Max.
    if (sumValue > monsterProbabilityRules[monsterProbabilityRules.length - 1].threshold) {
      isMax = true;
    }
  } else if (currentRangeIndex === monsterProbabilityRules.length - 1) {
    // If we are in the last defined range, is it max?
    // Usually the last rule is the "Max" range or "Highest".
    // Let's assume the last entry in rules IS the highest band.
    isMax = true;
  }

  // Logic for Next / Next²
  // Next Diff = (Current Range Threshold) - sumValue + 1
  // Next² Diff = (Next Range Threshold) - sumValue + 1

  let nextLineHTML = '';

  if (isMax) {
    nextLineHTML = isEnglish
      ? 'Probability is currently at the <span style="color: #ff4d4d; font-weight: bold;">highest tier</span>.'
      : '確率は現在が<span style="color: #ff4d4d; font-weight: bold;">最高帯</span>です。';
  } else {
    // We are at currentRangeIndex.
    // Next tier starts at monsterProbabilityRules[currentRangeIndex].threshold + 1
    const currentThreshold = monsterProbabilityRules[currentRangeIndex].threshold;
    nextDiff = currentThreshold - sumValue + 1;

    const emoji1 = nextDiff <= sumValue / 20 ? " 😱" : "";
    nextLineHTML += isEnglish
      ? `Next: <span class="total-number">${nextDiff}</span> K/s until next probability tier${emoji1}`
      : `Next ： 次の確率帯まで あと <span class="total-number">${nextDiff}</span> K/s${emoji1}`;

    // Next²
    // The tier AFTER next starts at monsterProbabilityRules[currentRangeIndex + 1].threshold + 1
    if (currentRangeIndex + 1 < monsterProbabilityRules.length - 1) { // -1 because the last one is Max? Or just check existence?
      // If current is i, next range is i+1.
      // If i+1 is the *last* one, it is the Max range. format says "Next²: さらに次の..."
      // Let's enable Next² as long as i+1 exists.
      const nextNextThreshold = monsterProbabilityRules[currentRangeIndex + 1].threshold;
      nextNextDiff = nextNextThreshold - sumValue + 1;
      const emoji2 = nextNextDiff <= sumValue / 20 ? " 😱" : ""; // Use same emoji logic?
      nextLineHTML += isEnglish
        ? `<br>Next²: <span class="total-number">${nextNextDiff}</span> K/s until the tier after next${emoji2}`
        : `<br>Next²： さらに次の確率帯まで あと <span class="total-number">${nextNextDiff}</span> K/s${emoji2}`;
    }
  }

  const diffToPrev = getPrevThresholdDiff(sumValue);
  if (totalTitle) totalTitle.textContent = "Total";

  // Format Line 1: Total ... (Prev ...)
  let line1 = isEnglish
    ? `TOTAL: <span class="total-number">${sumValue}</span> K/s`
    : `TOTAL： <span class="total-number">${sumValue}</span> K/s`;
  if (diffToPrev !== null) {
    const emoji = diffToPrev <= sumValue / 20 ? " 😍" : "";
    line1 += isEnglish
      ? ` <span class="prev-tier-text">(+ <span class="total-number">${diffToPrev}</span> K/s over previous tier${emoji})</span>`
      : ` <span class="prev-tier-text">（前の確率帯から + <span class="total-number">${diffToPrev}</span> K/s オーバー${emoji}）</span>`;
  }

  const lines = [line1, nextLineHTML];
  totalBox.innerHTML = lines.map(t => `<div>${t}</div>`).join('');
}

function updateMonsterProbability() {
  const container = document.getElementById('monster-probability');
  if (!container) return;
  container.innerHTML = '';
  const sumValue = selectedImages.reduce((acc, img) => acc + Number(img?.value || 0), 0);
  if (sumValue <= 1500) return;
  const rule = monsterProbabilityRules.find(r => sumValue <= r.threshold);
  if (!rule) return;

  // Apply rule-level overrides (completely replace monster list for a threshold)
  let ruleMonsters = rule.monsters;
  if (typeof monsterRuleOverrides !== 'undefined') {
    const selectedIds = selectedImages.filter(img => img).map(img => img.id);
    monsterRuleOverrides.forEach(override => {
      if (override.threshold !== rule.threshold) return;
      const matchCount = selectedIds.filter(id => override.selectedIds.includes(id)).length;
      if (matchCount >= override.minCount) {
        ruleMonsters = override.monsters;
      }
    });
  }

  // Clone monsters array for replacement
  let monsters = ruleMonsters.map(m => ({ ...m }));

  // Apply replacement rules based on selected monsters
  if (typeof monsterReplacementRules !== 'undefined') {
    // Count selected monster IDs
    const selectedCounts = {};
    selectedImages.forEach(img => {
      if (!img) return;
      selectedCounts[img.id] = (selectedCounts[img.id] || 0) + 1;
    });

    monsterReplacementRules.forEach(repRule => {
      const count = selectedCounts[repRule.selectedId] || 0;
      if (count >= repRule.minCount) {
        // Apply ID replacements
        monsters = monsters.map(m => {
          if (repRule.replacements[m.id]) {
            return { ...m, id: repRule.replacements[m.id] };
          }
          return m;
        });
      }
    });

    // Deduplicate: if multiple entries have the same id and percent, keep only one
    const seen = new Set();
    monsters = monsters.filter(m => {
      const key = `${m.id}_${m.percent}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // Apply boost / addition rules (e.g. La Superior Combinacion 2%)
  if (typeof monsterBoostRules !== 'undefined') {
    const selIds = selectedImages.filter(img => img).map(img => img.id);
    const valueOf = id => Number((images.find(x => x.id === id) || {}).value || 0);
    monsterBoostRules.forEach(br => {
      const n = selIds.filter(id => br.selectedIds.includes(id)).length;
      if (n < br.minCount) return;
      const cur = monsters.find(m => m.id === br.id);
      const diff = br.percent - (cur ? cur.percent : 0);
      if (diff <= 0) return;
      const donors = monsters.filter(m => m.id !== br.id && m.percent > diff)
        .sort((x, y) => valueOf(x.id) - valueOf(y.id));
      if (!donors.length) return;
      const donor = donors[0];
      donor.percent = Math.round((donor.percent - diff) * 100) / 100;
      if (cur) cur.percent = br.percent;
      else monsters.push({ id: br.id, percent: br.percent });
    });
  }

  // Group monsters by percent
  const groups = {};
  monsters.forEach(({ id, percent }) => {
    if (!groups[percent]) groups[percent] = [];
    const monster = images.find(m => m.id === id);
    if (monster) groups[percent].push(monster);
  });

  // Render each group as a single box
  // Sort by percent descending
  Object.keys(groups)
    .sort((a, b) => Number(b) - Number(a))
    .forEach(percent => {
      const monsters = groups[percent];
      if (monsters.length === 0) return;

      const box = document.createElement('div');
      box.className = 'monster-box monster-group panel';

      const imgRow = document.createElement('div');
      imgRow.className = 'monster-group-images';
      monsters.forEach(monster => {
        const image = document.createElement('img');
        image.src = monster.src;
        imgRow.appendChild(image);
      });

      const probText = document.createElement('div');
      probText.className = 'monster-prob-text';
      probText.textContent = `${percent}%`;

      box.appendChild(imgRow);
      box.appendChild(probText);
      container.appendChild(box);
    });
}

function updateTypeProbability() {
  // シリーズごとの確率計算を無効化（仕様変更のため）
  /*
  const probs = { ...baseProb };
  const colorSums = {};
  selectedImages.forEach((img, i) => {
    if (!img) return;
    const color = selectedColors[i] || 'Default';
    colorSums[color] = (colorSums[color] || 0) + img.value;
  });
  const totalColorSum = Object.values(colorSums).reduce((a, b) => a + b, 0);
  if (totalColorSum > 0) {
    const bonus = 75;
    for (const c in colorSums) {
      if (typeof probs[c] !== 'undefined') {
        probs[c] += bonus * (colorSums[c] / totalColorSum);
      }
    }
  } else {
    probs.Default = 84.5; probs.Gold = 10; probs.Diamond = 5; probs.Rainbow = 0.5;
  }
  const items = Object.keys(probs)
    .map(k => ({ name: k, prob: parseFloat(probs[k].toFixed(1)) }))
    .sort((a, b) => b.prob - a.prob);
  typeProbEl.innerHTML = items
    .filter(it => it.prob > 0)
    .map(it => `<span class="${it.name}">${it.name}: ${it.prob}%</span>`)
    .join('');
  */
}

function getButtonColor(type) {
  switch (type) {
    case 'Default': return '#333333';
    case 'Gold': return '#ffd700';
    case 'Diamond': return '#00b0ff';
    case 'Rainbow': return '#d500f9';
    case 'Toxic': return '#9ACD32';
    case 'Chocolate': return '#D2691E';
    case 'Other': return '#888888';
    default: return '#333333';
  }
}

renderSelected();
updateAll();