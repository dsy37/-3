const animeData = [
  {
    id: 1,
    title: '进击的巨人',
    category: 'action',
    categoryName: '热血战斗',
    categoryIcon: '⚔️',
    description: '人类被巨人包围，主角艾伦为了自由而战斗，揭开世界的真相。这是一部充满热血与感动的史诗级作品，剧情紧凑，反转惊人，深刻探讨了人性与自由的意义。',
    rating: 9.8,
    year: '2013-2023',
    episodes: 87,
    studio: 'WIT Studio',
    highlights: ['剧情紧凑，反转惊人', '战斗场面震撼', '深刻的人性探讨', '史诗级的故事架构'],
    tags: ['热血', '战斗', '悬疑', '剧情'],
    image: 'gradient-purple',
    likes: 12580,
    favorites: 8920
  },
  {
    id: 2,
    title: '鬼灭之刃',
    category: 'action',
    categoryName: '热血战斗',
    categoryIcon: '🗡️',
    description: '炭治郎为救变成鬼的妹妹踏上斩鬼之路，与伙伴们共同战斗。Ufotable顶级制作，每一帧都是艺术品，兄妹情深感人至深。',
    rating: 9.6,
    year: '2019-至今',
    episodes: 44,
    studio: 'Ufotable',
    highlights: ['画面精美，打斗华丽', '兄妹情深，感人至深', '音乐与画面完美结合', '角色成长令人动容'],
    tags: ['热血', '战斗', '冒险', '情感'],
    image: 'gradient-pink',
    likes: 10890,
    favorites: 7540
  },
  {
    id: 3,
    title: '魔法少女小圆',
    category: 'fantasy',
    categoryName: '奇幻冒险',
    categoryIcon: '🔮',
    description: '看似可爱的魔法少女背后，是残酷的现实和深刻的命运探讨。这部作品颠覆了传统魔法少女的认知，在可爱外表下隐藏着令人深思的故事。',
    rating: 9.5,
    year: '2011',
    episodes: 12,
    studio: 'SHAFT',
    highlights: ['致郁系神作，颠覆认知', '音乐与画面完美结合', '深刻的哲学思考', '结局令人震撼'],
    tags: ['奇幻', '魔法', '致郁', '剧情'],
    image: 'gradient-cyan',
    likes: 7650,
    favorites: 5230
  },
  {
    id: 4,
    title: 'Re:从零开始的异世界生活',
    category: 'fantasy',
    categoryName: '奇幻冒险',
    categoryIcon: '🌟',
    description: '普通高中生穿越到异世界，拥有死亡回归的能力，为守护重要的人而战斗。设定新颖，剧情紧凑，角色塑造立体。',
    rating: 9.4,
    year: '2016-至今',
    episodes: 50,
    studio: 'White Fox',
    highlights: ['设定新颖，剧情紧凑', '角色塑造立体', '残酷的异世界生存', '展现人性光辉'],
    tags: ['奇幻', '穿越', '冒险', '剧情'],
    image: 'gradient-blue',
    likes: 9230,
    favorites: 6780
  },
  {
    id: 5,
    title: '银魂',
    category: 'comedy',
    categoryName: '轻松喜剧',
    categoryIcon: '🍜',
    description: '武士坂田银时在江户时代的搞笑日常，无厘头中带着热血与感动。永不完结的武士魂，笑中带泪的经典之作。',
    rating: 9.7,
    year: '2006-2018',
    episodes: 367,
    studio: 'Sunrise',
    highlights: ['无厘头搞笑，梗密集', '热血与感动并存', '角色个性鲜明', '永不完结的武士魂'],
    tags: ['喜剧', '武士', '日常', '热血'],
    image: 'gradient-orange',
    likes: 11450,
    favorites: 8210
  },
  {
    id: 6,
    title: '命运石之门',
    category: 'drama',
    categoryName: '深刻剧情',
    categoryIcon: '⏳',
    description: '天才少年冈部伦太郎发明时间机器，在无数次时间线跳跃中寻找命运的真相。严谨的时间线设定，情感与逻辑完美结合。',
    rating: 9.9,
    year: '2011',
    episodes: 24,
    studio: 'WHITE FOX',
    highlights: ['严谨的时间线设定', '情感与逻辑完美结合', '烧脑神作', '结局令人回味无穷'],
    tags: ['科幻', '时间旅行', '悬疑', '剧情'],
    image: 'gradient-indigo',
    likes: 13890,
    favorites: 9560
  },
  {
    id: 7,
    title: '寄生兽',
    category: 'drama',
    categoryName: '深刻剧情',
    categoryIcon: '🦠',
    description: '寄生生物入侵地球，高中生泉新一与寄生兽共存，探讨人性与生存。惊悚中带着温情，重新审视生命意义。',
    rating: 9.3,
    year: '2014-2015',
    episodes: 24,
    studio: 'Madhouse',
    highlights: ['深刻的人性探讨', '节奏紧凑，引人深思', '独特的世界观', '角色成长真实'],
    tags: ['科幻', '惊悚', '人性', '剧情'],
    image: 'gradient-green',
    likes: 6780,
    favorites: 4890
  },
  {
    id: 8,
    title: '钢之炼金术师FA',
    category: 'action',
    categoryName: '热血战斗',
    categoryIcon: '⚗️',
    description: '爱德华兄弟为恢复身体踏上寻找贤者之石的旅程。完美的剧情结构，深刻的主题探讨，被誉为神作。',
    rating: 9.8,
    year: '2009-2010',
    episodes: 64,
    studio: 'Bones',
    highlights: ['完美的剧情结构', '深刻的主题探讨', '角色刻画细腻', '结局圆满'],
    tags: ['热血', '冒险', '奇幻', '剧情'],
    image: 'gradient-red',
    likes: 14230,
    favorites: 10120
  }
];

