
import './style.css'

document.querySelector('#app').innerHTML = `
  <!-- Navbar -->
  <nav class="bg-white shadow px-5 py-3 flex items-center justify-between sticky top-0 z-50">
    <div class="flex items-center gap-3">
      <h1 class="text-3xl font-bold text-blue-600">facebook</h1>
      <input
        type="text"
        placeholder="Search Facebook"
        class="bg-gray-100 rounded-full px-4 py-2 outline-none w-56"
      />
    </div>

    <div class="hidden md:flex gap-12 text-2xl text-gray-500">
      <span class="text-blue-600 cursor-pointer">⌂</span>
      <span class="cursor-pointer">♧</span>
      <span class="cursor-pointer">▶</span>
      <span class="cursor-pointer">▦</span>
    </div>

    <div class="flex items-center gap-3">
      <div class="bg-gray-200 rounded-full p-2 cursor-pointer">☰</div>
      <div class="bg-gray-200 rounded-full p-2 cursor-pointer">🔔</div>
      <img src="https://i.pravatar.cc/40?img=12" class="w-10 h-10 rounded-full" />
    </div>
  </nav>

  <div class="flex justify-between gap-5 p-4">

    <!-- Left Sidebar -->
    <aside class="hidden lg:block w-64 shrink-0">
      <div class="space-y-5 font-semibold text-gray-700">
        <div class="flex items-center gap-3">
          <img src="https://i.pravatar.cc/40?img=12" class="w-9 h-9 rounded-full"/>
          Prudhvi
        </div>
        <p>👥 Friends</p>
        <p>🕒 Memories</p>
        <p>🔖 Saved</p>
        <p>👨‍👩‍👧 Groups</p>
        <p>🎥 Video</p>
        <p>🛒 Marketplace</p>
        <p>📅 Events</p>
        <p>⬇ See more</p>
      </div>
    </aside>

    <!-- Center Feed -->
    <main class="w-full max-w-2xl mx-auto">

      <!-- Stories -->
      <section class="grid grid-cols-4 gap-2 mb-5">
        <div class="bg-white rounded-xl overflow-hidden shadow h-48">
          <img src="https://picsum.photos/200/250?1" class="w-full h-32 object-cover"/>
          <p class="text-center text-sm font-semibold p-2">Create Story</p>
        </div>
        <div class="bg-white rounded-xl overflow-hidden shadow h-48">
          <img src="https://picsum.photos/200/250?2" class="w-full h-40 object-cover"/>
          <p class="text-center text-sm font-semibold">Ravi</p>
        </div>
        <div class="bg-white rounded-xl overflow-hidden shadow h-48">
          <img src="https://picsum.photos/200/250?3" class="w-full h-40 object-cover"/>
          <p class="text-center text-sm font-semibold">Rahul</p>
        </div>
        <div class="bg-white rounded-xl overflow-hidden shadow h-48">
          <img src="https://picsum.photos/200/250?4" class="w-full h-40 object-cover"/>
          <p class="text-center text-sm font-semibold">Jyothi</p>
        </div>
      </section>

      <!-- Create Post -->
      <section class="bg-white rounded-xl shadow p-4 mb-5">
        <div class="flex gap-3 items-center">
          <img src="https://i.pravatar.cc/40?img=12" class="w-10 h-10 rounded-full"/>
          <input
            id="postInput"
            type="text"
            placeholder="What's on your mind, Prudhvi?"
            class="bg-gray-100 rounded-full px-5 py-3 w-full outline-none"
          />
        </div>
        <hr class="my-4"/>
        <div class="flex justify-around text-gray-600 font-semibold">
          <button class="text-red-500">📹 Live video</button>
          <button class="text-green-600">🖼 Photo/video</button>
          <button class="text-yellow-500">😊 Feeling</button>
        </div>
        <button id="postBtn" class="bg-blue-600 text-white w-full rounded-lg py-2 mt-4 font-bold hover:bg-blue-700">
          Post
        </button>
      </section>

      <!-- News Feed -->
      <section id="feed" class="space-y-5">
        <article class="bg-white rounded-xl shadow p-4">
          <div class="flex items-center gap-3 mb-3">
            <img src="https://i.pravatar.cc/40?img=5" class="w-10 h-10 rounded-full"/>
            <div>
              <h3 class="font-bold">Ravi Kumar</h3>
              <p class="text-xs text-gray-500">2 hours ago · 🌎</p>
            </div>
          </div>
          <p class="mb-3">Enjoying a beautiful day! ❤️</p>
          <img src="https://picsum.photos/700/400?5" class="w-full rounded-lg"/>
          <div class="flex justify-between text-gray-500 text-sm py-3">
            <span>👍 120 Likes</span>
            <span>25 Comments</span>
          </div>
          <hr/>
          <div class="flex justify-around pt-3">
            <button class="likeBtn font-semibold text-gray-600">👍 Like</button>
            <button class="font-semibold text-gray-600">💬 Comment</button>
            <button class="font-semibold text-gray-600">↗ Share</button>
          </div>
        </article>
      </section>

    </main>

    <!-- Right Sidebar -->
    <aside class="hidden xl:block w-64 shrink-0">
      <h2 class="font-bold text-gray-500 mb-4">Sponsored</h2>
      <div class="flex items-center gap-3 mb-6">
        <img src="https://picsum.photos/100/100?6" class="w-24 h-20 rounded-lg object-cover"/>
        <p class="font-semibold text-sm">Discover something new!</p>
      </div>
      <hr class="mb-4"/>
      <h2 class="font-bold text-gray-500 mb-4">Contacts</h2>
      <div class="space-y-4">
        <p>🟢 Ravi Kumar</p>
        <p>🟢 Rahul Sharma</p>
        <p>🟢 Priya</p>
        <p>🟢 Suresh</p>
      </div>
    </aside>

  </div>
`

