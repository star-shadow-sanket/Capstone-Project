/**
 * THOUGHTSPACE BLOG — script.js  (Fixed & Complete)
 * Home + Trending nav, CRUD, Comments, Search, Filter, Likes, LocalStorage
 */
'use strict';

/* ═══════════════════════════════════════════════════
   1. SEED DATA  (12 posts, varied likes for trending)
   ═══════════════════════════════════════════════════ */
const SEED_POSTS = [
  {
    id:'p1', title:'The Future of Artificial Intelligence in Everyday Life',
    author:'Priya Sharma', category:'Technology',
    excerpt:'AI is no longer science fiction — it\'s reshaping how we cook, commute, and connect.',
    body:`Artificial intelligence has quietly embedded itself into the fabric of modern life. From the smart assistant on your phone to the recommendation engine on your favourite streaming service, AI is working behind the scenes in ways most of us barely notice.

What does this mean for the future? Researchers are exploring how AI can help doctors diagnose diseases earlier, how self-driving vehicles can reduce road accidents, and how language models can make education more accessible in remote corners of the world.

But with great power comes great responsibility. As AI becomes more capable, questions around bias, privacy, and the nature of human work become increasingly urgent.

The most optimistic scenario is a future where AI handles repetitive, dangerous, or data-intensive tasks, freeing humans to focus on creativity, empathy, and connection.`,
    color:'#1a1a2e', emoji:'🤖', date:'2026-04-10', likes:142, comments:[]
  },
  {
    id:'p2', title:'Why Slow Travel Is the New Luxury',
    author:'Marco Bellini', category:'Travel',
    excerpt:'Forget the 10-countries-in-10-days rush. Staying longer and seeing less is the richest experience of all.',
    body:`There is a growing movement among travellers who choose depth over breadth. Instead of ticking off landmarks from a checklist, slow travellers rent an apartment in one neighbourhood for a week, shop at local markets, and let the days unfold without a packed itinerary.

The benefits are subtle but profound. You begin to notice the rhythm of a place — when the cafes open, which streets come alive at night, how the light falls on the old stone buildings in the late afternoon.

Slow travel is also kinder to the environment. Fewer flights, more ground transport, and longer stays mean a significantly lower carbon footprint per trip.

When you are not rushing to the next destination, you actually arrive — not just in body, but in presence. And presence, it turns out, is the real luxury of travel.`,
    color:'#065f46', emoji:'🌍', date:'2026-04-08', likes:238, comments:[]
  },
  {
    id:'p3', title:'The Science of Deep Sleep: Why 8 Hours Isn\'t Enough',
    author:'Dr. Aisha Nwosu', category:'Health',
    excerpt:'It\'s not just how long you sleep — it\'s how deep. New research reveals the surprising mechanics of restorative rest.',
    body:`For decades we have been told that eight hours of sleep is the golden standard. But sleep scientists are discovering that duration is only half the story. What matters just as much is sleep quality — specifically the time you spend in deep, slow-wave sleep.

During deep sleep, your brain flushes out metabolic waste products through the glymphatic system, consolidates memories, and triggers the release of growth hormone. Without enough deep sleep, even a full eight hours can leave you feeling foggy and fatigued.

So what disrupts deep sleep? Alcohol (even one drink), blue light exposure before bed, irregular schedules, and chronic stress are the biggest culprits.

Small changes — a consistent sleep schedule, a cooler bedroom, and limiting screens after 9pm — can dramatically improve sleep architecture.`,
    color:'#1e3a5f', emoji:'🌙', date:'2026-04-06', likes:361, comments:[]
  },
  {
    id:'p4', title:'How Street Food Culture Is Redefining Fine Dining',
    author:'Leila Chen', category:'Culture',
    excerpt:'Michelin stars are appearing on hawker stalls. The boundary between street food and gourmet cuisine has never been blurrier.',
    body:`When a Singapore hawker stall became the world's cheapest Michelin-starred restaurant, it sent shockwaves through the culinary world. Suddenly, the stuffy white-tablecloth definition of fine dining was being challenged from the most unexpected corner: a plastic stool and a $3 bowl of chicken rice.

Diners — especially younger ones — are increasingly interested in authenticity, craft, and story over formality and price. They want to know where their ingredients come from, who cooked the dish, and what tradition stands behind it.

Chefs who grew up cooking grandma's recipes in cramped kitchens are now celebrated at international food festivals. Techniques once dismissed as simple are being recognised as the result of decades of refinement.

Food has always been culture. What is changing is that the world is finally paying attention to whose culture it has been celebrating.`,
    color:'#533483', emoji:'🍜', date:'2026-04-04', likes:155, comments:[]
  },
  {
    id:'p5', title:'Mindful Minimalism: Living More With Less',
    author:'Ryo Tanaka', category:'Lifestyle',
    excerpt:'Minimalism isn\'t about owning nothing — it\'s about making room for everything that matters.',
    body:`When people hear minimalism they often picture stark white rooms with a single chair and no personality. But the minimalism gaining traction today is warmer, more human, and deeply intentional.

Mindful minimalism is less about aesthetics and more about attention. It asks: what are you giving your time, money, and energy to — and is it worth it?

The practice usually starts with physical clutter because it is the most visible. But the real transformation happens when you apply the same lens to your calendar, your relationships, and your digital life.

Paradoxically, removing things creates space — not emptiness, but possibility. A quieter home can hold more conversation. Less, lived fully, turns out to be more than enough.`,
    color:'#4a1942', emoji:'🪴', date:'2026-04-02', likes:89, comments:[]
  },
  {
    id:'p6', title:'Dark Matter: The Invisible Architect of the Universe',
    author:'Dr. Samuel Osei', category:'Science',
    excerpt:'It cannot be seen, touched, or measured directly — yet dark matter shapes every galaxy in existence.',
    body:`About 27% of the universe is made of something we cannot see, detect with any instrument, or interact with in any meaningful way. We call it dark matter, and without it, the universe as we know it would not exist.

The evidence for dark matter comes from gravity. Galaxies rotate in ways that cannot be explained by the visible matter they contain. The outer edges of galaxies spin just as fast as the inner regions — something that defies Newtonian physics unless a large, invisible mass is holding everything together.

Dark matter appears to provide the scaffolding on which galaxies form. In the early universe, slight overdensities of dark matter created gravitational wells that ordinary matter fell into, eventually forming stars and planets.

What is dark matter made of? We genuinely do not know. Candidates range from undiscovered particles called WIMPs to primordial black holes. Whatever it turns out to be, dark matter is perhaps the biggest reminder that we have barely begun to understand the universe.`,
    color:'#0f3460', emoji:'🌌', date:'2026-03-30', likes:474, comments:[]
  },
  {
    id:'p7', title:'10 JavaScript Tricks Every Developer Should Know in 2026',
    author:'Arjun Mehta', category:'Technology',
    excerpt:'From optional chaining to the Temporal API — these modern JS features will transform the way you write code.',
    body:`JavaScript has evolved dramatically over the past few years. Features that once required libraries or verbose workarounds are now part of the language itself. Here are ten tricks every developer should have in their toolkit.

Optional chaining (?.) lets you safely access nested properties without worrying about null or undefined. Nullish coalescing (??) provides a clean way to set default values. The Temporal API replaces the notoriously awkward Date object with a modern, immutable date/time system.

Structuring assignments with defaults, using Array.at() for negative indexing, and leveraging Object.fromEntries() for transforming maps to objects are all small but powerful improvements.

The best part? Most of these are already available in modern browsers with no build step required. Start using them today.`,
    color:'#1a1a2e', emoji:'💻', date:'2026-04-12', likes:512, comments:[]
  },
  {
    id:'p8', title:'The Mediterranean Diet: Why Scientists Keep Coming Back to It',
    author:'Dr. Sofia Martini', category:'Health',
    excerpt:'Olive oil, fresh vegetables, fish, and red wine in moderation — the science behind the world\'s most studied diet.',
    body:`The Mediterranean diet has been studied for over 60 years and the conclusion from researchers is remarkably consistent: it is one of the best dietary patterns for long-term health.

The diet is characterised by high consumption of fruits, vegetables, whole grains, legumes, nuts, and olive oil. Fish and seafood are eaten regularly. Red meat and processed foods are limited.

What makes it so effective? Scientists point to the anti-inflammatory properties of olive oil, the fibre from plant foods, and the omega-3 fatty acids from fish. Together they reduce the risk of heart disease, type 2 diabetes, and even cognitive decline.

Perhaps the most important thing about the Mediterranean diet is what it is not: it is not a rigid meal plan. It is a way of eating that emphasises whole foods, shared meals, and enjoyment — which may be why people actually stick to it.`,
    color:'#065f46', emoji:'🥗', date:'2026-04-11', likes:398, comments:[]
  },
  {
    id:'p9', title:'How to Build a Morning Routine That Actually Sticks',
    author:'Amara Okafor', category:'Lifestyle',
    excerpt:'Most morning routines fail by week two. Here\'s the psychology behind building habits that last for years.',
    body:`Everyone wants a great morning routine. Very few people have one that actually lasts. The problem is not motivation — it is design.

Most people design their morning routine based on what sounds impressive rather than what fits their actual life. A 5am wake-up, a cold shower, a workout, meditation, journaling, and a healthy breakfast sounds great in theory. In practice, missing one step feels like failure and the whole routine collapses.

The solution is to start with what behaviourists call a minimum viable routine. Pick two or three actions that you can complete in under 20 minutes. Do them every day for 30 days before adding anything new.

Habit stacking — attaching a new habit to an existing one — is one of the most effective techniques available. The key is consistency, not perfection. A 10-minute routine done every day beats an elaborate one done three times a week.`,
    color:'#8b1a1a', emoji:'☀️', date:'2026-04-09', likes:287, comments:[]
  },
  {
    id:'p10', title:'Why Every City Needs More Urban Green Spaces',
    author:'Nadia Volkov', category:'Science',
    excerpt:'Green spaces are not just beautiful — they reduce stress, lower temperatures, and improve air quality. Cities are finally listening.',
    body:`Urban green spaces — parks, gardens, tree-lined streets, rooftop gardens — have long been considered a luxury rather than a necessity. That thinking is rapidly changing.

Research consistently shows that access to nature in cities reduces cortisol levels, lowers blood pressure, and improves mental health outcomes. Even a 20-minute walk in a park has measurable effects on stress and anxiety.

Beyond individual health, green spaces cool cities through a process called evapotranspiration, reducing the urban heat island effect. They filter air pollutants, absorb rainwater reducing flood risk, and provide habitats for birds and insects.

Cities like Singapore, Copenhagen, and Medellín have become global models for urban greening. Their lesson: investing in green infrastructure is not an aesthetic choice. It is a public health strategy.`,
    color:'#1e3a5f', emoji:'🌿', date:'2026-04-07', likes:203, comments:[]
  },
  {
    id:'p11', title:'The Rise of Independent Bookshops in the Digital Age',
    author:'Fatima Al-Rashid', category:'Culture',
    excerpt:'Against all predictions, independent bookshops are thriving. Here\'s why readers are choosing local over online.',
    body:`When e-readers and online retailers emerged in the 2000s, many predicted the death of the independent bookshop. Two decades later, those predictions were wrong. In many cities, independent bookshops are not just surviving — they are thriving.

What changed? For one, readers discovered that the algorithmic recommendations of online retailers often feel hollow. Walking into a bookshop where a knowledgeable bookseller can say this book reminded me of a conversation I had last Tuesday offers something no algorithm can replicate.

Bookshops have also reinvented themselves as community hubs. Author readings, book clubs, children's storytimes, and philosophy cafes have turned bookshops into gathering places.

There is also a growing awareness of where money goes when you shop locally. When you buy from an independent bookshop, you are investing in your neighbourhood, not a distant warehouse.`,
    color:'#533483', emoji:'📚', date:'2026-04-05', likes:176, comments:[]
  },
  {
    id:'p12', title:'CSS Grid vs Flexbox: When to Use Which',
    author:'Kenji Watanabe', category:'Technology',
    excerpt:'Both are powerful layout tools — but they solve different problems. Here\'s a practical guide to choosing the right one.',
    body:`CSS Grid and Flexbox are both excellent layout tools and the debate over which to use is one of the most common questions in frontend development. The short answer: use both, for different things.

Flexbox is one-dimensional. It is ideal for laying out items along a single axis — either a row or a column. Navigation bars, button groups, card rows, and form elements are all natural fits for Flexbox.

CSS Grid is two-dimensional. It handles rows and columns simultaneously, making it the right choice for page-level layouts, complex card grids, and any design where you need elements to align across both axes.

A common pattern is to use Grid for the overall page layout and Flexbox for the components within it. The two tools complement each other beautifully. Stop thinking of it as a competition — think of it as a toolkit.`,
    color:'#0f3460', emoji:'🎨', date:'2026-04-03', likes:334, comments:[]
  }
];