let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';
let currentAnime = null;

const categoryColors = {
  action: { border: 'border-orange-500/30', badge: 'bg-orange-500/90', header: 'text-orange-400', gradient: 'from-orange-500/50' },
  fantasy: { border: 'border-purple-500/30', badge: 'bg-purple-500/90', header: 'text-purple-400', gradient: 'from-purple-500/50' },
  comedy: { border: 'border-cyan-500/30', badge: 'bg-cyan-500/90', header: 'text-cyan-400', gradient: 'from-cyan-500/50' },
  drama: { border: 'border-pink-500/30', badge: 'bg-pink-500/90', header: 'text-pink-400', gradient: 'from-pink-500/50' }
};

const gradientClasses = {
  'gradient-purple': 'bg-gradient-to-br from-purple-600 via-purple-800 to-indigo-900',
  'gradient-pink': 'bg-gradient-to-br from-pink-500 via-rose-600 to-red-700',
  'gradient-cyan': 'bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600',
  'gradient-blue': 'bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-600',
  'gradient-orange': 'bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-600',
  'gradient-indigo': 'bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700',
  'gradient-green': 'bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600',
  'gradient-red': 'bg-gradient-to-br from-red-500 via-rose-600 to-pink-700'
};

function init() {
  loadUserData();
  setupEventListeners();
  renderAnime();
}

function loadUserData() {
  const savedData = localStorage.getItem('animeUserData');
  if (savedData) {
    window.animeUserData = JSON.parse(savedData);
  } else {
    window.animeUserData = {
      likes: {},
      favorites: {},
      comments: {}
    };
  }
}

function saveUserData() {
  localStorage.setItem('animeUserData', JSON.stringify(window.animeUserData));
}

function setupEventListeners() {
  document.getElementById('search-input').addEventListener('input', handleSearch);
  
  document.getElementById('filter-all').addEventListener('click', () => setFilter('all'));
  document.getElementById('filter-action').addEventListener('click', () => setFilter('action'));
  document.getElementById('filter-fantasy').addEventListener('click', () => setFilter('fantasy'));
  document.getElementById('filter-comedy').addEventListener('click', () => setFilter('comedy'));
  document.getElementById('filter-drama').addEventListener('click', () => setFilter('drama'));
  
  document.getElementById('sort-select').addEventListener('change', handleSort);
  
  document.getElementById('close-modal').addEventListener('click', closeModal);
  document.getElementById('modal-like').addEventListener('click', handleModalLike);
  document.getElementById('modal-favorite').addEventListener('click', handleModalFavorite);
  document.getElementById('submit-comment').addEventListener('click', submitComment);
  document.getElementById('comment-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitComment();
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
  
  document.getElementById('detail-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('detail-modal')) closeModal();
  });
  
  setupScrollAnimation();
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
  
  const activeBtn = document.getElementById(`filter-${filter}`);
  activeBtn.classList.remove('bg-gray-800/80', 'text-gray-300');
  activeBtn.classList.add('bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white');
  
  renderAnime();
}

