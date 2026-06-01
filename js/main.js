const animeData = [
  { id: 1, title: '进击的巨人', category: 'action', categoryName: '热血战斗', categoryIcon: '⚔️', description: '人类被巨人包围，主角艾伦为了自由而战斗，揭开世界的真相。', rating: 9.8, year: '2013-2023', studio: 'WIT Studio', tags: ['热血', '战斗', '悬疑', '剧情'], image: 'gradient-purple', likes: 12580, favorites: 8920 },
  { id: 2, title: '鬼灭之刃', category: 'action', categoryName: '热血战斗', categoryIcon: '🗡️', description: '炭治郎为救变成鬼的妹妹踏上斩鬼之路，与伙伴们共同战斗。', rating: 9.6, year: '2019-至今', studio: 'Ufotable', tags: ['热血', '战斗', '冒险', '情感'], image: 'gradient-pink', likes: 10890, favorites: 7540 },
  { id: 3, title: '魔法少女小圆', category: 'fantasy', categoryName: '奇幻冒险', categoryIcon: '🔮', description: '看似可爱的魔法少女背后，是残酷的现实和深刻的命运探讨。', rating: 9.5, year: '2011', studio: 'SHAFT', tags: ['奇幻', '魔法', '致郁', '剧情'], image: 'gradient-cyan', likes: 7650, favorites: 5230 },
  { id: 4, title: 'Re:从零开始的异世界生活', category: 'fantasy', categoryName: '奇幻冒险', categoryIcon: '🌟', description: '普通高中生穿越到异世界，拥有死亡回归的能力，为守护重要的人而战斗。', rating: 9.4, year: '2016-至今', studio: 'White Fox', tags: ['奇幻', '穿越', '冒险', '剧情'], image: 'gradient-blue', likes: 9230, favorites: 6780 },
  { id: 5, title: '银魂', category: 'comedy', categoryName: '轻松喜剧', categoryIcon: '🍜', description: '武士坂田银时在江户时代的搞笑日常，无厘头中带着热血与感动。', rating: 9.7, year: '2006-2018', studio: 'Sunrise', tags: ['喜剧', '武士', '日常', '热血'], image: 'gradient-orange', likes: 11450, favorites: 8210 },
  { id: 6, title: '命运石之门', category: 'drama', categoryName: '深刻剧情', categoryIcon: '⏳', description: '天才少年冈部伦太郎发明时间机器，在无数次时间线跳跃中寻找命运的真相。', rating: 9.9, year: '2011', studio: 'WHITE FOX', tags: ['科幻', '时间旅行', '悬疑', '剧情'], image: 'gradient-indigo', likes: 13890, favorites: 9560 },
  { id: 7, title: '寄生兽', category: 'drama', categoryName: '深刻剧情', categoryIcon: '🦠', description: '寄生生物入侵地球，高中生泉新一与寄生兽共存，探讨人性与生存。', rating: 9.3, year: '2014-2015', studio: 'Madhouse', tags: ['科幻', '惊悚', '人性', '剧情'], image: 'gradient-green', likes: 6780, favorites: 4890 },
  { id: 8, title: '钢之炼金术师FA', category: 'action', categoryName: '热血战斗', categoryIcon: '⚗️', description: '爱德华兄弟为恢复身体踏上寻找贤者之石的旅程。', rating: 9.8, year: '2009-2010', studio: 'Bones', tags: ['热血', '冒险', '奇幻', '剧情'], image: 'gradient-red', likes: 14230, favorites: 10120 },
  { id: 9, title: '全职猎人', category: 'action', categoryName: '热血战斗', categoryIcon: '🎯', description: '小杰为寻找父亲踏上猎人之路，与伙伴们展开冒险。', rating: 9.7, year: '1999-2014', studio: 'Madhouse', tags: ['热血', '冒险', '战斗', '成长'], image: 'gradient-yellow', likes: 10560, favorites: 7890 },
  { id: 10, title: '海贼王', category: 'action', categoryName: '热血战斗', categoryIcon: '🏴‍☠️', description: '路飞带领草帽海贼团寻找传说中的One Piece，成为海贼王。', rating: 9.6, year: '1999-至今', studio: 'Toei Animation', tags: ['热血', '冒险', '友情', '梦想'], image: 'gradient-blue', likes: 15680, favorites: 11230 },
  { id: 11, title: '火影忍者', category: 'action', categoryName: '热血战斗', categoryIcon: '🔥', description: '鸣人从孤儿成长为拯救世界的英雄，讲述了火之意志的传承。', rating: 9.5, year: '2002-2017', studio: 'Studio Pierrot', tags: ['热血', '忍者', '成长', '友情'], image: 'gradient-orange', likes: 14320, favorites: 10560 },
  { id: 12, title: '一拳超人', category: 'comedy', categoryName: '轻松喜剧', categoryIcon: '👊', description: '埼玉通过努力成为最强英雄，但无敌的人生却充满空虚。', rating: 9.4, year: '2015-2019', studio: 'Madhouse', tags: ['喜剧', '战斗', '英雄', '搞笑'], image: 'gradient-cyan', likes: 9870, favorites: 6780 },
  { id: 13, title: '东京喰种', category: 'drama', categoryName: '深刻剧情', categoryIcon: '🦷', description: '金木研被改造为半喰种，在人类与喰种的夹缝中挣扎求生。', rating: 9.2, year: '2014-2018', studio: 'Studio Pierrot', tags: ['黑暗', '战斗', '人性', '剧情'], image: 'gradient-red', likes: 8650, favorites: 5430 },
  { id: 14, title: '夏目友人帐', category: 'fantasy', categoryName: '奇幻冒险', categoryIcon: '🐱', description: '夏目贵志继承祖母的友人帐，与猫咪老师一起归还妖怪的名字。', rating: 9.5, year: '2008-2021', studio: "Brain's Base", tags: ['治愈', '妖怪', '奇幻', '日常'], image: 'gradient-green', likes: 8230, favorites: 6120 },
  { id: 15, title: '咒术回战', category: 'action', categoryName: '热血战斗', categoryIcon: '🔮', description: '虎杖悠仁吞下宿傩的手指，成为咒术师与诅咒战斗。', rating: 9.5, year: '2020-至今', studio: 'MAPPA', tags: ['热血', '战斗', '咒术', '冒险'], image: 'gradient-purple', likes: 12150, favorites: 8670 }
];