const CATEGORIES = ['All','Technology','Lifestyle','Science','Culture','Travel','Health'];

/* ═══════════════════════════════════════════════════
   2. STATE
   ═══════════════════════════════════════════════════ */
let state = {
  posts:         [],
  likedPosts:    [],
  currentView:   'home',      // 'home' | 'trending'
  currentFilter: 'All',
  searchQuery:   '',
  currentPostId: null,
  editingPostId: null,
  selectedColor: '#1a1a2e'
};

/* ═══════════════════════════════════════════════════
   3. LOCAL STORAGE
   ═══════════════════════════════════════════════════ */
const LS_POSTS = 'ts_posts_v2';
const LS_LIKED = 'ts_liked_v2';

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(LS_POSTS);
    state.posts = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(SEED_POSTS));
    const liked = localStorage.getItem(LS_LIKED);
    state.likedPosts = liked ? JSON.parse(liked) : [];
  } catch {
    state.posts = JSON.parse(JSON.stringify(SEED_POSTS));
    state.likedPosts = [];
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(LS_POSTS, JSON.stringify(state.posts));
    localStorage.setItem(LS_LIKED, JSON.stringify(state.likedPosts));
  } catch(e) { console.warn('localStorage error:', e); }
}

/* ═══════════════════════════════════════════════════
   4. DOM HELPERS
   ═══════════════════════════════════════════════════ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function showToast(msg, ms = 3000) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(t._t);
  t._t = setTimeout(() => { t.hidden = true; }, ms);
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric' });
}

function readTime(body) {
  return Math.max(1, Math.ceil(body.split(/\s+/).length / 200));
}

function uid() {
  return 'p' + Date.now() + Math.random().toString(36).slice(2,6);
}

function avatarColor(name) {
  const c = ['#c0392b','#2980b9','#27ae60','#8e44ad','#e67e22','#16a085'];
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % c.length;
  return c[h];
}

function avatarInitials(name) {
  return name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0,2);
}

function parseBody(text) {
  return text.trim().split(/\n\n+/).map(p => `<p>${p.replace(/\n/g,'<br>')}</p>`).join('');
}

/* ═══════════════════════════════════════════════════
   5. NAV — set active tab
   ═══════════════════════════════════════════════════ */