function handleSort(e) {
  currentSort = e.target.value;
  renderAnime();
}

function filterAndSortAnime() {
  let filtered = [...animeData];
  
  if (currentFilter !== 'all') {
    filtered = filtered.filter(anime => anime.category === currentFilter);
  }
  
  if (searchQuery) {
    filtered = filtered.filter(anime => 
      anime.title.toLowerCase().includes(searchQuery) ||
      anime.description.toLowerCase().includes(searchQuery) ||
      anime.tags.some(tag => tag.toLowerCase().includes(searchQuery))
    );
  }
  
  switch (currentSort) {
    case 'name-asc':
      filtered.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
      break;
    case 'name-desc':
      filtered.sort((a, b) => b.title.localeCompare(a.title, 'zh-CN'));
      break;
    case 'rating-desc':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'rating-asc':
      filtered.sort((a, b) => a.rating - b.rating);
      break;
    case 'likes-desc':
      filtered.sort((a, b) => b.likes - a.likes);
      break;
  }
  
  return filtered;
}

function renderAnime() {
  const container = document.getElementById('anime-container');
  const loading = document.getElementById('loading');
  
  loading.classList.remove('hidden');
  container.innerHTML = '';
  
  setTimeout(() => {
    const filteredAnime = filterAndSortAnime();
    
    if (filteredAnime.length === 0) {
      container.innerHTML = `
        <div class="text-center py-16">
          <span class="text-6xl">😢</span>
          <p class="text-gray-400 mt-4 text-lg">没有找到匹配的动漫</p>
          <p class="text-gray-500 mt-2">尝试调整搜索条件或筛选分类</p>
        </div>
      `;
      loading.classList.add('hidden');
      return;
    }
    
    const groupedByCategory = filteredAnime.reduce((acc, anime) => {
      if (!acc[anime.category]) {
        acc[anime.category] = [];
      }
      acc[anime.category].push(anime);
      return acc;
    }, {});
    
    Object.keys(groupedByCategory).forEach(category => {
      const animesInCategory = groupedByCategory[category];
      const firstAnime = animesInCategory[0];
      const colors = categoryColors[category];
      
      const section = document.createElement('section');
      section.className = 'mb-16';
      
      section.innerHTML = `
        <div class="flex items-center gap-3 mb-8 category-header">
          <span class="text-2xl">${firstAnime.categoryIcon}</span>
          <h3 class="text-2xl md:text-3xl font-bold ${colors.header}">${firstAnime.categoryName}</h3>
          <div class="flex-1 h-px bg-gradient-to-r ${colors.gradient} to-transparent"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${animesInCategory.map((anime, index) => createAnimeCard(anime, index)).join('')}
        </div>
      `;
      
      container.appendChild(section);
    });
    
    loading.classList.add('hidden');
    
    setTimeout(() => {
      animateCards();
    }, 100);
  }, 300);
}