let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';

const categoryColors = {
  action: { border: 'border-orange-500/30', badge: 'bg-orange-500/90', header: 'text-orange-400' },
  fantasy: { border: 'border-purple-500/30', badge: 'bg-purple-500/90', header: 'text-purple-400' },
  comedy: { border: 'border-cyan-500/30', badge: 'bg-cyan-500/90', header: 'text-cyan-400' },
  drama: { border: 'border-pink-500/30', badge: 'bg-pink-500/90', header: 'text-pink-400' }
};

const gradientClasses = {
  'gradient-purple': 'bg-gradient-to-br from-purple-600 via-purple-800 to-indigo-900',
  'gradient-pink': 'bg-gradient-to-br from-pink-500 via-rose-600 to-red-700',
  'gradient-cyan': 'bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600',
  'gradient-blue': 'bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-600',
  'gradient-orange': 'bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-600',
  'gradient-indigo': 'bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700',
  'gradient-green': 'bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600',
  'gradient-red': 'bg-gradient-to-br from-red-500 via-rose-600 to-pink-700',
  'gradient-yellow': 'bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600'
};

function init() {
  loadUserData();
  renderAnime();
  setupEventListeners();
}

function loadUserData() {
  const savedData = localStorage.getItem('animeUserData');
  if (savedData) {
    try { window.animeUserData = JSON.parse(savedData); }
    catch(e) { window.animeUserData = { likes: {}, favorites: {} }; }
  } else {
    window.animeUserData = { likes: {}, favorites: {} };
  }
}

function setupEventListeners() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.addEventListener('input', handleSearch);

  const filters = ['all', 'action', 'fantasy', 'comedy', 'drama'];
  filters.forEach(f => {
    const btn = document.getElementById('filter-' + f);
    if (btn) btn.addEventListener('click', () => setFilter(f));
  });

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.addEventListener('change', handleSort);
}

function handleSearch(e) {
  searchQuery = e.target.value.toLowerCase();
  renderAnime();
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white');
    btn.classList.add('bg-gray-800/80', 'text-gray-300');
  });
  const activeBtn = document.getElementById('filter-' + filter);
  if (activeBtn) {
    activeBtn.classList.remove('bg-gray-800/80', 'text-gray-300');
    activeBtn.classList.add('bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white');
  }
  renderAnime();
}