function setActiveNav(view) {
  $$('.nav-tab').forEach(t => {
    const isActive = t.dataset.section === view;
    t.classList.toggle('active', isActive);
  });
}

/* ═══════════════════════════════════════════════════
   6. RENDER HELPERS
   ═══════════════════════════════════════════════════ */
function buildCardHTML(post, trendingBadge = false) {
  return `
    <article class="post-card reveal" role="listitem" tabindex="0"
      data-id="${post.id}" aria-label="${post.title}">
      <div class="card-cover" style="background:${post.color}">
        <span style="z-index:1;position:relative;">${post.emoji || '📝'}</span>
        <span class="card-category">${post.category}</span>
        ${trendingBadge ? '<span class="trending-badge">🔥 Trending</span>' : ''}
      </div>
      <div class="card-body">
        <h3 class="card-title">${post.title}</h3>
        <p class="card-excerpt">${post.excerpt}</p>
        <div class="card-meta">
          <span class="card-author">
            <span class="card-avatar" style="background:${avatarColor(post.author)}">${avatarInitials(post.author)}</span>
            ${post.author}
          </span>
          <span class="card-stats">
            <span class="card-read-time">📖 ${readTime(post.body)}m</span>
            <span class="card-likes">♥ ${post.likes}</span>
          </span>
        </div>
      </div>
    </article>`;
}

