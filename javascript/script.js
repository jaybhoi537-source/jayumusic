const scriptUrl = document.currentScript.src;
const siteRoot = new URL("../", scriptUrl);
const assetUrl = (folder, filename) => new URL(`${folder}/${encodeURIComponent(filename)}`, siteRoot).href;
const STORAGE_KEYS = {
  liked: "musicify-liked-v1",
  favorites: "musicify-favorites-v1",
  volume: "musicify-volume-v1",
};

const songs = [
  { id: "devil", title: "Devil", artist: "Sidhu Moose Wala", category: "punjabi", tags: ["workout"], cover: "devil.webp", file: "Devil(256k).mp3" },
  { id: "east-side-flow", title: "East Side Flow", artist: "Sidhu Moose Wala", category: "punjabi", tags: ["workout"], cover: "East side flow.webp", file: "East_Side_Flow(256k).mp3" },
  { id: "295", title: "295", artist: "Sidhu Moose Wala", category: "punjabi", tags: ["romantic"], cover: "295.webp", file: "295(128k).mp3" },
  { id: "ashke", title: "Ashke", artist: "Karan Aujla", category: "punjabi", tags: ["workout"], cover: "Ashke.webp", file: "Ashke(128k).mp3" },
  { id: "8-parche", title: "8 Parche", artist: "Baani Sandhu", category: "punjabi", tags: ["workout"], cover: "8_parche.webp", file: "8_Parche(256k).mp3" },
  { id: "lahore", title: "Lahore", artist: "Guru Randhawa", category: "punjabi", tags: ["romantic"], cover: "Lahore.webp", file: "Lahore(256k).mp3" },
  { id: "morni", title: "Morni", artist: "Punjabi Artists", category: "punjabi", tags: ["workout"], cover: "Morni.webp", file: "Morni(256k).mp3" },
  { id: "brown-rang", title: "Brown Rang", artist: "Yo Yo Honey Singh", category: "punjabi", tags: ["workout"], cover: "Brown_rang.webp", file: "Brown_Rang(256k).mp3" },
  { id: "ant-nu-hagu", title: "Ant Nu Hagu", artist: "Gujarati Folk", category: "gujarati", tags: [], cover: "Ant_nu_hagu.webp", file: "Ant_Nu_Hagu(256k).mp3" },
  { id: "chevi-tari-valudi-vaato", title: "Chevi Tari Valudi Vaato", artist: "Keyur Dadhoda", category: "gujarati", tags: [], cover: "chevi_tari_valudi.webp", file: "Chevi_Tari_Valudi_Vato__Mashup_(256k).mp3" },
  { id: "hapado", title: "Hapado", artist: "Gaman Santhal", category: "gujarati", tags: ["workout"], cover: "Hapado.webp", file: "Hapado(256k).mp3" },
  { id: "kohinoor", title: "Kohinoor", artist: "Gaman Santhal", category: "gujarati", tags: ["workout"], cover: "Kohinoor.webp", file: "Kohinoor(256k).mp3" },
  { id: "madhuli", title: "Madhuli", artist: "Gujarati Folk", category: "gujarati", tags: ["romantic"], cover: "Madhuli.webp", file: "Madhuli(128k).mp3" },
  { id: "nem-fem-rutbo", title: "Nem Fem Rutbo", artist: "Gujarati Folk", category: "gujarati", tags: [], cover: "Nem_fem_rutbo.webp", file: "Nem_Fem_Rutbo(256k).mp3" },
  { id: "popat-bole", title: "Popat Bole", artist: "Gujarati Folk", category: "gujarati", tags: ["workout"], cover: "popat_bole.webp", file: "Popat_Bole__from_Chaniya_Toli_(256k).mp3" },
  { id: "satrangi-nejawada", title: "Satrangi Nejawada", artist: "Gaman Santhal", category: "gujarati", tags: ["romantic"], cover: "Satrangi_ nejawada.webp", file: "Satrangi_Nejavala(256k).mp3" },
  { id: "sajna", title: "Sajna", artist: "Darshan Raval", category: "hindi", tags: ["romantic"], cover: "Sajna.webp", file: "Sajna(256k).mp3" },
  { id: "satranga", title: "Satranga", artist: "Arijit Singh", category: "hindi", tags: ["romantic"], cover: "Satranga.webp", file: "Satranga(256k).mp3" },
  { id: "kesariya", title: "Kesariya", artist: "Arijit Singh", category: "hindi", tags: ["romantic", "bollywood"], cover: "Kesariya.webp", file: "Kesariya__From__Brahmastra__(256k).mp3" },
  { id: "apna-bana-le", title: "Apna Bana Le", artist: "Arijit Singh", category: "hindi", tags: ["romantic", "bollywood"], cover: "Apna_bana_le.webp", file: "Apna_Bana_Le(256k).mp3" },
  { id: "boss", title: "Boss", artist: "Meet Bros, Yo Yo Honey Singh", category: "hindi", tags: ["workout", "bollywood"], cover: "Boss.webp", file: "BOSS(256k).mp3" },
  { id: "dheere-dheere", title: "Dheere Dheere", artist: "Yo Yo Honey Singh", category: "hindi", tags: ["romantic", "bollywood"], cover: "Dheere_dheere.webp", file: "Dheere_Dheere(256k).mp3" },
  { id: "lungi-dance", title: "Lungi Dance", artist: "Yo Yo Honey Singh", category: "hindi", tags: ["workout", "bollywood"], cover: "Lungi_dance.webp", file: "Lungi_Dance__From__Chennai_Express__(128k).mp3" },
  { id: "billonera", title: "Bilionera", artist: "Otilia", category: "english", tags: ["workout"], cover: "Billonera.webp", file: "Bilionera__Radio_Edit_(256k).mp3" },
  { id: "ride-it", title: "Ride It", artist: "Jay Sean", category: "english", tags: ["romantic", "workout"], cover: "Ride it.webp", file: "Ride_It(256k).mp3" },
  { id: "unstoppable", title: "Unstoppable", artist: "Sia", category: "english", tags: ["workout"], cover: "Unstoppable.webp", file: "Unstoppable(256k).mp3" },
  { id: "let-me-love-you", title: "Let Me Love You", artist: "Justin Bieber", category: "english", tags: ["romantic"], cover: "Let_me_love_you.webp", file: "Let_Me_Love_You(256k).mp3" },
  { id: "starboy", title: "Starboy", artist: "The Weeknd", category: "english", tags: ["workout"], cover: "Starboy.webp", file: "Starboy(256k).mp3" },
  { id: "baby", title: "Baby", artist: "Justin Bieber", category: "english", tags: ["romantic"], cover: "default-cover.svg", file: "Baby(256k).mp3" },
  { id: "california-love", title: "California Love", artist: "2Pac", category: "english", tags: ["workout"], cover: "california.webp", file: "California_Love(256k).mp3" },
  { id: "cheap-thrills", title: "Cheap Thrills", artist: "Sia", category: "english", tags: ["workout"], cover: "Cheap Thrills.webp", file: "Cheap_Thrills(256k).mp3" },
  { id: "faded", title: "Faded", artist: "Alan Walker", category: "english", tags: ["workout"], cover: "Faded.webp", file: "Faded(256k).mp3" },
  { id: "for-a-reason", title: "For a Reason", artist: "Punjabi Artists", category: "punjabi", tags: ["romantic"], cover: "for a reason.webp", file: "For_A_Reason(256k).mp3" },
];

