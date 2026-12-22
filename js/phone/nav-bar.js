// File: js/phone/nav-bar.js
// Translucent Android-style 3-button bottom navigation bar: Back (◁), Home (○), Recents (▢)
export function createPhoneNavBar(opts) {
  const {
    backBtn,
    homeBtn,
    recentsBtn,
    recentsOverlay,
    recentsList,
    appHistory,
    onResumeApp,
    onGoHome,
    onClosePhone,
  } = opts;

  let recentsOpen = false;

  function renderRecents() {
    if (!recentsList) return;
    const items = appHistory.getRecents();
    recentsList.innerHTML = '';
    if (items.length === 0) {
      recentsList.innerHTML = '<div class="recents-empty">No recent apps</div>';
      return;
    }
    for (const item of items) {
      const card = document.createElement('div');
      card.className = 'recent-card';
      card.innerHTML = `
        <button class="recent-card-main" type="button">
          <span class="recent-icon">${item.icon}</span>
          <span class="recent-title">${item.title}</span>
        </button>
        <button class="recent-close" type="button" aria-label="Close ${item.title}">×</button>
      `;
      card.querySelector('.recent-card-main').addEventListener('click', () => {
        setRecentsVisible(false);
        onResumeApp?.(item.id);
      });
      card.querySelector('.recent-close').addEventListener('click', (e) => {
        e.stopPropagation();
        appHistory.removeRecent(item.id);
        renderRecents();
      });
      recentsList.appendChild(card);
    }
  }

  function setRecentsVisible(show) {
    recentsOpen = !!show;
    recentsOverlay?.classList.toggle('hidden', !recentsOpen);
    if (recentsOpen) renderRecents();
  }

  backBtn?.addEventListener('click', () => {
    if (recentsOpen) {
      setRecentsVisible(false);
      return;
    }
    if (appHistory.getActive()) {
      const prev = appHistory.pop();
      if (prev) onResumeApp?.(prev.id, false);
      else onGoHome?.();
    } else {
      onClosePhone?.();
    }
  });

  homeBtn?.addEventListener('click', () => {
    setRecentsVisible(false);
    appHistory.clearActive();
    onGoHome?.();
  });

  recentsBtn?.addEventListener('click', () => {
    setRecentsVisible(!recentsOpen);
  });

  return {
    setRecentsVisible,
    isRecentsOpen: () => recentsOpen,
  };
}