function attachCardClicks(container) {
  container.querySelectorAll('.post-card').forEach(card => {
    const open = () => openPost(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') open(); });
  });
}

/* ═══════════════════════════════════════════════════
   7. CATEGORY BAR
   ═══════════════════════════════════════════════════ */
function renderCategoryBar() {
  const bar = $('#category-bar');
  bar.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-tab${cat === state.currentFilter ? ' active' : ''}"
      data-cat="${cat}" role="tab" aria-selected="${cat === state.currentFilter}">
      ${cat}
    </button>`).join('');

  bar.querySelectorAll('.cat-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currentFilter = btn.dataset.cat;
      state.searchQuery   = '';
      $('#search-input').value = '';
      state.currentView   = 'home';
      setActiveNav('home');
      renderCategoryBar();
      renderBlogGrid();
    });
  });
}

/* ═══════════════════════════════════════════════════
   8. HOME VIEW — latest posts, filtered
   ═══════════════════════════════════════════════════ */
function renderBlogGrid() {
  const grid    = $('#blog-grid');
  const noRes   = $('#no-results');
  const heading = $('#section-heading');
  const count   = $('#post-count');

  let posts = [...state.posts].sort((a,b) => new Date(b.date) - new Date(a.date));

  if (state.currentFilter !== 'All') {
    posts = posts.filter(p => p.category === state.currentFilter);
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  heading.textContent = state.searchQuery
    ? `Results for "${state.searchQuery}"`
    : state.currentFilter !== 'All' ? state.currentFilter : 'Latest Posts';

  count.textContent = `${posts.length} post${posts.length !== 1 ? 's' : ''}`;

  if (!posts.length) { grid.innerHTML = ''; noRes.hidden = false; return; }
  noRes.hidden = true;

  grid.innerHTML = posts.map(p => buildCardHTML(p, false)).join('');
  observeReveal(grid.querySelectorAll('.reveal'));
  attachCardClicks(grid);
}

/* ═══════════════════════════════════════════════════
   9. TRENDING VIEW — sorted by likes, with badges
   ═══════════════════════════════════════════════════ */
function renderTrendingGrid() {
  const grid    = $('#blog-grid');
  const noRes   = $('#no-results');
  const heading = $('#section-heading');
  const count   = $('#post-count');

  const posts = [...state.posts].sort((a,b) => b.likes - a.likes);

  heading.innerHTML = '🔥 Trending Now';
  count.textContent = `${posts.length} post${posts.length !== 1 ? 's' : ''}`;
  noRes.hidden = true;

  grid.innerHTML = posts.map(p => buildCardHTML(p, true)).join('');
  observeReveal(grid.querySelectorAll('.reveal'));
  attachCardClicks(grid);
}

/* ═══════════════════════════════════════════════════
   10. HERO FEATURED
   ═══════════════════════════════════════════════════ */
function renderHeroFeatured() {
  const featured = [...state.posts].sort((a,b) => b.likes - a.likes)[0];
  const el = $('#hero-featured');
  if (!featured) { el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="featured-card" tabindex="0" data-id="${featured.id}" aria-label="Featured: ${featured.title}">
      <div class="featured-cover" style="background:${featured.color}">
        <span>${featured.emoji || '📝'}</span>
      </div>
      <div class="featured-body">
        <p class="featured-label">⭐ Most Popular</p>
        <h3 class="featured-title">${featured.title}</h3>
        <p class="featured-meta">${featured.author} · ${readTime(featured.body)} min read · ♥ ${featured.likes}</p>
      </div>
    </div>`;
  const card = el.querySelector('.featured-card');
  const open = () => openPost(card.dataset.id);
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') open(); });
}

/* ═══════════════════════════════════════════════════
   11. FOOTER CATS
   ═══════════════════════════════════════════════════ */
function renderFooterCats() {
  $('#footer-cats').innerHTML = CATEGORIES.filter(c=>c!=='All').map(c=>`<li><a href="#">${c}</a></li>`).join('');
}

/* ═══════════════════════════════════════════════════
   12. SINGLE POST VIEW
   ═══════════════════════════════════════════════════ */
function openPost(id) {
  const post = state.posts.find(p => p.id === id);
  if (!post) return;
  state.currentPostId = id;

  $('#main-content').hidden = true;
  $('#hero').hidden = true;
  $('#post-view').hidden = false;

  const isLiked = state.likedPosts.includes(id);
  const likeBtn = $('#pv-like-btn');
  likeBtn.className = 'icon-btn pv-like' + (isLiked ? ' liked' : '');
  likeBtn.innerHTML = `${isLiked ? '♥' : '♡'} <span id="pv-like-count">${post.likes}</span>`;

  $('#pv-content').innerHTML = `
    <div class="pv-post-cover" style="background:${post.color}">
      <span>${post.emoji || '📝'}</span>
    </div>
    <span class="pv-category">${post.category}</span>
    <h1 class="pv-title">${post.title}</h1>
    <div class="pv-meta">
      <span class="author-chip">
        <span class="card-avatar" style="background:${avatarColor(post.author)}">${avatarInitials(post.author)}</span>
        ${post.author}
      </span>
      <span>📅 ${formatDate(post.date)}</span>
      <span>📖 ${readTime(post.body)} min read</span>
      <span>💬 ${post.comments.length} comment${post.comments.length!==1?'s':''}</span>
    </div>
    <div class="pv-body">${parseBody(post.body)}</div>`;

  renderComments(post);
  window.scrollTo({ top:0, behavior:'smooth' });
}

function closePost() {
  $('#post-view').hidden    = true;
  $('#main-content').hidden = false;
  $('#hero').hidden         = false;
  state.currentPostId       = null;
}

/* ═══════════════════════════════════════════════════
   13. COMMENTS
   ═══════════════════════════════════════════════════ */
function renderComments(post) {
  $('#comments-count').textContent = post.comments.length;
  const list = $('#comments-list');
  if (!post.comments.length) {
    list.innerHTML = '<p style="color:var(--clr-muted);font-size:.9rem">No comments yet — be the first!</p>';
    return;
  }
  list.innerHTML = post.comments.map(c => `
    <div class="comment-item" role="listitem">
      <div class="comment-header">
        <span class="comment-author">${c.author}</span>
        <span class="comment-date">${formatDate(c.date)}</span>
      </div>
      <p class="comment-text">${c.text}</p>
    </div>`).join('');
}

function initCommentForm() {
  $('#comment-form').addEventListener('submit', e => {
    e.preventDefault();
    const author = $('#comment-author').value.trim();
    const text   = $('#comment-text').value.trim();
    const errEl  = $('#comment-err');
    if (!author || !text) { errEl.textContent = 'Please fill in your name and comment.'; return; }
    errEl.textContent = '';
    const post = state.posts.find(p => p.id === state.currentPostId);
    if (!post) return;
    post.comments.unshift({ author, text, date: new Date().toISOString().split('T')[0] });
    saveToStorage();
    renderComments(post);
    $('#comment-form').reset();
    showToast('✅ Comment posted!');
  });
}

/* ═══════════════════════════════════════════════════
   14. LIKE
   ═══════════════════════════════════════════════════ */
function initLike() {
  $('#pv-like-btn').addEventListener('click', () => {
    const id   = state.currentPostId;
    const post = state.posts.find(p => p.id === id);
    if (!post) return;
    const already = state.likedPosts.includes(id);
    if (already) {
      post.likes = Math.max(0, post.likes - 1);
      state.likedPosts = state.likedPosts.filter(l => l !== id);
    } else {
      post.likes++;
      state.likedPosts.push(id);
    }
    saveToStorage();
    const btn = $('#pv-like-btn');
    btn.className = 'icon-btn pv-like' + (!already ? ' liked' : '');
    btn.innerHTML = `${!already ? '♥' : '♡'} <span id="pv-like-count">${post.likes}</span>`;
    renderHeroFeatured();
  });
}

/* ═══════════════════════════════════════════════════
   15. DELETE
   ═══════════════════════════════════════════════════ */
function initDelete() {
  $('#pv-delete-btn').addEventListener('click', () => { $('#confirm-modal').hidden = false; });
  $('#confirm-cancel').addEventListener('click', () => { $('#confirm-modal').hidden = true; });
  $('#confirm-delete').addEventListener('click', () => {
    const id = state.currentPostId;
    state.posts = state.posts.filter(p => p.id !== id);
    saveToStorage();
    $('#confirm-modal').hidden = true;
    closePost();
    renderBlogGrid();
    renderHeroFeatured();
    showToast('🗑️ Post deleted.');
  });
}

/* ═══════════════════════════════════════════════════
   16. WRITE / EDIT MODAL
   ═══════════════════════════════════════════════════ */
function openWriteModal(postId = null) {
  state.editingPostId = postId;
  $('#modal-title').textContent  = postId ? 'Edit Post' : 'New Post';
  $('#publish-btn').textContent  = postId ? 'Save Changes' : 'Publish Post';

  $('#write-form').reset();
  clearFormErrors();
  state.selectedColor = '#1a1a2e';
  $$('.swatch').forEach(s => s.classList.toggle('active', s.dataset.color === state.selectedColor));

  if (postId) {
    const post = state.posts.find(p => p.id === postId);
    if (post) {
      $('#post-title').value    = post.title;
      $('#post-author').value   = post.author;
      $('#post-category').value = post.category;
      $('#post-excerpt').value  = post.excerpt;
      $('#post-body').value     = post.body;
      state.selectedColor = post.color;
      $$('.swatch').forEach(s => s.classList.toggle('active', s.dataset.color === post.color));
    }
  }

  $('#write-modal').hidden = false;
  setTimeout(() => $('#post-title').focus(), 50);
}

function closeWriteModal() {
  $('#write-modal').hidden = true;
  state.editingPostId = null;
  clearFormErrors();
}

function clearFormErrors() {
  $$('.form-err').forEach(e => e.textContent = '');
  $$('.form-group input,.form-group textarea,.form-group select').forEach(el => el.classList.remove('err'));
}

function validateWriteForm() {
  let valid = true;
  const check = (fid, eid, msg) => {
    const f = $(`#${fid}`), e = $(`#${eid}`);
    if (!f.value.trim()) { f.classList.add('err'); if(e) e.textContent = msg; valid = false; }
    else { f.classList.remove('err'); if(e) e.textContent = ''; }
  };
  check('post-title',   'title-err',   'Title is required.');
  check('post-author',  'author-err',  'Author name is required.');
  check('post-excerpt', 'excerpt-err', 'Excerpt is required.');
  check('post-body',    'body-err',    'Content is required.');
  const cat = $('#post-category'), catE = $('#category-err');
  if (!cat.value) { cat.classList.add('err'); catE.textContent = 'Please select a category.'; valid = false; }
  else { cat.classList.remove('err'); catE.textContent = ''; }
  return valid;
}

function initWriteForm() {
  $('#write-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!validateWriteForm()) return;

    const title    = $('#post-title').value.trim();
    const author   = $('#post-author').value.trim();
    const category = $('#post-category').value;
    const excerpt  = $('#post-excerpt').value.trim();
    const body     = $('#post-body').value.trim();
    const color    = state.selectedColor;
    const emojiMap = { Technology:'💻', Lifestyle:'🪴', Science:'🔬', Culture:'🎭', Travel:'🌍', Health:'💊' };
    const wasEditing = !!state.editingPostId;

    if (wasEditing) {
      const post = state.posts.find(p => p.id === state.editingPostId);
      if (post) {
        Object.assign(post, { title, author, category, excerpt, body, color, emoji: emojiMap[category]||'📝' });
        showToast('✅ Post updated!');
        if (state.currentPostId === state.editingPostId) openPost(state.editingPostId);
      }
    } else {
      state.posts.unshift({
        id: uid(), title, author, category, excerpt, body, color,
        emoji: emojiMap[category]||'📝',
        date: new Date().toISOString().split('T')[0],
        likes: 0, comments: []
      });
      showToast('🎉 Post published!');
    }

    saveToStorage();
    closeWriteModal();
    renderBlogGrid();
    renderHeroFeatured();
  });

  $('#color-swatches').addEventListener('click', e => {
    const s = e.target.closest('.swatch');
    if (!s) return;
    $$('.swatch').forEach(sw => sw.classList.remove('active'));
    s.classList.add('active');
    state.selectedColor = s.dataset.color;
  });
}