const page = document.body.dataset.page || "home";
const audio = document.getElementById("mainaudio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const likeBtn = document.getElementById("like");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const searchInput = document.getElementById("search");
const likedIds = new Set(readStoredList(STORAGE_KEYS.liked));
const favoriteIds = new Set(readStoredList(STORAGE_KEYS.favorites));
let currentSongId = songs[0].id;
let queue = songs.map(song => song.id);
let isShuffle = false;
let isRepeat = false;

function readStoredList(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(stored) ? stored.filter(id => songs.some(song => song.id === id)) : [];
  } catch (error) {
    console.error(`Unable to read ${key} from browser storage.`, error);
    showNotice("Browser storage is unavailable. Likes and favorites cannot be saved.");
    return [];
  }
}

function saveSet(key, values) {
  try {
    localStorage.setItem(key, JSON.stringify([...values]));
  } catch (error) {
    console.error(`Unable to save ${key} to browser storage.`, error);
    showNotice("Browser storage is unavailable. Your changes won't persist after this visit.");
  }
}

function showNotice(message) {
  const notice = document.getElementById("player-status");
  if (!notice) return;
  notice.textContent = message;
  window.clearTimeout(showNotice.timeout);
  showNotice.timeout = window.setTimeout(() => { notice.textContent = ""; }, 5000);
}