// Create Post functionality
const postBtn = document.querySelector('#postBtn')
const postInput = document.querySelector('#postInput')
const feed = document.querySelector('#feed')

postBtn.addEventListener('click', () => {
  const message = postInput.value.trim()

  if (!message) {
    alert('Please write something!')
    return
  }

  const post = document.createElement('article')
  post.className = 'bg-white rounded-xl shadow p-4'

  post.innerHTML = `
    <h3 class="font-bold mb-2">Prudhvi</h3>
    <p class="text-gray-700">${escapeHTML(message)}</p>
    <div class="flex justify-around pt-4 border-t mt-4">
      <button class="likeBtn font-semibold text-gray-600">👍 Like</button>
      <button class="font-semibold text-gray-600">💬 Comment</button>
      <button class="font-semibold text-gray-600">↗ Share</button>
    </div>
  `

  feed.prepend(post)
  postInput.value = ''
})

// Prevent HTML injection in user posts
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char])
}

// Like functionality
document.addEventListener('click', (event) => {
  if (event.target.classList.contains('likeBtn')) {
    event.target.classList.toggle('text-blue-600')
    event.target.classList.toggle('text-gray-600')
    event.target.textContent =
      event.target.classList.contains('text-blue-600') ? '👍 Liked' : '👍 Like'
  }
})

document.addEventListener('click', (event) => {
  const likeBtn = event.target.closest('.likeBtn');

  if (!likeBtn) return;

  const isLiked = likeBtn.dataset.liked === 'true';

  const countElement = likeBtn
    .closest('article')
    .querySelector('.likeCount');

  let count = Number(countElement.dataset.count);

  if (isLiked) {
    count--;
    likeBtn.dataset.liked = 'false';
    likeBtn.innerHTML = '👍 Like';
    likeBtn.classList.remove('text-blue-600');
    likeBtn.classList.add('text-gray-600');
  } else {
    count++;
    likeBtn.dataset.liked = 'true';
    likeBtn.innerHTML = '👍 Liked';
    likeBtn.classList.remove('text-gray-600');
    likeBtn.classList.add('text-blue-600');
  }

  countElement.dataset.count = count;
  countElement.textContent = `👍 ${count} Likes`;
});