/* ═══════════════════════════════════════════════════
   17. SEARCH
   ═══════════════════════════════════════════════════ */
function initSearch() {
  const toggle   = $('#search-toggle');
  const wrap     = $('#search-bar-wrap');
  const input    = $('#search-input');
  const clearBtn = $('#search-clear');

  toggle.addEventListener('click', () => {
    const isOpen = !wrap.hidden;
    wrap.hidden = isOpen;
    toggle.setAttribute('aria-expanded', String(!isOpen));
    if (!isOpen) input.focus();
    else { input.value = ''; state.searchQuery = ''; renderBlogGrid(); }
  });

  clearBtn.addEventListener('click', () => {
    input.value = ''; state.searchQuery = ''; renderBlogGrid(); input.focus();
  });

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.searchQuery   = input.value.trim();
      state.currentFilter = 'All';
      state.currentView   = 'home';
      setActiveNav('home');
      renderCategoryBar();
      renderBlogGrid();
      if (state.searchQuery) {
        $('#blog-section').scrollIntoView({ behavior:'smooth', block:'start' });
      }
    }, 280);
  });
}

/* ═══════════════════════════════════════════════════
   18. NAVBAR + HOME + TRENDING
   ═══════════════════════════════════════════════════ */
function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks  = $('#nav-links');

  /* scroll effects */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    $('#back-to-top').classList.toggle('visible', window.scrollY > 500);
  }, { passive:true });

  /* mobile hamburger */
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  /* close hamburger on outside click */
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    }
  });

  /* logo → home */
  $('#logo-link').addEventListener('click', e => {
    e.preventDefault();
    goHome();
  });

  /* ── NAV TABS ── */
  $$('.nav-tab').forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();

      /* close mobile menu */
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';

      /* close post view if open */
      if (!$('#post-view').hidden) closePost();

      const section = tab.dataset.section;
      if (section === 'home')     goHome();
      if (section === 'trending') goTrending();
    });
  });
}