function songById(id) {
  return songs.find(song => song.id === id);
}

function createSongCard(song, layout = "grid", index = 0) {
  const card = document.createElement("article");
  card.className = `music-card ${layout === "fav" ? "fav-card" : ""} ${layout === "romantic" ? "romantic-card" : ""} ${layout === "workout" ? "workout-card" : ""}`;
  card.dataset.songId = song.id;
  card.dataset.category = song.category;
  card.dataset.search = `${song.title} ${song.artist} ${song.category} ${song.tags.join(" ")}`.toLowerCase();

  if (layout !== "grid") {
    const number = document.createElement("span");
    number.className = "num";
    number.textContent = String(index + 1);
    card.append(number);
  }

  const image = document.createElement("img");
  image.src = assetUrl("assets", song.cover);
  image.alt = `${song.title} cover`;
  image.loading = "lazy";
  card.append(image);

  const details = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = song.title;
  const artistName = document.createElement("p");
  artistName.textContent = song.artist;
  details.append(title, artistName);
  card.append(details);

  const action = document.createElement("button");
  action.type = "button";
  action.className = layout === "liked" ? "unlike" : "fav-heart";
  action.dataset.action = layout === "liked" ? "like" : "favorite";
  action.setAttribute("aria-label", layout === "liked" ? `Remove ${song.title} from liked songs` : `Toggle ${song.title} in favorites`);
  action.textContent = layout === "liked" ? "♥" : favoriteIds.has(song.id) ? "♥" : "♡";
  card.append(action);
  return card;
}

function renderGrid(container, tracks, layout = "grid") {
  if (!container) return;
  container.replaceChildren(...tracks.map((song, index) => createSongCard(song, layout, index)));
}

function renderHome() {
  const greeting = document.querySelector(".welcome h1");
  if (greeting) {
    const hour = new Date().getHours();
    const timeOfDay = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";
    greeting.textContent = `Good ${timeOfDay} 👋`;
  }
  document.querySelectorAll("[data-home-category]").forEach(section => {
    const category = section.dataset.homeCategory;
    const tracks = songs.filter(song => song.category === category || song.tags.includes(category));
    renderGrid(section.querySelector(".music-grid"), tracks);
    const heading = section.querySelector("h2");
    if (heading) heading.textContent = `${category[0].toUpperCase()}${category.slice(1)} ${category === "punjabi" ? "Hits 🔥" : "Songs"}`;
  });
}

function renderSearch() {
  renderGrid(document.querySelector(".search-grid"), songs);
  const params = new URLSearchParams(location.search);
  const category = params.get("category");
  if (category) {
    const tag = document.querySelector(`.tag[data-tag="${category}"]`);
    if (tag) document.querySelectorAll(".tag").forEach(item => item.classList.toggle("active", item === tag));
  }
  applyFilters();
}