function createAnimeCard(anime, index) {
  const colors = categoryColors[anime.category];
  const gradientClass = gradientClasses[anime.image] || 'bg-gradient-to-br from-gray-600 to-gray-800';
  const isLiked = window.animeUserData.likes[anime.id];
  const isFavorited = window.animeUserData.favorites[anime.id];
  const finalLikes = isLiked ? anime.likes + 1 : anime.likes;
  const finalFavorites = isFavorited ? anime.favorites + 1 : anime.favorites;
  
  return `
    <div class="card-hover bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl overflow-hidden border ${colors.border} cursor-pointer lazy-hidden" 
         data-anime-id="${anime.id}" style="animation-delay: ${index * 0.1}s">
      <div class="relative group">
        <div class="${gradientClass} w-full h-48 card-image flex items-center justify-center overflow-hidden">
          <span class="text-8xl opacity-40 transform transition-transform duration-500 group-hover:scale-110">${anime.categoryIcon}</span>
          <div class="absolute inset-0 bg-gradient-to-br opacity-30" style="background: radial-gradient(circle at 30% 70%, rgba(255,255,255,0.1) 0%, transparent 50%)"></div>
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span class="text-4xl transform scale-0 group-hover:scale-100 transition-transform duration-300">👆</span>
        </div>
        <span class="${colors.badge} absolute top-3 right-3 px-3 py-1 rounded-full text-white text-sm font-medium tag-badge backdrop-blur-sm">
          ${anime.categoryIcon} ${anime.categoryName}
        </span>
        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span class="text-yellow-400 font-bold">⭐ ${anime.rating}</span>
          <div class="flex gap-2">
            <span class="${isLiked ? 'text-red-400' : 'text-white/80'}">❤️ ${finalLikes}</span>
            <span class="${isFavorited ? 'text-yellow-400' : 'text-white/80'}">⭐ ${finalFavorites}</span>
          </div>
        </div>
      </div>
      <div class="p-5">
        <h4 class="text-xl font-bold text-white mb-2">${anime.title}</h4>
        <p class="text-gray-400 text-sm mb-3 line-clamp-2">${anime.description}</p>
        <div class="flex flex-wrap gap-2 mb-4">
          ${anime.tags.map(tag => `<span class="px-2 py-1 bg-gray-800/50 rounded-full text-xs text-gray-300">${tag}</span>`).join('')}
        </div>
        <div class="flex items-center justify-between">
          <span class="text-gray-500 text-xs">${anime.studio} · ${anime.year}</span>
          <button class="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
            查看详情 →
          </button>
        </div>
      </div>
    </div>
  `;
}

function animateCards() {
  const cards = document.querySelectorAll('.lazy-hidden');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.remove('lazy-hidden');
      card.classList.add('animate-fade-in-up');
    }, index * 100);
  });
}

function setupScrollAnimation() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
  });
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-anime-id]');
  if (card) {
    const animeId = parseInt(card.dataset.animeId);
    openModal(animeId);
  }
});