function goHome() {
  state.currentView   = 'home';
  state.currentFilter = 'All';
  state.searchQuery   = '';
  const inp = $('#search-input');
  if (inp) inp.value  = '';
  setActiveNav('home');
  renderCategoryBar();
  renderBlogGrid();
  window.scrollTo({ top:0, behavior:'smooth' });
}

function goTrending() {
  state.currentView   = 'trending';
  state.currentFilter = 'All';
  state.searchQuery   = '';
  const inp = $('#search-input');
  if (inp) inp.value  = '';
  setActiveNav('trending');
  renderCategoryBar();
  renderTrendingGrid();

  // Calculate exact scroll position of the blog section
  setTimeout(() => {
    const blogSection = $('#blog-section');
    const navHeight   = $('#navbar').offsetHeight;
    const filterBar   = $('.filter-section');
    const filterH     = filterBar ? filterBar.offsetHeight : 0;
    const top = blogSection.getBoundingClientRect().top + window.scrollY - navHeight - filterH - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  }, 50);
}

/* ═══════════════════════════════════════════════════
   19. MISC EVENTS
   ═══════════════════════════════════════════════════ */
function initMisc() {
  /* back button */
  $('#back-btn').addEventListener('click', () => {
    closePost();
    if (state.currentView === 'trending') renderTrendingGrid();
    else renderBlogGrid();
  });

  /* edit button in post view */
  $('#pv-edit-btn').addEventListener('click', () => openWriteModal(state.currentPostId));

  /* open write modal from nav & hero */
  ['open-write-modal','hero-write-btn'].forEach(id => {
    $('#' + id).addEventListener('click', () => openWriteModal());
  });

  /* close write modal */
  ['close-modal','cancel-modal'].forEach(id => {
    $('#' + id).addEventListener('click', closeWriteModal);
  });

  /* overlay backdrop closes modal */
  $$('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('mousedown', e => {
      if (e.target === overlay) {
        overlay.hidden = true;
        if (overlay.id === 'write-modal') { state.editingPostId = null; clearFormErrors(); }
      }
    });
  });

  /* stop clicks inside modal box from reaching overlay */
  $$('.modal-box').forEach(box => box.addEventListener('mousedown', e => e.stopPropagation()));

  /* ESC closes modals */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!$('#write-modal').hidden)   closeWriteModal();
      if (!$('#confirm-modal').hidden) $('#confirm-modal').hidden = true;
    }
  });

  /* hero explore button */
  $('#hero-read-btn').addEventListener('click', () => {
    const navHeight = $('#navbar').offsetHeight;
    const filterH   = $('.filter-section') ? $('.filter-section').offsetHeight : 0;
    const top = $('#blog-section').getBoundingClientRect().top + window.scrollY - navHeight - filterH - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  });

  /* clear filters button */
  $('#clear-filters-btn').addEventListener('click', () => {
    state.currentFilter = 'All';
    state.searchQuery   = '';
    $('#search-input').value = '';
    renderCategoryBar();
    renderBlogGrid();
  });

  /* newsletter */
  $('#nl-form').addEventListener('submit', e => {
    e.preventDefault();
    const email = $('#nl-email').value.trim();
    const msg   = $('#nl-msg');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.style.color = '#f87171'; msg.textContent = '⚠️ Please enter a valid email.'; return;
    }
    msg.style.color = '#4ade80'; msg.textContent = '✅ Subscribed! Check your inbox.';
    $('#nl-form').reset();
    setTimeout(() => { msg.textContent = ''; }, 5000);
  });

  /* back to top */
  $('#back-to-top').addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
}

/* ═══════════════════════════════════════════════════
   20. SCROLL REVEAL
   ═══════════════════════════════════════════════════ */
let revealObs;
function observeReveal(elements) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => el.classList.add('visible')); return;
  }
  if (!revealObs) {
    revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObs.unobserve(entry.target); }
      });
    }, { threshold:0.1, rootMargin:'0px 0px -50px 0px' });
  }
  elements.forEach(el => revealObs.observe(el));
}

function initReveal() { observeReveal($$('.reveal')); }

/* ═══════════════════════════════════════════════════
   21. BOOT
   ═══════════════════════════════════════════════════ */
function boot() {
  loadFromStorage();
  renderCategoryBar();
  renderBlogGrid();
  renderHeroFeatured();
  renderFooterCats();
  initReveal();
  initNavbar();
  initSearch();
  initWriteForm();
  initCommentForm();
  initLike();
  initDelete();
  initMisc();

  if (window.requestIdleCallback) {
    requestIdleCallback(() => {
      console.log('%c📰 ThoughtSpace Ready!', 'color:#c0392b;font-size:1.1rem;font-weight:bold');
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}