function renderLibrary() {
  renderGrid(document.querySelector(".lib-grid"), songs);
  const coverImg = document.querySelector(".lib-cover");
  if (coverImg) coverImg.src = assetUrl("assets", songs[0].cover);
  const count = document.getElementById("library-count");
  if (count) count.textContent = `${songs.length} songs`;
  const playlists = document.getElementById("library-playlists");
  if (!playlists) return;
  const items = [
    { title: "My Favorites", href: "fav.html", count: favoriteIds.size, cover: songs.find(song => favoriteIds.has(song.id)) || songs[0] },
    { title: "Romantic Songs", href: "romantic.html", count: songs.filter(song => song.tags.includes("romantic")).length, cover: songs.find(song => song.tags.includes("romantic")) },
    { title: "Workout Mix", href: "workout.html", count: songs.filter(song => song.tags.includes("workout")).length, cover: songs.find(song => song.tags.includes("workout")) },
    { title: "Liked Songs", href: "like.html", count: likedIds.size, cover: songs.find(song => likedIds.has(song.id)) || songs[0] },
  ];
  playlists.replaceChildren(...items.map(item => {
    const link = document.createElement("a");
    link.className = "playlist-card";
    link.href = item.href;
    const image = document.createElement("img");
    image.src = assetUrl("assets", item.cover.cover);
    image.alt = "";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const countText = document.createElement("p");
    countText.textContent = `${item.count} songs`;
    link.append(image, title, countText);
    return link;
  }));
}

function renderCollection() {
  let tracks = [];
  let layout = "grid";
  if (page === "like") {
    tracks = songs.filter(song => likedIds.has(song.id));
    layout = "liked";
  } else if (page === "fav") {
    tracks = songs.filter(song => favoriteIds.has(song.id));
    layout = "fav";
  } else if (page === "romantic" || page === "workout") {
    const tag = page === "romantic" ? "romantic" : "workout";
    tracks = songs.filter(song => song.tags.includes(tag));
    layout = page;
  }

  const grid = document.querySelector(page === "like" ? ".liked-grid" : `.${page}-grid`);
  renderGrid(grid, tracks, layout);
  const count = document.getElementById("collection-count");
  if (count) count.textContent = `${tracks.length} songs`;
  const empty = document.getElementById("emptyBox");
  if (empty) empty.hidden = tracks.length > 0;
  if (grid) grid.hidden = tracks.length === 0;
}

