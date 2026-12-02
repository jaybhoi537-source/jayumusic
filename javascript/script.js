// ===== SELECT ELEMENTS =====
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

// ===== SONGS DATA - Same order as your cards =====
const songs = [
  // ===== PUNJABI =====
  { title: "Mere Yaar", artist: "Diljit Dosanjh", cover: "https://picsum.photos/200?random=101", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "High Rated", artist: "Guru Randhawa", cover: "https://picsum.photos/200?random=102", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Suit Suit", artist: "Guru Randhawa", cover: "https://picsum.photos/200?random=103", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },

  // ===== GUJARATI =====
  { title: "Garba Queen", artist: "Kinjal Dave", cover: "https://picsum.photos/200?random=104", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { title: "Vhalam Aavo Ne", artist: "Jignesh Barot", cover: "https://picsum.photos/200?random=105", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { title: "Moj Ma Revu", artist: "Aditya Gadhvi", cover: "https://picsum.photos/200?random=106", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },

  // ===== HINDI =====
  { title: "Tere Bina", artist: "Arijit Singh", cover: "https://picsum.photos/200?random=107", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { title: "Raabta", artist: "Arijit Singh", cover: "https://picsum.photos/200?random=108", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { title: "Tum Se Hi", artist: "Mohit Chauhan", cover: "https://picsum.photos/200?random=109", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },

  // ===== ENGLISH =====
  { title: "Shape Of You", artist: "Ed Sheeran", cover: "https://picsum.photos/200?random=110", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
  { title: "Perfect", artist: "Ed Sheeran", cover: "https://picsum.photos/200?random=111", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
  { title: "Blinding Lights", artist: "The Weeknd", cover: "https://picsum.photos/200?random=112", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },

  // ===== HARYANVI =====
  { title: "52 Gaj Ka Daman", artist: "Renuka Panwar", cover: "https://picsum.photos/200?random=113", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
  { title: "Chandigarh", artist: "Masoom Sharma", cover: "https://picsum.photos/200?random=114", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
  { title: "Bholenath", artist: "Sumit Goswami", cover: "https://picsum.photos/200?random=115", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
];

let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// ===== FUNCTIONS =====
function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  songTitle.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  // Highlight active card
  document.querySelectorAll(".music-card").forEach((c, i) => {
    c.style.border = (i === index) ? "2px solid #1ed760" : "none";
  });
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
}
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶️";
}
function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}

// ===== PLAYER CONTROLS =====
playBtn.addEventListener("click", () => {
  if (audio.src === "") loadSong(0);
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
  if (isShuffle) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }
  loadSong(currentIndex);
  playSong();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
});

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.color = isShuffle ? "#1ed760" : "#bbb";
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  audio.loop = isRepeat;
  repeatBtn.style.color = isRepeat ? "#1ed760" : "#bbb";
});

likeBtn.addEventListener("click", () => {
  likeBtn.textContent = likeBtn.textContent === "♡" ? "♥" : "♡";
  likeBtn.style.color = likeBtn.textContent === "♥" ? "#1ed760" : "#1ed760";
});

// ===== PROGRESS BAR =====
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("ended", () => {
  if (!isRepeat) nextBtn.click();
});

// ===== VOLUME =====
audio.volume = 0.7;
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// ===== CLICK CARD TO PLAY =====
document.querySelectorAll(".music-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    currentIndex = index;
    loadSong(currentIndex);
    playSong();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  });
});

// ===== SEARCH =====
searchInput.addEventListener("input", () => {
  let val = searchInput.value.toLowerCase().trim();
  document.querySelectorAll(".music-card").forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(val) ? "block" : "none";
  });
  // Hide empty sections
  document.querySelectorAll(".music-section").forEach(sec => {
    let visible = [...sec.querySelectorAll(".music-card")].some(c => c.style.display !== "none");
    sec.style.display = visible ? "block" : "none";
  });
});

// ===== CATEGORY CLICK -> SCROLL TO SECTION =====
document.querySelectorAll(".category").forEach(cat => {
  cat.addEventListener("click", () => {
    let name = cat.textContent.trim().toLowerCase();
    // Bollywood has no section, show alert
    if (name === "bollywood") {
      alert("Bollywood section coming soon!");
      return;
    }
    document.querySelectorAll(".music-section").forEach(sec => {
      if (sec.textContent.toLowerCase().includes(name)) {
        sec.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

// ===== SIDEBAR CLICK =====
document.querySelectorAll(".sidebar li").forEach(li => {
  li.addEventListener("click", () => {
    document.querySelectorAll(".sidebar li").forEach(x => x.classList.remove("active"));
    li.classList.add("active");
    if (li.textContent.includes("Library")) alert("Open library.html page");
    if (li.textContent.includes("Liked")) alert("Liked Songs page coming soon!");
  });
});

document.querySelectorAll(".sidebar p").forEach(p => {
  p.addEventListener("click", () => {
    searchInput.value = p.textContent;
    searchInput.dispatchEvent(new Event("input"));
  });
});

// ===== SHOW ALL =====
document.querySelectorAll(".section-heading a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Show all - Full list coming soon!");
  });
});

// ===== LOGIN =====
document.querySelector(".login").addEventListener("click", () => {
  alert("Login page coming soon!");
});

// ===== INIT =====
loadSong(0);