function handleSort(e) {
  currentSort = e.target.value;
  renderAnime();
}

function filterAndSortAnime() {
  let filtered = animeData.slice();
  if (currentFilter !== 'all') {
    filtered = filtered.filter(a => a.category === currentFilter);
  }
  if (searchQuery) {
    filtered = filtered.filter(a =>
      a.title.toLowerCase().indexOf(searchQuery) >= 0 ||
      a.description.toLowerCase().indexOf(searchQuery) >= 0 ||
      a.tags.some(t => t.toLowerCase().indexOf(searchQuery) >= 0)
    );
  }
  if (currentSort === 'name-asc') filtered.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
  else if (currentSort === 'name-desc') filtered.sort((a, b) => b.title.localeCompare(a.title, 'zh-CN'));
  else if (currentSort === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);
  else if (currentSort === 'rating-asc') filtered.sort((a, b) => a.rating - b.rating);
  else if (currentSort === 'likes-desc') filtered.sort((a, b) => b.likes - a.likes);
  return filtered;
}

function renderAnime() {
  const container = document.getElementById('anime-container');
  if (!container) return;
  container.innerHTML = '';
  const filteredAnime = filterAndSortAnime();
  if (filteredAnime.length === 0) {
    container.innerHTML = '<div class="text-center py-16"><span class="text-6xl">😢</span><p class="text-gray-400 mt-4 text-lg">没有找到匹配的动漫</p></div>';
    return;
  }
  const groupedByCategory = {};
  filteredAnime.forEach(anime => {
    if (!groupedByCategory[anime.category]) groupedByCategory[anime.category] = [];
    groupedByCategory[anime.category].push(anime);
  });
  Object.keys(groupedByCategory).forEach(category => {
    const animes = groupedByCategory[category];
    const first = animes[0];
    const colors = categoryColors[category];
    const section = document.createElement('section');
    section.className = 'mb-12';
    let cardsHtml = '';
    animes.forEach(anime => { cardsHtml += createAnimeCard(anime); });
    section.innerHTML = '<div class="flex items-center gap-3 mb-6"><span class="text-2xl">' + first.categoryIcon + '</span><h3 class="text-2xl font-bold ' + colors.header + '">' + first.categoryName + '</h3><div class="flex-1 h-px bg-gradient-to-r from-purple-500/50 to-transparent"></div></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">' + cardsHtml + '</div>';
    container.appendChild(section);
  });
}

function createAnimeCard(anime) {
  const colors = categoryColors[anime.category];
  const gradientClass = gradientClasses[anime.image] || 'bg-gradient-to-br from-gray-600 to-gray-800';
  return '<div class="bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl overflow-hidden border ' + colors.border + ' cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl animate-fade-in-up">' +
    '<div class="relative group">' +
      '<div class="' + gradientClass + ' w-full h-44 flex items-center justify-center overflow-hidden">' +
        '<span class="text-7xl opacity-40 transform transition-transform duration-500 group-hover:scale-110">' + anime.categoryIcon + '</span>' +
      '</div>' +
      '<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>' +
      '<span class="' + colors.badge + ' absolute top-2 right-2 px-2 py-1 rounded-full text-white text-xs font-medium">' + anime.categoryName + '</span>' +
      '<div class="absolute bottom-2 left-2 right-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">' +
        '<span class="text-yellow-400 font-bold">⭐ ' + anime.rating + '</span>' +
        '<div class="flex gap-2 text-sm">' +
          '<span class="text-white/80">❤️ ' + anime.likes + '</span>' +
          '<span class="text-white/80">⭐ ' + anime.favorites + '</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="p-4">' +
      '<h4 class="text-lg font-bold text-white mb-2">' + anime.title + '</h4>' +
      '<p class="text-gray-400 text-sm mb-3" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">' + anime.description + '</p>' +
      '<div class="flex flex-wrap gap-1.5 mb-3">' +
        anime.tags.map(function(tag) { return '<span class="px-2 py-0.5 bg-gray-800/50 rounded-full text-xs text-gray-300">' + tag + '</span>'; }).join('') +
      '</div>' +
      '<div class="flex items-center justify-between text-xs text-gray-500">' +
        '<span>' + anime.studio + '</span>' +
        '<span>' + anime.year + '</span>' +
      '</div>' +
    '</div>' +
  '</div>';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}