function updateLikeButtons() {
  document.querySelectorAll("#like").forEach(button => {
    const liked = likedIds.has(currentSongId);
    button.textContent = liked ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(liked));
    button.setAttribute("aria-label", liked ? "Remove from liked songs" : "Add to liked songs");
  });
  document.querySelectorAll("[data-action='favorite']").forEach(button => {
    const card = button.closest("[data-song-id]");
    const favorite = card && favoriteIds.has(card.dataset.songId);
    button.textContent = favorite ? "♥" : "♡";
    if (card) button.setAttribute("aria-pressed", String(favorite));
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function loadSong(id) {
  const song = songById(id);
  if (!song || !audio) return;
  currentSongId = song.id;
  audio.pause();
  audio.src = assetUrl("musics", song.file);
  if (songTitle) songTitle.textContent = song.title;
  if (artist) artist.textContent = song.artist;
  if (cover) {
    cover.src = assetUrl("assets", song.cover);
    cover.alt = `${song.title} cover`;
  }
  if (progress) progress.value = "0";
  if (currentTimeEl) currentTimeEl.textContent = "0:00";
  if (durationEl) durationEl.textContent = "0:00";
  updateLikeButtons();
  document.querySelectorAll(".music-card").forEach(card => {
    card.classList.toggle("playing", card.dataset.songId === song.id);
  });
}

async function playSong() {
  if (!audio || !currentSongId) return;
  try {
    await audio.play();
    if (playBtn) {
      playBtn.textContent = "Ⅱ";
      playBtn.setAttribute("aria-label", "Pause");
    }
  } catch (error) {
    console.error("Audio playback failed.", error);
    showNotice("This track could not be played. Check that its audio file is available.");
  }
}

function pauseSong() {
  audio.pause();
  if (playBtn) {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Play");
  }
}

function playNext(direction = 1, random = false) {
  const validQueue = queue.filter(id => songById(id));
  if (!validQueue.length) return;
  const currentPosition = validQueue.indexOf(currentSongId);
  const nextPosition = random
    ? Math.floor(Math.random() * validQueue.length)
    : (currentPosition + direction + validQueue.length) % validQueue.length;
  loadSong(validQueue[nextPosition]);
  playSong();
}

function toggleLiked(id) {
  if (!id) return;
  if (likedIds.has(id)) likedIds.delete(id);
  else likedIds.add(id);
  saveSet(STORAGE_KEYS.liked, likedIds);
  renderCollectionIfNeeded();
  updateLikeButtons();
}

function toggleFavorite(id) {
  if (!id) return;
  if (favoriteIds.has(id)) favoriteIds.delete(id);
  else favoriteIds.add(id);
  saveSet(STORAGE_KEYS.favorites, favoriteIds);
  renderCollectionIfNeeded();
  updateLikeButtons();
}

function renderCollectionIfNeeded() {
  if (page === "like" || page === "fav") renderCollection();
  if (page === "lib") {
    renderLibrary();
    applyFilters();
  }
}

function visibleSongIds() {
  return [...new Set([...document.querySelectorAll(".music-card:not(.is-hidden)")]
    .map(card => card.dataset.songId)
    .filter(Boolean))];
}

function applyFilters() {
  const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const activeTagButton = document.querySelector(".tag.active, .filter-btn.active");
  const activeTag = activeTagButton ? activeTagButton.dataset.tag || activeTagButton.dataset.filter || "all" : "all";
  let visibleCount = 0;
  document.querySelectorAll(".music-card").forEach(card => {
    const matchesText = !query || card.dataset.search.includes(query);
    const matchesTag = activeTag === "all" || card.dataset.category === activeTag || card.dataset.search.includes(activeTag);
    const isVisible = matchesText && matchesTag;
    card.classList.toggle("is-hidden", !isVisible);
    if (isVisible) visibleCount += 1;
  });
  document.querySelectorAll(".music-section").forEach(section => {
    section.classList.toggle("is-hidden", !section.querySelector(".music-card:not(.is-hidden)"));
  });
  const noResults = document.getElementById("noResult");
  if (noResults) noResults.hidden = visibleCount > 0;
  const collectionGrid = page === "like"
    ? document.querySelector(".liked-grid")
    : page === "fav"
      ? document.querySelector(".fav-grid")
      : null;
  const emptyBox = document.getElementById("emptyBox");
  let noMatchingTracks = false;
  if (collectionGrid && emptyBox) {
    const total = collectionGrid.querySelectorAll(".music-card").length;
    const visible = collectionGrid.querySelector(".music-card:not(.is-hidden)");
    collectionGrid.hidden = !visible;
    emptyBox.hidden = total > 0;
    noMatchingTracks = total > 0 && !visible;
  }
  if (!noResults && page !== "search") {
    let pageNoResults = document.getElementById("pageNoResults");
    if (!pageNoResults) {
      pageNoResults = document.createElement("p");
      pageNoResults.id = "pageNoResults";
      pageNoResults.className = "page-no-results";
      pageNoResults.textContent = "No matching songs.";
      pageNoResults.hidden = true;
      document.querySelector(".main")?.append(pageNoResults);
    }
    pageNoResults.hidden = !query || visibleCount > 0 || !noMatchingTracks && emptyBox !== null;
    if (!emptyBox) pageNoResults.hidden = !query || visibleCount > 0;
  }
  const resultTitle = document.getElementById("resultTitle");
  if (resultTitle) {
    resultTitle.textContent = query
      ? `Results for "${searchInput.value}"`
      : activeTag === "all"
        ? "Browse All"
        : `${activeTag[0].toUpperCase()}${activeTag.slice(1)} Songs`;
  }
  const visibleQueue = visibleSongIds();
  if (visibleQueue.length) queue = visibleQueue;
}

function setupSearch() {
  if (searchInput) searchInput.addEventListener("input", applyFilters);
  document.querySelectorAll(".tag, .filter-btn").forEach(tag => {
    tag.addEventListener("click", () => {
      document.querySelectorAll(".tag, .filter-btn").forEach(item => item.classList.toggle("active", item === tag));
      applyFilters();
    });
  });
  const clearButton = document.getElementById("clearBtn");
  if (clearButton && searchInput) {
    clearButton.addEventListener("click", () => {
      searchInput.value = "";
      applyFilters();
      searchInput.focus();
    });
  }
}

function setupTouchKeyboard() {
  const keyboard = document.getElementById("touchKeyboard");
  if (!keyboard || !searchInput) return;
  let isCaps = false;
  const open = () => keyboard.classList.add("open");
  const close = () => keyboard.classList.remove("open");
  searchInput.addEventListener("focus", open);
  document.getElementById("keyboardBtn")?.addEventListener("click", open);
  document.getElementById("closeKb")?.addEventListener("click", close);
  document.addEventListener("keydown", event => {
    if (event.key === "/" && document.activeElement !== searchInput) {
      event.preventDefault();
      searchInput.focus();
    } else if (event.key === "Escape") {
      close();
      searchInput.blur();
    } else if (event.key === "Enter" && document.activeElement === searchInput) {
      document.querySelector(".search-grid .music-card:not(.is-hidden)")?.click();
      close();
    }
  });
  keyboard.querySelectorAll(".kb-row button").forEach(button => {
    button.addEventListener("click", () => {
      const text = button.textContent.trim();
      if (button.classList.contains("kb-back")) searchInput.value = searchInput.value.slice(0, -1);
      else if (button.classList.contains("kb-shift")) {
        isCaps = !isCaps;
        keyboard.querySelectorAll(".kb-shift").forEach(key => { key.style.background = isCaps ? "#1ed760" : ""; });
      } else if (button.classList.contains("kb-space")) searchInput.value += " ";
      else if (button.classList.contains("kb-clear")) searchInput.value = "";
      else if (button.classList.contains("kb-search")) {
        document.querySelector(".search-grid .music-card:not(.is-hidden)")?.click();
        close();
        return;
      } else searchInput.value += isCaps ? text.toUpperCase() : text.toLowerCase();
      searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      searchInput.focus();
    });
  });
}

function setupPlayer() {
  if (!audio) return;
  audio.preload = "none";
  if (playBtn) playBtn.addEventListener("click", () => audio.paused ? playSong() : pauseSong());
  if (nextBtn) nextBtn.addEventListener("click", () => playNext(1, isShuffle));
  if (prevBtn) prevBtn.addEventListener("click", () => playNext(-1));
  if (shuffleBtn) shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("enabled", isShuffle);
    shuffleBtn.setAttribute("aria-pressed", String(isShuffle));
  });
  if (repeatBtn) repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    audio.loop = isRepeat;
    repeatBtn.classList.toggle("enabled", isRepeat);
    repeatBtn.setAttribute("aria-pressed", String(isRepeat));
  });
  if (likeBtn) likeBtn.addEventListener("click", () => toggleLiked(currentSongId));
  if (progress) progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });
  if (volume) {
    let storedVolume = 0.7;
    try {
      const savedVolume = localStorage.getItem(STORAGE_KEYS.volume);
      const value = savedVolume === null ? storedVolume : Number(savedVolume);
      if (Number.isFinite(value) && value >= 0 && value <= 1) storedVolume = value;
    } catch (error) {
      console.error("Unable to read volume preference from browser storage.", error);
      showNotice("Browser storage is unavailable. Volume preference will not be saved.");
    }
    volume.value = String(storedVolume);
    audio.volume = storedVolume;
    volume.addEventListener("input", () => {
      audio.volume = Number(volume.value);
      try {
        localStorage.setItem(STORAGE_KEYS.volume, volume.value);
      } catch (error) {
        console.error("Unable to save volume preference to browser storage.", error);
        showNotice("Browser storage is unavailable. Volume preference will not be saved.");
      }
    });
  }
  audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      if (progress) progress.value = String((audio.currentTime / audio.duration) * 100);
      if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
      if (durationEl) durationEl.textContent = formatTime(audio.duration);
    }
  });
  audio.addEventListener("ended", () => { if (!isRepeat) playNext(1, isShuffle); });
  audio.addEventListener("error", () => showNotice("Unable to load this song. Verify the local music file is deployed."));
}

