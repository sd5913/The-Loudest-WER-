// Translate presentation text in place so the audio engine and form state keep running.
(() => {
  const picker = document.querySelector('.brand-languages');
  const dictionaries = {
    'zh-CN': new Map(Object.entries(window.WERChinese)),
    'zh-Hant': new Map(Object.entries(window.WERTraditional))
  };
  const originals = new WeakMap();
  const attrs = ['aria-label', 'title', 'placeholder'];
  const skip = 'script,style,input:not([placeholder]):not([aria-label]),[contenteditable=true],[translate=no],.track-name strong,#vinylTitle,.recent-song b,.saved-voice small';
  const key = 'wer-interface-language';
  let language = 'en';
  try {
    const stored = localStorage.getItem(key);
    if (Object.hasOwn(dictionaries, stored)) language = stored;
  } catch {}

  function refreshLinks(root) {
    const links = root.querySelectorAll?.('a[href]') || [];
    for (const link of links) {
      const url = new URL(link.getAttribute('href'), location.href);
      if (url.origin !== location.origin || !/\/(index|studio|pets|collection|gallery)\.html$/.test(url.pathname)) continue;
      if (url.searchParams.get('ui') === 'pet-library2') continue;
      url.searchParams.set('ui', 'pet-library2');
      link.setAttribute('href', url.pathname + url.search + url.hash);
    }
  }
  refreshLinks(document);
  window.addEventListener('pageshow', () => {
    try {
      const stored = localStorage.getItem(key);
      language = Object.hasOwn(dictionaries, stored) ? stored : 'en';
    } catch {}
    apply();
  });

  function phrase(source) {
    const words = dictionaries[language];
    const traditional = language === 'zh-Hant';
    const saving = source.match(/^Saving pet (\d+) \/ (\d+)…$/);
    if (saving) return (traditional ? '正在儲存寵物 ' : '正在保存宠物 ') + saving[1] + ' / ' + saving[2] + '…';
    const savedPets = source.match(/^(\d+) pets saved to your account\. Save again after further edits\. Local deletions do not delete cloud copies\.$/);
    if (savedPets) return savedPets[1] + (traditional ? ' 隻寵物已儲存至帳號。修改後請再次儲存。刪除本機寵物不會刪除雲端副本。' : ' 只宠物已保存到账号。修改后请再次保存。删除本地宠物不会删除云端副本。');
    const restoredPets = source.match(/^(\d+) pets restored\. Select a pet and choose Edit to continue\.$/);
    if (restoredPets) return restoredPets[1] + (traditional ? ' 隻寵物已還原。選取寵物並點擊「編輯」即可繼續。' : ' 只宠物已恢复。选中宠物并点击「编辑」即可继续。');

    if (words.has(source)) return words.get(source);
    const parts = source.match(/^([^a-zA-Z0-9]*)([a-zA-Z].*?)([ ↗→✓]*)$/u);
    if (parts && words.has(parts[2])) return parts[1] + words.get(parts[2]) + parts[3];
    if (source.includes(' · ')) return source.split(' · ').map(phrase).join(' · ');
    const duration = source.match(/^about (.+)$/);
    if (duration) return (language === 'zh-Hant' ? '約 ' : '约 ') + duration[1].replace(/(\d+)m/g, '$1 分').replace(/(\d+)s/g, '$1 秒');
    const count = source.match(/^(\d+) (bars|beats|colors|pets|seconds)$/);
    if (count) return count[1] + ' ' + ({bars:language === 'zh-Hant' ? '小節' : '小节',beats:'拍',colors:'色',pets:language === 'zh-Hant' ? '隻寵物' : '只宠物',seconds:'秒'})[count[2]];
    return source;
  }

  function update(node, field, current) {
    if (!current) return;
    if (field === 'text' && node.parentElement?.closest('textarea')) return;
    const previous = originals.get(node)?.get(field);
    const source = previous && previous.output === current ? previous.source : current;
    const result = language !== 'en' ? source.replace(/\S(?:[\s\S]*\S)?/, phrase) : source;
    if (result === current) return;
    if (!originals.has(node)) originals.set(node, new Map());
    originals.get(node).set(field, {source, output: result});
    if (field === 'text') node.data = result;
    else node.setAttribute(field, result);
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement && !node.parentElement.closest(skip)) update(node, 'text', node.data);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest(skip)) return;
    for (const field of attrs) update(node, field, node.getAttribute(field));
    // Options without an explicit value derive their submitted value from their label.
    if (node.tagName === 'OPTION' && !node.hasAttribute('value')) node.value = node.text;
    if (node.matches('textarea,input')) return;
    for (const child of node.childNodes) visit(child);
  }

  function apply() {
    document.documentElement.lang = language;
    for (const button of picker.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.lang === language));
    }
    visit(document.body);
    visit(document.querySelector('title'));
  }
  picker.addEventListener('click', event => {
    const button = event.target.closest('button[lang]');
    if (!button || button.lang === language) return;
    language = button.lang;
    try { localStorage.setItem(key, language); } catch {}
    apply();
  });
  apply();
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'childList') refreshLinks(record.target);
    }
    if (language === 'en') return;
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach(visit);
      else if (record.type === 'attributes') {
        if (!record.target.closest(skip)) update(record.target, record.attributeName, record.target.getAttribute(record.attributeName));
      } else visit(record.target);
    }
  });
  observer.observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attrs});
  observer.observe(document.querySelector('title'), {childList:true, subtree:true, characterData:true});
})();