function openModal(animeId) {
  currentAnime = animeData.find(a => a.id === animeId);
  if (!currentAnime) return;
  
  const modal = document.getElementById('detail-modal');
  const isLiked = window.animeUserData.likes[currentAnime.id];
  const isFavorited = window.animeUserData.favorites[currentAnime.id];
  
  const modalImage = document.getElementById('modal-image');
  const gradientClass = gradientClasses[currentAnime.image] || 'bg-gradient-to-br from-gray-600 to-gray-800';
  modalImage.className = `w-full h-64 ${gradientClass} flex items-center justify-center overflow-hidden relative`;
  modalImage.innerHTML = `
    <span class="text-9xl opacity-30">${currentAnime.categoryIcon}</span>
    <div class="absolute inset-0" style="background: radial-gradient(circle at 30% 70%, rgba(255,255,255,0.08) 0%, transparent 50%)"></div>
  `;
  document.getElementById('modal-title').textContent = currentAnime.title;
  document.getElementById('modal-rating').textContent = currentAnime.rating;
  document.getElementById('modal-year').textContent = currentAnime.year;
  document.getElementById('modal-description').textContent = currentAnime.description;
  document.getElementById('modal-episodes').textContent = currentAnime.episodes;
  document.getElementById('modal-studio').textContent = currentAnime.studio;
  document.getElementById('modal-likes').textContent = isLiked ? currentAnime.likes + 1 : currentAnime.likes;
  document.getElementById('modal-favorites').textContent = isFavorited ? currentAnime.favorites + 1 : currentAnime.favorites;
  
  const tagsContainer = document.getElementById('modal-tags');
  tagsContainer.innerHTML = currentAnime.tags.map(tag => 
    `<span class="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">${tag}</span>`
  ).join('');
  
  const highlightsContainer = document.getElementById('modal-highlights');
  highlightsContainer.innerHTML = currentAnime.highlights.map(highlight => 
    `<li class="flex items-start gap-2 text-gray-300">
      <span class="text-yellow-400">✨</span>
      <span>${highlight}</span>
    </li>`
  ).join('');
  
  const likeBtn = document.getElementById('modal-like');
  const favoriteBtn = document.getElementById('modal-favorite');
  likeBtn.className = `like-btn w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center ${isLiked ? 'text-red-400 liked' : 'text-gray-400'}`;
  favoriteBtn.className = `favorite-btn w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center ${isFavorited ? 'text-yellow-400 favorited' : 'text-gray-400'}`;
  
  renderComments();
  
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('detail-modal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function handleModalLike() {
  if (!currentAnime) return;
  
  const likeBtn = document.getElementById('modal-like');
  const isLiked = window.animeUserData.likes[currentAnime.id];
  
  if (isLiked) {
    delete window.animeUserData.likes[currentAnime.id];
    likeBtn.classList.remove('text-red-400', 'liked');
    likeBtn.classList.add('text-gray-400');
    document.getElementById('modal-likes').textContent = currentAnime.likes;
  } else {
    window.animeUserData.likes[currentAnime.id] = true;
    likeBtn.classList.remove('text-gray-400');
    likeBtn.classList.add('text-red-400', 'liked');
    document.getElementById('modal-likes').textContent = currentAnime.likes + 1;
  }
  
  saveUserData();
  updateCardLikes(currentAnime.id);
}

function handleModalFavorite() {
  if (!currentAnime) return;
  
  const favoriteBtn = document.getElementById('modal-favorite');
  const isFavorited = window.animeUserData.favorites[currentAnime.id];
  
  if (isFavorited) {
    delete window.animeUserData.favorites[currentAnime.id];
    favoriteBtn.classList.remove('text-yellow-400', 'favorited');
    favoriteBtn.classList.add('text-gray-400');
    document.getElementById('modal-favorites').textContent = currentAnime.favorites;
  } else {
    window.animeUserData.favorites[currentAnime.id] = true;
    favoriteBtn.classList.remove('text-gray-400');
    favoriteBtn.classList.add('text-yellow-400', 'favorited');
    document.getElementById('modal-favorites').textContent = currentAnime.favorites + 1;
  }
  
  saveUserData();
  updateCardFavorites(currentAnime.id);
}

function updateCardLikes(animeId) {
  const card = document.querySelector(`[data-anime-id="${animeId}"]`);
  if (card) {
    const anime = animeData.find(a => a.id === animeId);
    const isLiked = window.animeUserData.likes[animeId];
    const likes = isLiked ? anime.likes + 1 : anime.likes;
    const likeElement = card.querySelector('.text-red-400, .text-white\\/80');
    if (likeElement) {
      likeElement.textContent = `❤️ ${likes}`;
      likeElement.className = isLiked ? 'text-red-400' : 'text-white/80';
    }
  }
}

function updateCardFavorites(animeId) {
  const card = document.querySelector(`[data-anime-id="${animeId}"]`);
  if (card) {
    const anime = animeData.find(a => a.id === animeId);
    const isFavorited = window.animeUserData.favorites[animeId];
    const favorites = isFavorited ? anime.favorites + 1 : anime.favorites;
    const favoriteElement = card.querySelector('.text-yellow-400');
    if (favoriteElement) {
      favoriteElement.textContent = `⭐ ${favorites}`;
    }
  }
}

function renderComments() {
  const container = document.getElementById('comments-container');
  const comments = window.animeUserData.comments[currentAnime.id] || [];
  
  if (comments.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-gray-500">
        暂无评论，快来发表第一条评论吧！
      </div>
    `;
    return;
  }
  
  container.innerHTML = comments.map((comment, index) => `
    <div class="bg-gray-800/50 rounded-xl p-4 animate-fade-in-up" style="animation-delay: ${index * 0.1}s">
      <div class="flex items-start gap-3">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          ${comment.userName.charAt(0)}
        </div>
        <div class="flex-1">
          <div class="flex items-center justify-between">
            <span class="text-white font-medium">${comment.userName}</span>
            <span class="text-gray-500 text-xs">${formatTime(comment.timestamp)}</span>
          </div>
          <p class="text-gray-300 mt-1">${comment.content}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function submitComment() {
  const input = document.getElementById('comment-input');
  const content = input.value.trim();
  
  if (!content || !currentAnime) return;
  
  if (!window.animeUserData.comments[currentAnime.id]) {
    window.animeUserData.comments[currentAnime.id] = [];
  }
  
  const comment = {
    id: Date.now(),
    content,
    userName: '游客' + Math.floor(Math.random() * 1000),
    timestamp: Date.now()
  };
  
  window.animeUserData.comments[currentAnime.id].push(comment);
  saveUserData();
  
  input.value = '';
  renderComments();
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

document.addEventListener('DOMContentLoaded', init);