function setupCardsAndControls() {
  document.addEventListener("click", event => {
    const action = event.target.closest("[data-action]");
    if (action) {
      event.stopPropagation();
      const id = action.closest("[data-song-id]")?.dataset.songId;
      if (action.dataset.action === "like") toggleLiked(id);
      if (action.dataset.action === "favorite") toggleFavorite(id);
      return;
    }

    const card = event.target.closest(".music-card[data-song-id]");
    if (card) {
      const visibleQueue = visibleSongIds();
      queue = visibleQueue.includes(card.dataset.songId) ? visibleQueue : [card.dataset.songId];
      loadSong(card.dataset.songId);
      playSong();
      return;
    }

    const category = event.target.closest(".category[data-category]");
    if (category) {
      const section = document.getElementById(`category-${category.dataset.category}`);
      if (section) section.scrollIntoView({ behavior: "smooth" });
      else location.href = `html/search.html?category=${encodeURIComponent(category.dataset.category)}`;
      return;
    }
  });

  document.querySelectorAll(".navigation button").forEach((button, index) => {
    button.addEventListener("click", () => {
      if (index === 0) history.back();
      else history.forward();
    });
    button.setAttribute("aria-label", index === 0 ? "Go back" : "Go forward");
  });

  document.querySelectorAll(".section-heading a").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const category = link.closest(".music-section")?.dataset.homeCategory;
      location.href = category ? `html/search.html?category=${encodeURIComponent(category)}` : "html/search.html";
    });
  });

}

