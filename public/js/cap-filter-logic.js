(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.CapFilterLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  const CARD_TOOLS = {
    pharmacy: ['dispensing', 'pio', 'fifo'],
    webapps: ['ruang-obat', 'tensi-care', 'kalarma'],
    content: ['canva', 'lakufarma', 'marketplace'],
    hosting: ['winfield', 'leader', 'breatodox'],
  };

  const DOMAIN_CARDS = {
    all: ['pharmacy', 'webapps', 'content', 'hosting'],
    pharmacy: ['pharmacy'],
    webapps: ['webapps'],
    creative: ['content', 'hosting'],
  };

  const TOOL_TO_CARD = Object.keys(CARD_TOOLS).reduce((acc, cardId) => {
    CARD_TOOLS[cardId].forEach((toolId) => {
      acc[toolId] = cardId;
    });
    return acc;
  }, {});

  const ALL_CARDS = DOMAIN_CARDS.all;
  const ALL_TOOLS = Object.keys(TOOL_TO_CARD);

  function resolveCapFilterState(selection) {
    const mode = selection && selection.mode === 'tool' ? 'tool' : 'domain';
    const rawValue = selection && typeof selection.value === 'string' ? selection.value : 'all';

    if (mode === 'tool' && TOOL_TO_CARD[rawValue]) {
      const cardId = TOOL_TO_CARD[rawValue];
      const domain = cardId === 'content' || cardId === 'hosting' ? 'creative' : cardId;
      return {
        isFiltering: true,
        mode: 'tool',
        activeDomain: domain,
        activeTool: rawValue,
        highlightedCards: [cardId],
        dimmedCards: ALL_CARDS.filter((c) => c !== cardId),
        matchedBadges: [rawValue],
        cardCount: 1,
        toolCount: 1,
      };
    }

    const domainKey = DOMAIN_CARDS[rawValue] ? rawValue : 'all';
    if (domainKey === 'all') {
      return {
        isFiltering: false,
        mode: 'domain',
        activeDomain: 'all',
        activeTool: null,
        highlightedCards: [],
        dimmedCards: [],
        matchedBadges: [],
        cardCount: ALL_CARDS.length,
        toolCount: ALL_TOOLS.length,
      };
    }

    const highlightedCards = DOMAIN_CARDS[domainKey].slice();
    const matchedBadges = highlightedCards.reduce((list, cardId) => {
      return list.concat(CARD_TOOLS[cardId] || []);
    }, []);

    return {
      isFiltering: true,
      mode: 'domain',
      activeDomain: domainKey,
      activeTool: null,
      highlightedCards,
      dimmedCards: ALL_CARDS.filter((c) => !highlightedCards.includes(c)),
      matchedBadges,
      cardCount: highlightedCards.length,
      toolCount: matchedBadges.length,
    };
  }

  function formatCapFilterStatus(state, lang) {
    const isEn = lang === 'en';
    if (!state || !state.isFiltering) {
      return isEn
        ? `${state ? state.cardCount : 4} PILLARS · ${state ? state.toolCount : 12} TOOLS ACTIVE`
        : `${state ? state.cardCount : 4} PILAR · ${state ? state.toolCount : 12} ALAT AKTIF`;
    }
    if (state.mode === 'tool') {
      return isEn ? '1 TOOL SPOTLIGHTED' : '1 ALAT DISOROT';
    }
    return isEn
      ? `${state.cardCount} ${state.cardCount === 1 ? 'PILLAR' : 'PILLARS'} · ${state.toolCount} TOOLS MATCHED`
      : `${state.cardCount} PILAR · ${state.toolCount} ALAT COCOK`;
  }

  return {
    CARD_TOOLS,
    DOMAIN_CARDS,
    TOOL_TO_CARD,
    resolveCapFilterState,
    formatCapFilterStatus,
  };
});