function setupWorkoutTimer() {
  const timerText = document.getElementById("timerText");
  const toggleButton = document.getElementById("timerToggle");
  const resetButton = document.getElementById("timerReset");
  const durationButtons = [...document.querySelectorAll(".timer-btn")];
  if (!timerText || !toggleButton || !resetButton || !durationButtons.length) return;

  let selectedMinutes = Number(document.querySelector(".timer-btn.active-timer")?.dataset.min) || 45;
  let remainingSeconds = selectedMinutes * 60;
  let intervalId = null;
  const render = () => { timerText.textContent = `${formatTime(remainingSeconds)} remaining`; };
  const stop = () => {
    window.clearInterval(intervalId);
    intervalId = null;
    toggleButton.textContent = "Start";
  };

  durationButtons.forEach(button => {
    button.addEventListener("click", () => {
      stop();
      durationButtons.forEach(item => item.classList.toggle("active-timer", item === button));
      selectedMinutes = Number(button.dataset.min);
      remainingSeconds = selectedMinutes * 60;
      render();
    });
  });
  toggleButton.addEventListener("click", () => {
    if (intervalId) {
      stop();
      return;
    }
    if (remainingSeconds <= 0) remainingSeconds = selectedMinutes * 60;
    toggleButton.textContent = "Pause";
    intervalId = window.setInterval(() => {
      remainingSeconds -= 1;
      render();
      if (remainingSeconds <= 0) {
        stop();
        showNotice("Workout timer complete.");
      }
    }, 1000);
  });
  resetButton.addEventListener("click", () => {
    stop();
    remainingSeconds = selectedMinutes * 60;
    render();
  });
}

function collectionTracks(name) {
  if (name === "liked") return songs.filter(song => likedIds.has(song.id));
  if (name === "favorites") return songs.filter(song => favoriteIds.has(song.id));
  if (name === "romantic") return songs.filter(song => song.tags.includes("romantic"));
  if (name === "workout") return songs.filter(song => song.tags.includes("workout"));
  return songs;
}

if (page === "home") renderHome();
if (page === "search") renderSearch();
if (page === "lib") renderLibrary();
if (["like", "fav", "romantic", "workout"].includes(page)) renderCollection();
setupPlayer();
setupSearch();
setupTouchKeyboard();
setupCardsAndControls();
setupWorkoutTimer();
document.querySelectorAll("[data-play-collection]").forEach(button => {
  button.addEventListener("click", () => {
    const tracks = collectionTracks(button.dataset.playCollection);
    if (!tracks.length) {
      showNotice("There are no songs in this collection yet.");
      return;
    }
    queue = tracks.map(song => song.id);
    if (button.dataset.shuffle === "true") playNext(1, true);
    else {
      loadSong(queue[0]);
      playSong();
    }
  });
});
loadSong(currentSongId);
